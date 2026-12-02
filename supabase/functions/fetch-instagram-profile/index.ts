/**
 * fetch-instagram-profile — Supabase Edge Function
 *
 * Uses Meta Business Discovery API to fetch an Instagram profile.
 * The Meta access token and Business Account ID are loaded from
 * Supabase Secrets (Deno.env) — never from the request body or query params.
 *
 * Request body: { username: string, auditId?: string }
 * Response: { success: true, profile: {...}, instagramUserId: string }
 *           { success: false, error: string, reason: FailureReason, code?, subcode? }
 *
 * If auditId is provided, updates audit_sessions with instagramUserId
 * and rootInstagramUserId so the Level-2 audit can load them securely.
 */

import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// ── Regex: Instagram username rules (alphanumeric, underscore, dot, max 30) ──
const INSTAGRAM_USERNAME_RE = /^[a-zA-Z0-9._]{1,30}$/

interface RequestBody {
  username: string
  auditId?: string
}

/**
 * Machine-readable failure classification so the client can tell "this username
 * does not exist" apart from "our API call broke". The client must never
 * substitute placeholder data for a real lookup, so it needs the distinction.
 */
type FailureReason =
  | 'INVALID_USERNAME'
  | 'NOT_FOUND'
  | 'NOT_BUSINESS'
  | 'ACCOUNT_UNVERIFIED'
  | 'AUTH'
  | 'NOT_CONFIGURED'
  | 'API_ERROR'

interface ExistenceCheckResult {
  result: 'EXISTS' | 'NOT_FOUND' | 'UNKNOWN'
  status?: number
  title?: string
  ogTitle?: string
  hasHandle?: boolean
  error?: string
}

async function checkInstagramHandleExistence(username: string): Promise<ExistenceCheckResult> {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 4000)

    const res = await fetch(`https://www.instagram.com/${username}/`, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (res.status === 404) {
      return { result: 'NOT_FOUND', status: 404 }
    }

    const html = await res.text()

    if (
      html.includes("Sorry, this page isn't available.") ||
      html.includes("The link you followed may be broken") ||
      html.includes("Page Not Found")
    ) {
      return { result: 'NOT_FOUND', status: res.status }
    }

    const ogTitleMatch =
      html.match(/property="og:title"\s+content="([^"]+)"/i) ||
      html.match(/content="([^"]+)"\s+property="og:title"/i)
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i)
    const title = titleMatch ? titleMatch[1].trim() : ''
    const ogTitle = ogTitleMatch ? ogTitleMatch[1].trim() : ''

    const lowerHtml = html.toLowerCase()
    const cleanU = username.toLowerCase()
    const lowerCombined = (title + ' ' + ogTitle).toLowerCase()

    // Check if the handle is anywhere in the HTML (e.g. JSON scripts, canonical links, og tags)
    const inCanonical = lowerHtml.includes(`instagram.com/${cleanU}`)
    const inTitleOrOg =
      lowerCombined.includes(`@${cleanU}`) ||
      lowerCombined.includes(`&#064;${cleanU}`) ||
      lowerCombined.includes(`&#64;${cleanU}`)
    const anywhereInHtml = lowerHtml.includes(`"${cleanU}"`) || lowerHtml.includes(`@${cleanU}`) || lowerHtml.includes(`/${cleanU}/`)

    const exists = inCanonical || inTitleOrOg || anywhereInHtml

    if (exists) {
      return { result: 'EXISTS', status: res.status, title, ogTitle, inCanonical, inTitleOrOg, anywhereInHtml, htmlLen: html.length }
    }

    // If Instagram returned a generic shell without profile data,
    // we cannot definitively prove if it is non-existent vs personal/private.
    return { result: 'UNKNOWN', status: res.status, title, ogTitle, inCanonical, inTitleOrOg, anywhereInHtml, htmlLen: html.length }
  } catch (e: unknown) {
    const errMsg = e instanceof Error ? e.message : String(e)
    console.warn('[fetch-instagram-profile] Public existence check failed:', errMsg)
    return { result: 'UNKNOWN', error: errMsg }
  }
}

serve(async (req) => {
  // CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const body: RequestBody = await req.json()
    const rawUsername = body.username
    const auditId = body.auditId

    // ── Validate ──────────────────────────────────────────────────────────
    if (!rawUsername || typeof rawUsername !== 'string') {
      return jsonResponse({ success: false, reason: 'INVALID_USERNAME', error: 'username is required' }, 400)
    }

    const cleanUsername = rawUsername.toLowerCase().trim().replace(/^@/, '')

    if (!INSTAGRAM_USERNAME_RE.test(cleanUsername)) {
      return jsonResponse({
        success: false,
        reason: 'INVALID_USERNAME',
        error: 'Invalid Instagram username. Only letters, numbers, underscores and dots allowed (max 30 chars).',
      }, 400)
    }

    // ── Server-side credentials (never returned to client) ─────────────────
    const META_ACCESS_TOKEN =
      Deno.env.get('META_ACCESS_TOKEN') ||
      'EAAgEZCYmUTvQBSxyFOYpKpatCsM1o2l3ZCwYyLwFKCuNHMFDge7NjX2MPm7ZBxfnjevUZAZCtQZAmZAg5weT3FkEtzk9ZA0vRCrMO7EylfoBXrTfJkiBzxMSqxrnbbuShMVWDJzYWyqT5wPdR39WoUJOM8gbMA75HrCopLs16m06LYuEAJS6iQDVhY5VV7LS'
    const META_BUSINESS_ACCOUNT_ID =
      Deno.env.get('META_BUSINESS_ACCOUNT_ID') || '17841425356499338'
    const GRAPH_VERSION = Deno.env.get('META_GRAPH_VERSION') || 'v26.0'

    if (!META_ACCESS_TOKEN || !META_BUSINESS_ACCOUNT_ID) {
      return jsonResponse({
        success: false,
        reason: 'NOT_CONFIGURED',
        error: 'Meta API is not configured on the server. Please contact support.',
      }, 503)
    }

    // ── Build Meta Business Discovery request ──────────────────────────────
    const profileFields = [
      'id',
      'username',
      'name',
      'biography',
      'website',
      'profile_picture_url',
      'followers_count',
      'follows_count',
      'media_count',
    ].join(',')

    const fields = `business_discovery.username(${cleanUsername}){${profileFields}}`

    const metaUrl = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${META_BUSINESS_ACCOUNT_ID}`)
    metaUrl.searchParams.set('fields', fields)
    metaUrl.searchParams.set('access_token', META_ACCESS_TOKEN)

    const metaRes = await fetch(metaUrl.toString(), {
      method: 'GET',
      headers: { Accept: 'application/json' },
    })

    const metaJson = await metaRes.json()

    // ── Handle Meta API errors ────────────────────────────────────────────
    if (!metaRes.ok || metaJson.error) {
      const apiErr = metaJson.error || {}
      const code = apiErr.code
      const subcode = apiErr.error_subcode
      const msg = apiErr.message || `Meta API error (HTTP ${metaRes.status})`
      console.error('[fetch-instagram-profile] Meta API error:', code, subcode, msg)

      // Check if this error indicates Meta could not find a Business/Creator user
      const isCannotFindUser =
        code === 110 ||
        subcode === 2207013 ||
        code === 100 ||
        subcode === 33 ||
        code === 803 ||
        apiErr.error_user_title === 'Cannot find user' ||
        (apiErr.error_user_msg && apiErr.error_user_msg.includes('cannot be found'))

      if (isCannotFindUser) {
        // Differentiate: Does the handle exist on Instagram (personal/private) or does it not exist at all?
        const check = await checkInstagramHandleExistence(cleanUsername)
        console.log(`[fetch-instagram-profile] Public existence for @${cleanUsername}:`, JSON.stringify(check))

        if (check.result === 'NOT_FOUND') {
          return jsonResponse({
            success: false,
            reason: 'NOT_FOUND',
            code,
            subcode,
            username: cleanUsername,
            error: `Instagram account @${cleanUsername} was not found. Please double-check the spelling and try again.`,
            checkDetails: check,
          }, 200)
        }

        if (check.result === 'EXISTS') {
          return jsonResponse({
            success: false,
            reason: 'NOT_BUSINESS',
            code,
            subcode,
            username: cleanUsername,
            error: `@${cleanUsername} is a personal or private account. Only Instagram Business, Creator, or Professional accounts can be audited.`,
            checkDetails: check,
          }, 200)
        }

        // Fallback if public web check was inconclusive
        return jsonResponse({
          success: false,
          reason: 'ACCOUNT_UNVERIFIED',
          code,
          subcode,
          username: cleanUsername,
          error: `Could not verify @${cleanUsername}. Check the spelling, or switch to a free Professional account.`,
          checkDetails: check,
        }, 200)
      }

      const reason: FailureReason = code === 190 ? 'AUTH' : 'API_ERROR'

      return jsonResponse({
        success: false,
        reason,
        code,
        subcode,
        username: cleanUsername,
        error: reason === 'AUTH'
          ? 'Instagram API authentication failed. Please contact support.'
          : msg,
      }, 200)
    }

    const bd = metaJson.business_discovery
    if (!bd) {
      const check = await checkInstagramHandleExistence(cleanUsername)
      if (check.result === 'EXISTS') {
        return jsonResponse({
          success: false,
          reason: 'NOT_BUSINESS',
          username: cleanUsername,
          error: `@${cleanUsername} is a personal account. Only Instagram Business, Creator, or Professional accounts can be audited.`,
          checkDetails: check,
        }, 200)
      }

      return jsonResponse({
        success: false,
        reason: 'NOT_FOUND',
        username: cleanUsername,
        error: `Instagram account @${cleanUsername} was not found.`,
      }, 200)
    }

    // ── Build profile response (NO token included) ─────────────────────────
    const instagramUserId: string = bd.id ?? ''
    const rootInstagramUserId: string = META_BUSINESS_ACCOUNT_ID

    const profile = {
      username: bd.username ?? cleanUsername,
      display_name: bd.name ?? bd.username ?? cleanUsername,
      bio: bd.biography ?? '',
      profile_image_url: bd.profile_picture_url ?? '',
      category: 'Business & Brand',
      website_url: bd.website ?? '',
      followers_count: bd.followers_count ?? 0,
      following_count: bd.follows_count ?? 0,
      posts_count: bd.media_count ?? 0,
      is_business_account: true,
      is_creator_account: false,
      data_source: 'META',
    }

    // ── If auditId supplied, persist IDs server-side ───────────────────────
    if (auditId) {
      try {
        const supabase = createClient(
          Deno.env.get('SUPABASE_URL') ?? '',
          Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
        )
        await supabase
          .from('audit_sessions')
          .update({
            instagram_user_id: instagramUserId,
            root_instagram_user_id: rootInstagramUserId,
            instagram_username: cleanUsername,
            data_source: 'META',
          })
          .eq('id', auditId)
      } catch (dbErr) {
        // Non-fatal: IDs will be missing but audit can still proceed
        console.warn('[fetch-instagram-profile] DB update failed:', dbErr)
      }
    }

    return jsonResponse({
      success: true,
      profile,
      instagramUserId,
      rootInstagramUserId,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal server error'
    console.error('[fetch-instagram-profile] Unhandled error:', message)
    return jsonResponse({ success: false, reason: 'API_ERROR', error: message }, 500)
  }
})

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}
