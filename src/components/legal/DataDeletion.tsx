import { useEffect } from 'react'
import { LegalLayout } from './LegalLayout'

const PAGE_TITLE = 'Data Deletion Instructions | GroWise Media'
const PAGE_DESCRIPTION =
  'Step-by-step instructions to disconnect connected Facebook, Instagram, WhatsApp Business, Meta Ads, YouTube, and LinkedIn accounts and request complete account and data deletion from GroWise Media, operated by TRAININGMUG PRIVATE LIMITED.'

export function DataDeletion() {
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
    <LegalLayout title="Data Deletion Instructions" lastUpdated="December 3, 2026">
      <h2 id="overview" className="font-display text-xl font-bold text-paper-50 pt-2">
        1. Overview
      </h2>
      <p>
        <strong>GroWise Media</strong> (accessible at{' '}
        <a href="https://www.growise.media" className="text-ember-400 hover:text-ember-300 underline">
          https://www.growise.media
        </a>{' '}
        and{' '}
        <a href="https://app.growise.media" className="text-ember-400 hover:text-ember-300 underline">
          https://app.growise.media
        </a>
        ) is an AI-powered social media management and marketing platform owned and operated by{' '}
        <strong>TRAININGMUG PRIVATE LIMITED</strong>.
      </p>
      <p>
        We respect your control over your personal and business data. This page explains how you can disconnect
        connected third-party social media, messaging, and advertising integrations, revoke permissions directly with
        those providers, and request deletion of your GroWise Media account and associated data stored by{' '}
        <strong>TRAININGMUG PRIVATE LIMITED</strong>.
      </p>

      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 text-sm leading-relaxed text-ink-300 space-y-2">
        <p>
          <strong className="text-paper-100">Legal Entity Operating GroWise Media:</strong> TRAININGMUG PRIVATE LIMITED
        </p>
        <div>
          <p className="font-semibold text-paper-100">Registered Office:</p>
          <address className="not-italic text-ink-300 mt-1">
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
          <strong className="text-paper-100">Support &amp; Privacy Email:</strong>{' '}
          <a href="mailto:support@growise.media" className="text-ember-400 hover:text-ember-300 underline">
            support@growise.media
          </a>
        </p>
      </div>

      <h2 id="data-covered" className="font-display text-xl font-bold text-paper-50 pt-4">
        2. Data Covered by Deletion Requests
      </h2>
      <p>
        Upon receiving a verified deletion request, TRAININGMUG PRIVATE LIMITED can delete applicable data associated
        with your GroWise Media account and workspace, including:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Account profile and business information (name, email address, phone number, business details)</li>
        <li>Onboarding details and brand kit information (brand guidelines, colors, tone, audience preferences)</li>
        <li>Content library items, uploaded media assets, and content drafts</li>
        <li>Content calendar entries and scheduled posts</li>
        <li>Connected social media account metadata</li>
        <li>Facebook Page information and related integration data</li>
        <li>Instagram Professional account information, audit records, and related integration data</li>
        <li>WhatsApp Business account information, templates, and related integration data</li>
        <li>Meta Ads account and campaign information stored in GroWise</li>
        <li>YouTube channel information and related integration data</li>
        <li>LinkedIn account information</li>
        <li>OAuth access tokens and refresh tokens stored for connected platforms</li>
        <li>Messages, revision notes, comments, and conversation history stored in the platform</li>
        <li>AI-generated recommendations, scripts, captions, and content drafts</li>
        <li>Analytics and performance information stored in the platform</li>
      </ul>

      <h2 id="disconnect-accounts" className="font-display text-xl font-bold text-paper-50 pt-4">
        3. Disconnect Connected Social Accounts
      </h2>
      <p>
        You can disconnect connected integrations from inside the GroWise Media application by navigating to{' '}
        <strong>Settings &gt; Social Accounts</strong> (or the <strong>Social Accounts</strong> page in your client
        dashboard), locating the platform, and clicking <strong>Disconnect</strong>.
      </p>

      <h3 className="font-display text-base font-semibold text-paper-100 pt-2">
        Integration-Specific Disconnection Details
      </h3>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Instagram:</strong> Open <strong>Social Accounts</strong>, locate <strong>Instagram</strong>, and
          click <strong>Disconnect</strong>. Disconnecting stops future authorized API calls, pauses scheduled
          Instagram publishing, and invalidates stored connection credentials for that account.
        </li>
        <li>
          <strong>Facebook Pages:</strong> Open <strong>Social Accounts</strong>, locate <strong>Facebook</strong>,
          and click <strong>Disconnect</strong>. Disconnecting stops future Page publishing, comment syncing, and
          insights retrieval for the disconnected Page.
        </li>
        <li>
          <strong>WhatsApp Business:</strong> Open your GroWise integration settings, locate your connected{' '}
          <strong>WhatsApp Business</strong> integration, and disconnect it. Disconnecting stops GroWise from sending
          or receiving messages and processing webhook updates on behalf of that WhatsApp Business Account.
        </li>
        <li>
          <strong>Meta Ads (where connected):</strong> Open your GroWise advertising or integration settings and
          disconnect the linked <strong>Meta Ad Account</strong>. Disconnecting halts further Meta Marketing API
          access and campaign reporting syncs.
        </li>
        <li>
          <strong>YouTube / Google:</strong> Open <strong>Social Accounts</strong>, locate <strong>YouTube</strong>,
          and click <strong>Disconnect</strong>. Disconnecting invalidates stored OAuth credentials, pauses scheduled
          video/Shorts uploads, and stops YouTube Analytics retrieval.
        </li>
        <li>
          <strong>LinkedIn:</strong> Open <strong>Social Accounts</strong>, locate <strong>LinkedIn</strong>, and
          click <strong>Disconnect</strong>. Disconnecting pauses scheduled LinkedIn posts and stops further LinkedIn
          API synchronization.
        </li>
      </ul>

      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 text-sm leading-relaxed text-ink-300 space-y-2">
        <p className="font-semibold text-paper-100">Important Distinction Between Actions</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Disconnecting inside GroWise:</strong> Stops future authorized API requests and pauses scheduled
            publishing for that channel. It does <em>not</em> automatically delete your GroWise account or historical
            content drafts and analytics stored in your workspace.
          </li>
          <li>
            <strong>Revoking permissions on the third-party platform:</strong> Immediately terminates GroWise&apos;s
            API authorization at the provider level (Meta, Google, or LinkedIn), preventing future access.
          </li>
          <li>
            <strong>Requesting complete account and data deletion:</strong> Permanently closes your GroWise Media
            account and removes applicable stored workspace and platform data from our active systems (see Section 5).
          </li>
        </ul>
      </div>

      <h2 id="revoke-permissions" className="font-display text-xl font-bold text-paper-50 pt-4">
        4. Revoke Third-Party Platform Permissions Directly
      </h2>
      <p>
        In addition to disconnecting inside GroWise, you may revoke GroWise&apos;s access directly from each
        third-party platform at any time:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Google / YouTube Permissions:</strong> Visit{' '}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ember-400 hover:text-ember-300 underline"
          >
            https://myaccount.google.com/permissions
          </a>
          , find <strong>GroWise</strong> (or <strong>growise-media</strong>), and select{' '}
          <strong>Remove Access</strong>.
        </li>
        <li>
          <strong>Instagram Apps and Websites:</strong> Visit{' '}
          <a
            href="https://www.instagram.com/accounts/manage_access/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ember-400 hover:text-ember-300 underline"
          >
            https://www.instagram.com/accounts/manage_access/
          </a>
          , select <strong>GroWise</strong> under Active Apps and Websites, and click <strong>Remove</strong>.
        </li>
        <li>
          <strong>Facebook Business Integrations (Pages, Instagram, WhatsApp &amp; Ads):</strong> Visit{' '}
          <a
            href="https://www.facebook.com/settings/?tab=business_tools"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ember-400 hover:text-ember-300 underline"
          >
            https://www.facebook.com/settings/?tab=business_tools
          </a>
          , locate <strong>GroWise</strong>, and click <strong>Remove</strong> or modify granted permissions.
          Workspace administrators can also manage WhatsApp Business and Ad Account access in{' '}
          <a
            href="https://business.facebook.com/settings"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ember-400 hover:text-ember-300 underline"
          >
            Meta Business Settings
          </a>
          .
        </li>
      </ul>

      <h2 id="request-deletion" className="font-display text-xl font-bold text-paper-50 pt-4">
        5. How to Request Complete Account and Data Deletion
      </h2>

      <h3 className="font-display text-base font-semibold text-paper-100 pt-2">
        Option 1 — Through GroWise Support (Email)
      </h3>
      <p>
        Send an email directly to our privacy and support team at{' '}
        <a href="mailto:support@growise.media" className="text-ember-400 hover:text-ember-300 underline">
          support@growise.media
        </a>{' '}
        with the subject line: <strong>Data Deletion Request</strong>.
      </p>

      <h3 className="font-display text-base font-semibold text-paper-100 pt-2">
        Option 2 — Preparing Your Account in the GroWise Application
      </h3>
      <p>
        Complete account deletion is currently handled through our verified support process rather than an automated
        in-app delete button. Before submitting your email request, you may optionally disconnect your active channels
        in the application:
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>
          Sign in to your workspace at{' '}
          <a href="https://app.growise.media" className="text-ember-400 hover:text-ember-300 underline">
            https://app.growise.media
          </a>
          .
        </li>
        <li>
          Navigate to <strong>Social Accounts</strong> and disconnect any connected platforms.
        </li>
        <li>
          Email{' '}
          <a href="mailto:support@growise.media" className="text-ember-400 hover:text-ember-300 underline">
            support@growise.media
          </a>{' '}
          with the subject line <strong>Data Deletion Request</strong> and the details listed in Section 6 below.
        </li>
      </ol>

      <h2 id="information-required" className="font-display text-xl font-bold text-paper-50 pt-4">
        6. Information to Include in Your Request
      </h2>
      <p>To help TRAININGMUG PRIVATE LIMITED locate and verify your account promptly, please include:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Your registered GroWise Media account email address</li>
        <li>Your business or organization name</li>
        <li>
          Connected social media account identifiers where applicable (such as Instagram username, Facebook Page
          name/ID, WhatsApp Business phone number, Meta Ad Account ID, YouTube channel name, or LinkedIn page)
        </li>
        <li>A clear statement requesting deletion of your GroWise account and associated data</li>
      </ul>
      <p>
        <strong>Security Notice:</strong> Please do <strong>not</strong> send passwords, OAuth tokens, access tokens,
        or other sensitive credentials in your email. Our team will never ask you for your account passwords.
      </p>

      <h2 id="verification-processing" className="font-display text-xl font-bold text-paper-50 pt-4">
        7. Identity Verification and Processing Timeframe
      </h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Identity Verification:</strong> To prevent unauthorized account or data deletion, we may verify your
          identity (for example, by confirming ownership of the registered account email address) before processing the
          request.
        </li>
        <li>
          <strong>Processing Window:</strong> Verified deletion requests are processed within{' '}
          <strong>30 days</strong> of verification, subject to the legal retention exceptions described in Section 8.
        </li>
        <li>
          <strong>Confirmation:</strong> Once your deletion request has been processed, we will send a confirmation
          email to your registered email address.
        </li>
      </ul>

      <h2 id="retention-exceptions" className="font-display text-xl font-bold text-paper-50 pt-4">
        8. Data Retention Exceptions
      </h2>
      <p>
        Certain limited information may be retained where strictly necessary to comply with applicable law or protect
        system integrity, including:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Financial and transaction records required for accounting, billing, and tax compliance</li>
        <li>Records necessary to comply with applicable statutory, regulatory, or legal obligations</li>
        <li>System security and fraud-prevention logs</li>
      </ul>
      <p>
        Any retained information is strictly restricted to the purpose for which retention is legally required and is
        not used for marketing or ongoing service delivery. Residual copies in encrypted infrastructure backups or
        system logs are cleared according to standard infrastructure rotation cycles. Content already published to
        third-party platforms (such as Facebook, Instagram, WhatsApp, YouTube, or LinkedIn) remains governed by those
        platforms&apos; own deletion tools and policies.
      </p>

      <h2 id="contact" className="font-display text-xl font-bold text-paper-50 pt-4">
        9. Contact Information
      </h2>
      <p>
        For data deletion requests, privacy inquiries, or assistance disconnecting third-party integrations, contact{' '}
        <strong>TRAININGMUG PRIVATE LIMITED</strong> (operator of GroWise Media):
      </p>
      <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 text-sm leading-relaxed text-ink-300 space-y-2">
        <p>
          <strong className="text-paper-100">Legal Entity:</strong> TRAININGMUG PRIVATE LIMITED
        </p>
        <div>
          <p className="font-semibold text-paper-100">Registered Office:</p>
          <address className="not-italic text-ink-300 mt-1">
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

      <div className="mt-12 border-t border-white/10 pt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-400">
        <a href="/" className="text-ink-300 hover:text-ember-400 no-underline">
          Home
        </a>
        <a href="/privacy-policy" className="text-ink-300 hover:text-ember-400 no-underline">
          Privacy Policy
        </a>
        <a href="/terms" className="text-ink-300 hover:text-ember-400 no-underline">
          Terms of Service
        </a>
        <a href="/cookie-policy" className="text-ink-300 hover:text-ember-400 no-underline">
          Cookie Policy
        </a>
        <a href="/data-deletion" className="text-ember-400 hover:text-ember-300 no-underline">
          Data Deletion
        </a>
        <a href="/contact" className="text-ink-300 hover:text-ember-400 no-underline">
          Contact
        </a>
      </div>
    </LegalLayout>
  )
}
