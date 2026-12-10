# KopfKino — Official Website

Official product website, Privacy Policy and Account Deletion page for **KopfKino**,
an Android EPUB/PDF reading and AI-assisted learning application.

> A cinema inside your mind.

## Routes

| Route             | Purpose                                              |
| ----------------- | ---------------------------------------------------- |
| `/`               | Home — brand, features, privacy entry points         |
| `/privacy`        | Privacy Policy (required by Google Play)             |
| `/delete-account` | Account & data deletion instructions (required)      |
| `/contact`        | Contact and support                                  |

Also generated: `/sitemap.xml`, `/robots.txt`, `/icon.svg`, `/opengraph-image`.

All four pages are statically prerendered, publicly accessible without
authentication, and work on direct access and refresh.

## Stack

- **Next.js 16** (App Router) — React 19, all pages `.tsx`
- **TypeScript** (strict)
- **Tailwind CSS 4** — theme tokens in `app/globals.css`
- No backend, no database, no analytics, no third-party scripts

## ⚠️ Placeholders that must be filled before Google Play submission

All of them live in one place: **`lib/site.ts` → `PLACEHOLDERS`**. Edit that
object and every page updates. They render on the site with a dashed amber
outline so they cannot ship unnoticed.

| Key                | Current value                                       | Needed |
| ------------------ | --------------------------------------------------- | ------ |
| `supportEmail`     | `[OFFICIAL SUPPORT EMAIL]`                          | The real support inbox. Appears on `/privacy`, `/delete-account`, `/contact` and the footer. |
| `developerName`    | `[DEVELOPER NAME]`                                  | The developer/publisher name as it appears on the Play listing. |
| `retentionPeriod`  | `[INSERT VERIFIED RETENTION PERIOD]`                | How long data is retained after a deletion request. Must match what the backend actually does. |
| `processingPeriod` | `[INSERT REALISTIC AND IMPLEMENTED PROCESSING PERIOD]` | How long a verified deletion request takes to process. |

Two further items need developer confirmation and are flagged inline on the
pages themselves:

1. **`/privacy` §3** — the exact third-party services (Firebase products, Google
   APIs, and specifically **which AI provider(s)**) must be verified against the
   Android implementation, and each AI provider named explicitly.
2. **`/delete-account`** — the retention and processing periods must be values
   the deletion process can actually meet.

## Google Play compliance notes

- `/privacy` and `/delete-account` are public HTML pages (not PDFs), served over
  HTTPS, reachable without login, and globally accessible.
- Both pages identify the app by name **and** by package `com.kopfkino.reader`.
- **Separate app-side requirement:** Google Play requires apps that allow account
  creation to offer an in-app route to request account deletion. A website with
  email instructions does **not** satisfy that on its own. Confirm the Android app
  exposes an account-deletion entry point (typically Settings → Account → Delete
  account) that links here or initiates the request directly.
- No app store links are included until the listing is live — the home page shows
  a "coming soon" state instead of a fake link.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Deployment

The project builds for two targets from the same source, selected by
environment variables — no code changes needed for either.

| Target | How | URL shape |
| ------ | --- | --------- |
| **Vercel** (recommended) | default build | `https://<project>.vercel.app/privacy` |
| **GitHub Pages** | `STATIC_EXPORT=true` + `NEXT_PUBLIC_BASE_PATH` | `https://<user>.github.io/<repo>/privacy/` |

### Option A — Vercel (free tier)

The project is a standard Next.js app — no configuration needed.

1. Import this repository at <https://vercel.com/new>.
2. Framework preset: **Next.js** (auto-detected). Leave build settings default.
3. Deploy.

### Set the canonical URL

Absolute URLs in Open Graph tags, `robots.txt` and `sitemap.xml` come from
`NEXT_PUBLIC_SITE_URL`. After the first deploy, add it in
**Vercel → Project → Settings → Environment Variables**:

```
NEXT_PUBLIC_SITE_URL = https://<your-project>.vercel.app
```

then redeploy. Without it the code falls back to `https://kopfkino.vercel.app`.

### Option B — GitHub Pages

`.github/workflows/deploy-pages.yml` builds a fully static export and publishes
it. It runs on every push to `main` and can be triggered manually.

**Before it can run, Pages must be turned on by a repo admin:**

1. **The repository must be public** — GitHub Pages is unavailable on private
   repositories for GitHub Free. Either make it public, or use Vercel instead.
2. **Settings → Pages → Build and deployment → Source: _GitHub Actions_.**
3. Re-run the workflow (Actions → *Deploy to GitHub Pages* → *Run workflow*).

The workflow derives `base_path` and `base_url` from
`actions/configure-pages`, so the site works correctly under the
`/<repo-name>/` subpath without hardcoding it.

Build it locally the same way Pages does:

```bash
STATIC_EXPORT=true \
NEXT_PUBLIC_BASE_PATH=/Kopfkino-Reader-Static-Site \
NEXT_PUBLIC_SITE_URL=https://<user>.github.io/Kopfkino-Reader-Static-Site \
npm run build
# then serve ./out
```

`trailingSlash` is enabled for the export so every route is emitted as
`<route>/index.html`, which direct access and refresh need on a plain static
host. `404.html` is generated and picked up by Pages automatically.

#### Which to choose

Vercel gives a shorter, more professional URL for a Play Store listing
(`kopfkino.vercel.app/privacy` vs
`atindimri.github.io/Kopfkino-Reader-Static-Site/privacy/`) and works with the
repository private. GitHub Pages is equally valid for Play compliance — both are
public HTML over HTTPS — but requires a public repository.

## Editing content

| What                               | Where                                   |
| ---------------------------------- | --------------------------------------- |
| Brand copy, tagline, feature list  | `lib/site.ts`                           |
| Colours, type scale, prose styles  | `app/globals.css` (`@theme` block)       |
| Home page sections                 | `app/page.tsx`                          |
| Privacy Policy text                | `app/privacy/page.tsx`                  |
| Deletion instructions              | `app/delete-account/page.tsx`           |

## Accessibility & performance

- Semantic HTML, one `<h1>` per page, labelled landmarks, skip-to-content link.
- Body and accent colours meet WCAG AA against the paper background.
- Keyboard navigable; visible focus rings throughout.
- Entrance animations are pure CSS and are fully disabled under
  `prefers-reduced-motion`. Content is never hidden behind JavaScript — the site
  renders completely with scripting disabled.
