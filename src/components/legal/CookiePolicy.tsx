import { useEffect } from 'react'
import { LegalLayout } from './LegalLayout'

const PAGE_TITLE = 'Cookie Policy | GroWise Media (TRAININGMUG PRIVATE LIMITED)'
const PAGE_DESCRIPTION =
  'Learn how GroWise Media, owned and operated by TRAININGMUG PRIVATE LIMITED, uses essential cookies, browser localStorage, and authentication technologies.'

export function CookiePolicy() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = PAGE_TITLE

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDesc = metaDesc?.getAttribute('content') ?? null
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.setAttribute('name', 'description')
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute('content', PAGE_DESCRIPTION)

    return () => {
      document.title = previousTitle
      if (metaDesc && previousDesc !== null) {
        metaDesc.setAttribute('content', previousDesc)
      }
    }
  }, [])

  return (
    <LegalLayout title="Cookie Policy" lastUpdated="December 3, 2026">
      <p>
        This Cookie Policy explains how <strong>GroWise Media</strong> (accessible at{' '}
        <a href="https://www.growise.media" className="text-ember-400 hover:text-ember-300 underline">
          https://www.growise.media
        </a>{' '}
        and{' '}
        <a href="https://app.growise.media" className="text-ember-400 hover:text-ember-300 underline">
          https://app.growise.media
        </a>
        ), owned and operated by <strong>TRAININGMUG PRIVATE LIMITED</strong>, uses cookies and browser storage
        technologies. For broader details on how we collect and process personal data, please review our{' '}
        <a href="/privacy-policy" className="text-ember-400 hover:text-ember-300 underline">
          Privacy Policy
        </a>
        .
      </p>

      <h2 id="what-are-cookies" className="font-display text-xl font-bold text-paper-50 pt-2">
        1. What Are Cookies?
      </h2>
      <p>
        Cookies are small text files placed on your browser or device by a web server or web application when you
        visit a website. They are commonly used to maintain authenticated sessions, enforce security protections,
        and remember user preferences across page requests.
      </p>
      <p>
        Cookies are distinct from browser storage mechanisms such as <code>localStorage</code>,{' '}
        <code>sessionStorage</code>, and <code>IndexedDB</code>. While HTTP cookies can be automatically transmitted
        by your browser with server requests, browser storage mechanisms store structured key-value data locally
        within your browser&apos;s origin storage and are accessed only by client-side application scripts when
        needed.
      </p>

      <h2 id="essential-cookies" className="font-display text-xl font-bold text-paper-50 pt-4">
        2. Essential Cookies
      </h2>
      <p>
        The public GroWise Media marketing website does not set client-side JavaScript cookies for advertising or
        cross-site tracking. When you sign in to authenticated GroWise application services connected to our backend,
        strictly necessary HTTP cookies may be used solely for:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Authentication &amp; Session Management:</strong> Verifying your authenticated session when
          communicating with backend OAuth and account endpoints.
        </li>
        <li>
          <strong>Security &amp; Request Integrity:</strong> Supporting server-side session security and cross-site
          request forgery (CSRF) protections where enabled by our authentication backend.
        </li>
        <li>
          <strong>Core Website &amp; Application Functionality:</strong> Enabling secure access to protected
          workspace routes and account actions.
        </li>
      </ul>
      <p>
        Because these cookies are strictly necessary to provide the authenticated services you request, they cannot
        be disabled without affecting login and core application functionality.
      </p>

      <h2 id="authentication-sessions" className="font-display text-xl font-bold text-paper-50 pt-4">
        3. Authentication and Session Management
      </h2>
      <p>
        GroWise uses browser-based authentication state together with backend session verification depending on the
        connected sign-in flow:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Client-Side Session Persistence:</strong> In the GroWise web portal, your active session profile
          and onboarding status are stored in browser <code>localStorage</code> so your session remains active across
          page reloads.
        </li>
        <li>
          <strong>Backend OAuth &amp; Authenticated API Requests:</strong> When backend OAuth sign-in (such as Google
          OAuth) is active, the web client sends authenticated requests with browser credentials included so our
          backend can validate and terminate your server-side session.
        </li>
        <li>
          <strong>Signing Out:</strong> When you click <strong>Log out</strong>, GroWise requests session termination
          on the authentication backend (where active) and immediately removes your stored session record from
          browser <code>localStorage</code>.
        </li>
      </ul>

      <h2 id="browser-storage" className="font-display text-xl font-bold text-paper-50 pt-4">
        4. Browser Storage Technologies
      </h2>
      <p>
        Separately from HTTP cookies, the GroWise web interface uses browser <code>localStorage</code> to support
        portal functionality and audit report continuity. Specifically, <code>localStorage</code> is used for:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Portal Session State:</strong> Keeping you signed in and tracking onboarding completion status.
        </li>
        <li>
          <strong>Workspace &amp; Portal Preferences:</strong> Retaining brand kit settings, notification
          preferences, content revision drafts, read status indicators, and portal UI state.
        </li>
        <li>
          <strong>Cached Audit Reports &amp; Submissions:</strong> Caching generated Instagram audit reports and
          related session records locally so reports load reliably and remain viewable when navigating back to an
          audit URL.
        </li>
      </ul>
      <p>
        While <code>localStorage</code> is stored locally on your device rather than automatically attached as an
        HTTP cookie header, certain data mirrored in local cache (such as audit reports, lead submissions, or
        account settings) is also transmitted to or retrieved from our backend services when you run an audit,
        submit a form, or use connected workspace features.
      </p>
      <p>
        The GroWise marketing website does not currently use <code>sessionStorage</code>, <code>IndexedDB</code>, or
        Service Worker caches. You can clear <code>localStorage</code> at any time through your browser&apos;s site
        data settings (see Section 8).
      </p>

      <h2 id="analytics-tracking" className="font-display text-xl font-bold text-paper-50 pt-4">
        5. Analytics and Tracking Technologies
      </h2>
      <p>
        The GroWise Media marketing website (<code>https://www.growise.media</code>) does not deploy third-party
        advertising pixels or behavioral tracking scripts such as Google Analytics, Google Tag Manager, Meta Pixel,
        Meta Conversions API browser scripts, or LinkedIn Insight Tag.
      </p>
      <p>
        To operate and improve our free Instagram audit tool and website inquiry forms, GroWise records limited
        first-party operational events (such as audit start, report generation, and form submission status) directly
        in our backend database, and captures standard referral/UTM parameters only when you voluntarily submit an
        inquiry form. These first-party operational logs do not use third-party advertising cookies.
      </p>
      <p>
        If we introduce third-party analytics or advertising measurement technologies on our website or application
        in the future, we will update this Cookie Policy accordingly and implement appropriate user consent controls
        before activating non-essential tracking.
      </p>

      <h2 id="third-party-services" className="font-display text-xl font-bold text-paper-50 pt-4">
        6. Third-Party Cookies and Services
      </h2>
      <p>
        GroWise integrates with third-party infrastructure and platform APIs. It is important to distinguish between
        browser-level requests and server-to-server API processing:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Server-to-Server API Integrations (No GroWise Tracking Cookies):</strong> Our integrations with{' '}
          <strong>Supabase</strong> (database and edge functions), <strong>Vercel</strong> (hosting and edge
          delivery), <strong>Meta APIs</strong> (Facebook Pages, Instagram, WhatsApp Business, and Meta Marketing
          APIs), <strong>Google / YouTube APIs</strong>, and <strong>Resend</strong> (transactional email delivery)
          operate through API calls to provide requested functionality and do not automatically place third-party
          advertising cookies on your browser through GroWise.
        </li>
        <li>
          <strong>External Fonts &amp; Static Assets:</strong> Our website loads typography stylesheets from Google
          Fonts and may display hosted visual assets, which involve standard browser HTTPS requests to those asset
          hosts.
        </li>
        <li>
          <strong>Third-Party OAuth &amp; External Websites:</strong> When you leave GroWise to authenticate on an
          external provider&apos;s consent screen (such as Google or Meta login pages) or follow external links,
          those third-party domains set and govern their own cookies under their respective privacy and cookie
          policies.
        </li>
      </ul>

      <h2 id="cookie-consent" className="font-display text-xl font-bold text-paper-50 pt-4">
        7. Cookie Consent and User Choices
      </h2>
      <p>
        Because the GroWise Media website currently relies only on strictly necessary authentication/security
        mechanisms and functional browser <code>localStorage</code> — and does not deploy non-essential advertising
        or cross-site tracking cookies — we do not display a separate cookie consent preference banner on the
        marketing website.
      </p>
      <p>
        You remain in full control of cookies and browser storage through your web browser settings (see Section 8).
        Should we introduce any non-essential analytics or marketing cookies in the future, we will provide an
        appropriate consent mechanism before setting them.
      </p>

      <h2 id="managing-cookies" className="font-display text-xl font-bold text-paper-50 pt-4">
        8. Managing Cookies and Browser Storage
      </h2>
      <p>
        You can view, block, or clear cookies and site data (including <code>localStorage</code>) at any time using
        your browser settings:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Google Chrome:</strong> Settings &gt; Privacy and security &gt; Third-party cookies / Site settings
          &gt; View permissions and data stored across sites.
        </li>
        <li>
          <strong>Mozilla Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data &gt;
          Manage Data.
        </li>
        <li>
          <strong>Apple Safari:</strong> Settings (or Preferences) &gt; Privacy &gt; Manage Website Data.
        </li>
        <li>
          <strong>Microsoft Edge:</strong> Settings &gt; Cookies and site permissions &gt; Manage and delete cookies
          and site data.
        </li>
      </ul>
      <p>
        Please note that clearing site data or authentication-related <code>localStorage</code> will sign you out of
        GroWise and require you to log in again.
      </p>

      <h2 id="consequences" className="font-display text-xl font-bold text-paper-50 pt-4">
        9. Consequences of Disabling Cookies and Browser Storage
      </h2>
      <p>
        Blocking essential authentication cookies or disabling browser <code>localStorage</code> may prevent parts of
        GroWise from working as intended. Specifically, you may be unable to remain signed in, complete onboarding,
        retain portal preferences, or reload locally cached audit reports.
      </p>

      <h2 id="changes" className="font-display text-xl font-bold text-paper-50 pt-4">
        10. Changes to This Policy
      </h2>
      <p>
        TRAININGMUG PRIVATE LIMITED may update this Cookie Policy periodically to reflect changes in the technologies
        used on GroWise Media or applicable legal and platform requirements. Any updates will be posted on this page
        with a revised &quot;Last updated&quot; date.
      </p>

      <h2 id="contact" className="font-display text-xl font-bold text-paper-50 pt-4">
        11. Contact Us
      </h2>
      <p>
        GroWise Media is a product owned and operated by <strong>TrainingMug Private Limited</strong>. For questions
        about this Cookie Policy or our use of browser storage technologies, please contact us:
      </p>
      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 text-sm leading-relaxed text-ink-300 space-y-2">
        <p>
          <strong className="text-paper-100">Legal Entity:</strong> TRAININGMUG PRIVATE LIMITED
        </p>
        <div>
          <p className="font-semibold text-paper-100">Registered Office:</p>
          <address className="mt-1 not-italic text-ink-300">
            FLAT NO-302, PLOT NO-09 ESHWAR RESIDENCY,
            <br />
            5TH PHASE KPHB COLONY,
            <br />
            MALKAJGIRI, HYDERABAD,
            <br />
            TELANGANA, INDIA – 500072.
          </address>
        </div>
        <p>
          <strong className="text-paper-100">Email:</strong>{' '}
          <a href="mailto:support@growise.media" className="text-ember-400 hover:text-ember-300 underline">
            support@growise.media
          </a>
        </p>
        <p>
          <strong className="text-paper-100">Website:</strong>{' '}
          <a href="https://www.growise.media" className="text-ember-400 hover:text-ember-300 underline">
            https://www.growise.media
          </a>
        </p>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-sm text-ink-400">
        <a href="/" className="text-ink-300 no-underline hover:text-ember-400">
          Home
        </a>
        <a href="/privacy-policy" className="text-ink-300 no-underline hover:text-ember-400">
          Privacy Policy
        </a>
        <a href="/terms" className="text-ink-300 no-underline hover:text-ember-400">
          Terms of Service
        </a>
        <a href="/cookie-policy" className="text-ember-400 no-underline hover:text-ember-300">
          Cookie Policy
        </a>
        <a href="/data-deletion" className="text-ink-300 no-underline hover:text-ember-400">
          Data Deletion
        </a>
        <a href="/contact" className="text-ink-300 no-underline hover:text-ember-400">
          Contact
        </a>
      </div>
    </LegalLayout>
  )
}
