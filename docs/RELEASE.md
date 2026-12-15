# Release process: directshelf.in

Nothing reaches directshelf.in without passing CI and being tested on dev first.

## Environments

| Environment | Branch | URL | Indexed by Google |
|---|---|---|---|
| Production | `main` | https://directshelf.in | Yes |
| Dev | `develop` | https://dev.directshelf.in | No (X-Robots-Tag noindex on every response) |
| Preview | any pull request | Netlify posts the link on the PR | No |

One Netlify site serves all three. `scripts/env-guard.mjs` marks every non-production build noindex.

## Flow

1. Branch from `develop`: `feature/<short-name>` or `fix/<short-name>`.
2. Open a pull request into `develop`. CI runs; Netlify builds a preview.
3. Test on the preview with the PR checklist. Merge when CI is green.
4. `develop` deploys to dev.directshelf.in. Test again there.
5. Open a pull request `develop` -> `main`. Needs green CI and one approval (Santosh or Venky).
6. Merge. `main` deploys to directshelf.in. Open the live site and run the checklist once more.

Never push directly to `main` or `develop`. Never edit the site in Lovable: it commits straight to `main` and skips every check.

## Rollback

Netlify > Deploys > pick the last good production deploy > "Publish deploy". Live in seconds. Then fix forward through the normal flow.

## Checks (CI, `.github/workflows/ci.yml`)

| Check | What it does | Blocks merge |
|---|---|---|
| Build | `npm ci`, lint, type check, production build | Yes |
| Site gate | `scripts/check-site.mjs`: real text in the HTML, one H1, title, description, canonical on directshelf.in, robots.txt, sitemap.xml, no banned claims (2-4 hour, same-day, last-mile, doorstep) | Yes (passes since the Phase 1 rebuild) |
| Lighthouse | Performance, accessibility, best practices, SEO scores on the built pages; report saved as a CI artifact | Warnings only |

Run them locally before pushing:

```bash
npm ci && npm run ci && npm run check:site
```

## One-time setup (needs Netlify team access and GitHub admin)

**Netlify** (Site configuration > Build & deploy > Branches and deploy contexts)
- Production branch: `main`
- Branch deploys: `develop` only
- Deploy previews: any pull request against `main` or `develop`
- Domain management: add `dev.directshelf.in` as the branch subdomain for `develop`
- Build settings come from `netlify.toml`; leave the UI build command empty

**GoDaddy DNS**
- `CNAME  dev  ->  directshelf.netlify.app`

**GitHub** (Settings > Branches > rulesets for `main` and `develop`)
- Require a pull request before merging (`main`: 1 approval)
- Require status checks: `Build` and `Site gate (SEO, GEO, brand claims)`
- Block force pushes and deletions
- Do not allow bypass

## After launch

- Uptime monitor on https://directshelf.in (free tier is enough)
- Google Search Console and GA4 on the production domain only
