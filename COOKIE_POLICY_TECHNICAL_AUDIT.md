# GroWise Media — Cookie & Browser Storage Technical Audit

**Audit Date:** December 3, 2026  
**Legal Entity:** TRAININGMUG PRIVATE LIMITED (operating GroWise Media)  
**Audited Repository:** `growise-media-website` (`https://www.growise.media`)  
**External Application Domain:** `https://app.growise.media` *(source code not present in this repository; behaviors on that domain are explicitly marked as **Unverified** below)*

---

## 1. Technology Audit Matrix

| Technology | Found in Code | Active in Production | Purpose | Policy Disclosure Required | Verification Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cookies (Direct JS / `document.cookie`)** | No | No (`www.growise.media`) / Unverified (`app.growise.media`) | No client-side cookie setting or cookie libraries (`js-cookie`, etc.) exist in this repo. | Clarify essential HTTP cookies may be used for backend-managed authentication/security sessions when signed in. | **Confirmed** (`www.growise.media`); **Unverified** (`app.growise.media`) |
| **Cookies (Backend Auth via `credentials: 'include'`)** | Yes (`src/portal/lib/authService.ts:49,63`) | Conditional (active only when `VITE_API_BASE_URL` backend is configured) | Sends/receives HTTP session cookies with `/api/auth/me` and `/api/auth/logout` for Spring Boot OAuth2 authentication. Cookie names, `HttpOnly`, `Secure`, `SameSite`, and expiry are set server-side. | Yes — Essential Authentication / Session Cookies (when backend OAuth session is active). | **Confirmed** (client call); **Unverified** (backend cookie attributes) |
| **Supabase Auth Storage** | Client initialized (`src/audit/services/supabaseClient.ts:14-16`), but `supabase.auth.*` is **not called** | No (`supabase.auth` unused in this repo); Supabase DB & Edge Functions are active | `@supabase/supabase-js` `createClient()` is initialized with default browser options (not SSR cookies) for audit/lead database tables and Edge Functions. | Yes — Correct prior inaccurate claim that Supabase sets a session cookie in this website. | **Confirmed** (`www.growise.media`); **Unverified** (`app.growise.media`) |
| **`localStorage`** | Yes (5 keys across 4 files) | Yes | Stores portal auth session (`growise.session`), portal state/brand kit/settings (`growise.portal`), cached Instagram audit reports (`growise_audit_reports_v1`, `growise_level2_reports_v1`), and cached audit leads (`growise_audit_leads_v1`). | Yes — Dedicated Browser Storage Technologies section distinguishing `localStorage` from cookies. | **Confirmed** |
| **`sessionStorage`** | No | No (`www.growise.media`) / Unverified (`app.growise.media`) | Not used in this repository. | Do not claim active use on `www.growise.media`. | **Confirmed** (`www.growise.media`); **Unverified** (`app.growise.media`) |
| **`IndexedDB`** | No | No (`www.growise.media`) / Unverified (`app.growise.media`) | Not used in this repository. | Do not claim active use on `www.growise.media`. | **Confirmed** (`www.growise.media`); **Unverified** (`app.growise.media`) |
| **Service Worker / Cache API** | No | No (`www.growise.media`) / Unverified (`app.growise.media`) | No Service Worker registration or Cache API calls found. | Do not claim active use on `www.growise.media`. | **Confirmed** (`www.growise.media`); **Unverified** (`app.growise.media`) |
| **Google Analytics** | No | No (`www.growise.media`) / Unverified (`app.growise.media`) | Not present in `index.html`, `package.json`, or `src/`. | State no third-party advertising/analytics cookies are deployed in `www.growise.media`; verify `app.growise.media` before asserting platform-wide absence. | **Confirmed** (`www.growise.media`); **Unverified** (`app.growise.media`) |
| **Google Tag Manager** | No | No (`www.growise.media`) / Unverified (`app.growise.media`) | Not present in `index.html` or `src/`. | Same as above. | **Confirmed** (`www.growise.media`); **Unverified** (`app.growise.media`) |
| **Meta Pixel** | No | No (`www.growise.media`) / Unverified (`app.growise.media`) | No `fbq` or `fbevents.js` script found in `index.html` or `src/`. | Same as above. | **Confirmed** (`www.growise.media`); **Unverified** (`app.growise.media`) |
| **Meta Conversions API** | No | No (`www.growise.media`) / Unverified (`app.growise.media`) | No Conversions API calls found in `src/` or `supabase/functions/`. | Same as above. | **Confirmed** (`www.growise.media`); **Unverified** (`app.growise.media`) |
| **LinkedIn Insight Tag** | No | No (`www.growise.media`) / Unverified (`app.growise.media`) | No `snap.licdn.com` or LinkedIn tracking scripts found. | Same as above. | **Confirmed** (`www.growise.media`); **Unverified** (`app.growise.media`) |
| **Third-Party Embeds** | No `<iframe>` / video / chat embeds; external fonts & images only (`index.html:165-173`) | Google Fonts & Unsplash preconnect active | Loads Google Fonts stylesheets (`fonts.googleapis.com`, `fonts.gstatic.com`) and preconnects to `images.unsplash.com`. No YouTube/Meta/social iframes, payment SDKs, or chat widgets found. | Yes — Distinguish external static asset requests & server-side APIs (Supabase, Meta Graph API, Resend) from third-party tracking cookies. | **Confirmed** (`www.growise.media`); **Unverified** (`app.growise.media`) |

---

## 2. Detailed Source-Level Findings

### A. Cookie & HTTP Credential Usage
- **No direct cookie writes**: Zero occurrences of `document.cookie`, `cookieStore`, `js-cookie`, or `universal-cookie` across `src/`, `index.html`, and `package.json`.
- **Prepared Backend Session Cookies**:
  - `src/portal/lib/authService.ts` — `fetchCurrentUser()` (line 49): `fetch(api('/api/auth/me'), { credentials: 'include' })`
  - `src/portal/lib/authService.ts` — `signOut()` (line 63): `fetch(api('/api/auth/logout'), { method: 'POST', credentials: 'include' })`
  - `src/portal/lib/authConfig.ts` — `GOOGLE_AUTHORIZE_ENDPOINT` (line 50) & `isGoogleOAuthConfigured` (line 58): indicates OAuth2 login redirects to a Spring Boot backend (`VITE_API_BASE_URL`), which manages HTTP session cookies when configured.
- **Cookie Consent Mechanism**: None implemented in this repository.

### B. Supabase Configuration
- `src/audit/services/supabaseClient.ts` (lines 1–16): Initializes `createClient(supabaseUrl, supabaseAnonKey)` using default browser client configuration.
- `supabase.auth` is **not invoked** anywhere in `src/`.
- Supabase is used for:
  - Storing/reading Instagram audit sessions, profiles, media, scores, findings, recommendations, leads, and functional audit events (`src/audit/services/auditOrchestrator.ts`, `src/audit/services/analyticsService.ts`).
  - Invoking Edge Functions (`fetch-instagram-profile`, `instagram-audit`, `inquiries`).

### C. `localStorage` Keys Identified (Confirmed)
1. **`growise.session`** — `src/portal/lib/auth.tsx` (lines 15, 59–71, 157–162):
   - Functions: `loadSession()`, `persist()`, `logout()`.
   - Purpose: Persists client portal user session and onboarding status across page reloads; removed via `localStorage.removeItem('growise.session')` on logout.
2. **`growise.portal`** — `src/portal/lib/store.tsx` (lines 32, 67–84, 115):
   - Function: `loadPersisted()` and `useEffect` persistence hook.
   - Purpose: Stores content revision state, read notification/conversation IDs, connected platform demo overrides, brand kit, portal settings, and extra messages.
3. **`growise_audit_reports_v1`** — `src/audit/services/auditOrchestrator.ts` (lines 19, 25–48):
   - Functions: `getLocalReports()`, `saveLocalReport()`.
   - Purpose: Caches generated Instagram audit reports locally for fast report reload and offline/fallback resilience.
4. **`growise_audit_leads_v1`** — `src/audit/services/auditOrchestrator.ts` (lines 20, 50–92, 544–545):
   - Functions: `getLocalLeads()`, `saveLocalLead()`, `updateLeadStatus()`.
   - Purpose: Local cache of audit lead submissions alongside Supabase `audit_leads` storage.
5. **`growise_level2_reports_v1`** — `src/audit/types/level2.ts` (lines 218–247):
   - Functions: `getStoredLevel2Report()`, `storeLevel2Report()`.
   - Purpose: Caches structured Level-2 Instagram audit reports by `auditId`.

### D. First-Party Event Logging & Attribution (Non-Cookie)
- `src/audit/services/analyticsService.ts` (lines 4–38): `AnalyticsService.trackEvent()` records operational audit lifecycle events (`AUDIT_STARTED`, `REPORT_GENERATED`, `LEAD_SUBMITTED`) to Supabase table `audit_events`. Does not set cookies.
- `supabase/functions/inquiries/index.ts` (lines 298–301): Captures `page_url`, `utm_source`, `utm_medium`, `utm_campaign` submitted with the public inquiry form (`LeadForm.tsx`). Does not set cookies.

### E. Server-Side Third-Party APIs (Do NOT Set First-Party Browser Cookies)
- **Supabase**: Cloud Postgres database and Edge Functions (`src/audit/services/supabaseClient.ts`).
- **Vercel**: Static/SPA hosting, HTTPS edge delivery, and `/meta-graph/:path*` rewrite (`vercel.json:1-9`).
- **Meta Graph API**: Called server-side from `supabase/functions/fetch-instagram-profile/index.ts` and `supabase/functions/instagram-audit/index.ts`.
- **Resend**: Called server-side from `supabase/functions/inquiries/index.ts` (line 358) for internal inquiry email notifications.

---

## 3. Discrepancies Found in Previous `CookiePolicy.tsx`

| Previous Statement in `CookiePolicy.tsx` | Actual Codebase Behavior | Correction Applied |
| :--- | :--- | :--- |
| *"GroWise uses session-based authentication through Supabase. A session cookie is set when you log in..."* | `supabase.auth` is not used in this repo. Portal sessions are stored in `localStorage` (`growise.session`), while backend OAuth2 calls (`authService.ts`) use `credentials: 'include'` for external Spring Boot session cookies when configured. | Rewrote Section 3 to accurately describe browser `localStorage` session persistence and conditional backend HTTP session cookies without falsely attributing session cookies to Supabase. |
| *"LocalStorage data stays on your device and is not sent to our servers."* | Audit reports and leads cached in `localStorage` (`growise_audit_reports_v1`, `growise_audit_leads_v1`, `growise_level2_reports_v1`) mirror data also transmitted to/from Supabase; portal session/settings data is sent when authenticated backend APIs are enabled. | Removed the inaccurate blanket claim and explained accurately what is stored locally vs. synced with backend services. |
| *"GroWise uses essential cookies... Security — Protecting against cross-site request forgery"* | No CSRF cookie is set by this frontend repo; CSRF protection cookies only apply if enabled on the external Spring Boot backend (`app.growise.media`). | Scoped essential cookie disclosures accurately to strictly necessary session/security cookies set by backend authentication services when used. |
| Missing legal entity & registered office | Previous policy referenced only `GroWise` without **TRAININGMUG PRIVATE LIMITED** or registered office address. | Added **TRAININGMUG PRIVATE LIMITED** and registered office address matching Privacy Policy, Terms, Data Deletion, and Contact pages. |
| Blanket claim *"GroWise does not currently use Google Analytics, Meta Pixel..."* without domain scoping | Confirmed absent in `www.growise.media` repo, but `app.growise.media` source code is external and unverified here. | Accurately disclosed that no third-party advertising/tracking pixels are active on `www.growise.media` and noted that first-party functional event logging (`audit_events`) operates server-side without advertising cookies. |

---

## 4. Recommended Technical & Compliance Actions (Separate from Policy Copy)

1. **Audit `app.growise.media` Production Domain**:
   - Inspect the `app.growise.media` codebase and live browser DevTools (`Application > Cookies / Local Storage / Session Storage / IndexedDB`) to verify actual cookie names, `HttpOnly`/`Secure`/`SameSite` flags, expiry durations, and whether any analytics/tracking scripts (GA4, Meta Pixel, PostHog, etc.) are loaded on `app.growise.media`.
2. **Cookie Consent Banner Recommendation**:
   - **Current status**: Because no third-party advertising, behavioral tracking, or non-essential analytics cookies are active on `www.growise.media`, a cookie consent banner is **not** strictly required for essential functionality alone.
   - **Action trigger**: If Google Analytics, Meta Pixel, LinkedIn Insight Tag, or any non-essential cookies are added to either `www.growise.media` or `app.growise.media` in the future, implement a real opt-in Cookie Consent Management mechanism before firing those scripts and update Section 5 & Section 7 of the Cookie Policy.
3. **Avoid Caching Lead PII in Browser `localStorage`**:
   - `src/audit/services/auditOrchestrator.ts` currently caches `audit_leads` in `localStorage` (`growise_audit_leads_v1`). Consider removing or restricting client-side `localStorage` caching of lead PII on shared devices.
4. **Update `index.html` Canonical / Organization Metadata**:
   - `index.html` currently references `https://growise.com/` in canonical/OG/JSON-LD tags rather than `https://www.growise.media/`. Update separately to match the production domain.

