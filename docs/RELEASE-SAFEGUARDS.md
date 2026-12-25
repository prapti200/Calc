# Numzyra Production Release Safeguards & Safe Rollback Procedure

These safeguards prevent accidental route loss, broken redirects, duplicate canonicals, stale duplicate source overwrites, cache-version drift, and silent production regressions (such as the December rollback).

---

## 1. Two Distinct Verification Stages

**Build / CI success does NOT equal live deployment success.**

| Stage | Workflow / Command | What it Proves |
| :--- | :--- | :--- |
| **1. Local / CI Build Gate** | `.github/workflows/ci.yml` (`npm ci`, `npm run build`, `npm run test:safeguards`, `npm run test:seo`, `npm run test:e2e`) | Code builds reproducibly, matches the canonical baseline, has zero stale duplicate drift, passes SEO checks, and passes all 52 headless Chrome E2E checks against local `out/`. |
| **2. Live Deployment Smoke Test (Read-Only)** | `.github/workflows/live-smoke.yml` (`npm run test:live`) | Cloudflare Pages has actually published the live site on `https://numzyra.com`, sitemap & robots are live, key legacy 301 redirects work, `/financial/loan-calculator` returns 200, live `20% of 280 = 56` works, and zero first-party console/network errors occur. |

Always run **Live Deployment Smoke Test** manually (via GitHub Actions `workflow_dispatch` or `npm run test:live` locally) **after** Cloudflare Pages finishes publishing a deployment.

---

## 2. Version-Controlled Canonical Baseline

File: `config/canonical-baseline.json`

`npm run test:safeguards` compares every build against this committed snapshot and **fails CI** if any of the following happen without explicit review:

- Any calculator route is removed or added
- Any sitemap URL is lost or added
- Any canonical URL changes
- Any redirect rule in `public/_redirects` is added, removed, or modified (also guarded by SHA-256)
- Any critical historical URL or redirect is missing (including `/financial/loan-calculator`, `/scientific`, `/finance -> /financial`, `/math/scientific-calculator -> /scientific`, etc.)
- Any sitemap URL contains `noindex`, or `robots.txt` blocks `/` or drops `Sitemap: https://numzyra.com/sitemap.xml`
- Source (`js/`, `css/`, `assets/`) drifts from `public/` or `out/`
- Generated `public/partials/*.txt` or `public/_redirects` drifts from `index.html` or `lib/registry.js`
- `window.__OMNI_ASSET_VER__` or `/js/*.js?v=...` preload tags drift from the deterministic SHA-256 version computed in `next.config.mjs`
- Nested legacy `Calc-main/` leaks into `out/`

### Updating the Baseline Intentionally
Only update the baseline when a PR **intentionally** adds/removes/redirects a canonical route:
1. Review the intended route/redirect change in code (`lib/registry.js`, etc.).
2. Run `npm run build && npm run baseline:update`.
3. Run `git diff config/canonical-baseline.json` and review every added/removed/changed line.
4. Re-run `npm run test:safeguards`, `npm run test:seo`, and `npm run test:e2e`.
5. Commit `config/canonical-baseline.json` in the same PR so reviewers approve the exact baseline diff.

**Never** run `npm run baseline:update` automatically in CI or to silence an unexpected failure.

---

## 3. Stale Duplicate Directory Warning

The repository contains a legacy nested `Calc-main/` folder (tracked historically). It is **not** used by Next.js builds, and `npm run test:safeguards` fails if it ever leaks into `out/Calc-main`. Do not copy files from `Calc-main/` over root source directories (`js/`, `css/`, `assets/`, `public/`, `app/`, `components/`, `lib/`).

---

## 4. Safe Rollback Procedure (Preserves Technical & SEO Fixes)

**Do NOT reset `main` to an older pre-audit commit** (that restores broken URLs, duplicate routes, missing redirects, and stale engine code).

1. **Identify the specific bad commit(s)** using `git log --oneline -n 20` and verify the exact regression.
2. **Create a revert branch** from current `main`:
   ```powershell
   git checkout -b rollback/revert-<short-sha>
   git revert <bad-sha>
   ```
   (Use `git revert` — never `git reset --hard` + force-push on `main`.)
3. **Inspect the revert diff** to confirm it does **not**:
   - Remove `/financial/loan-calculator` or any active calculator route
   - Re-add `/math/scientific-calculator` as an indexable page
   - Remove or alter `public/_redirects` entries or `config/canonical-baseline.json`
   - Introduce `noindex` on public pages or remove AdSense guards on `404.html`
   - Overwrite root source files with stale copies from `Calc-main/`
4. **Run the full local gate before opening a PR:**
   ```powershell
   npm ci
   npm run build
   npm run test:safeguards
   npm run test:seo
   npm run test:e2e
   ```
5. **Open a Pull Request** into `main`, wait for the **CI Release Safeguards** workflow to pass, and obtain explicit review before merging.
6. **After Cloudflare Pages deploys**, run the read-only **Live Deployment Smoke Test** (`workflow_dispatch` or `npm run test:live`) and confirm all live checks pass.
7. **If a Cloudflare Pages deployment must be rolled back urgently**, roll back **temporarily** in Cloudflare Pages Deployments **only** to a known-good post-`dc74593` deployment (never pre-December fix commits), then immediately follow up with a reviewed revert PR on `main` so git stays the source of truth.

---

## 5. Manual Hosting & GitHub Settings (Not Applied Automatically)

### A. Cloudflare Dashboard — `www` → Apex 301 Redirect Rule
Cloudflare Pages `_redirects` does not support hostname-based rules. Configure manually in the `numzyra.com` zone:
- **Rules → Redirect Rules → Create rule**
- **Name:** `Redirect www to apex (301)`
- **Expression:** `(http.host eq "www.numzyra.com")`
- **Type:** `Dynamic`
- **Expression:** `concat("https://numzyra.com", http.request.uri.path)`
- **Status code:** `301`
- **Preserve query string:** Checked
- Once active, run `live-smoke.yml` with `strict_www_redirect: true` to confirm.

### B. GitHub Branch Protection (Recommended)
In **Settings → Branches → Branch protection rules** for `main`:
- Require a pull request before merging
- Require status checks to pass before merging: select **`Build, Baseline Safeguards, SEO & E2E`**
- Do not allow force pushes or branch deletion on `main`
