# Website Growth Master Prompt v3.0: wrinkle-creams.com

Re-run 9 Dec 2026 (extends the 8 Dec plan; the eye-page title is live). Sources: live HTML (25 sitemap URLs), repo `wrinkle-creams.com` at ed15be0 (static HTML on Cloudflare Workers assets), DataForSEO Labs Google US ranked keywords (7, 9 Dec 2026).

## Part 1: Website information
| Item | Value |
|---|---|
| Business | Independent wrinkle-cream advice for women (no active affiliate links) |
| Stack | Static HTML; Workers static assets with `.assetsignore` |
| Content | 25 pages: best-of, eye, neck, age-band, skin-type, ingredients, routines |

## Part 2: Commercial strategy
The site wins on "why" questions and age-specific queries. The eye page is the only ranking page, so the rest of the site should feed it.

## Part 3: Research findings
| Keyword | Vol | Pos | URL |
|---|---|---|---|
| eye lines under eyes | 50 | 41 | /eye-wrinkle-creams |
| best products for under eye lines | 40 | 36 | same |
| best under eye cream for fine lines and wrinkles | 40 (up 250% yoy) | 37 | same |
| best eye wrinkle cream for women over 50 | 30 | **10** | same |
| why am i getting lines under my eyes | 30 | **5** | same |
| why do i have a wrinkle under my eye | 30 | **4** | same |
| under eye wrinkle cream for sensitive skin | 20 | 20 | same |

**Findings:**
- The over-40, over-50 and over-60 pages had no link to the eye page, even though it ranks #10 for the over-50 eye query.
- Unknown URLs returned an empty 404 body.
- Repo files (reports, README, wrangler.toml) are correctly hidden by `.assetsignore`.
- The contact form was rewired on 8 Dec (PR #3).

## Part 4: The 13 phases
1. **Audit.** Clean repo; no open PRs.
2. **Accuracy.** No claims changed.
3. **Intent.** Age pages → eye page for eye-area questions.
4. **GEO.** The "why" answers rank in the top 5; keep them first.
5. **Architecture.** Added 4 contextual links (over-40 ×2, over-50, over-60) to /eye-wrinkle-creams with "eye cream for wrinkles" anchors.
6–8. No change.
9. **Technical.** Added a `404.html` (noindex, helpful links) and `not_found_handling = "404-page"`.
10. **Authority.** Owner: named dermatologist or esthetician reviewer.
11. **Conversion.** No affiliate links are active; the owner decides on monetisation.
12. **QA.** Links and 404 verified live.
13. **Measurement.** Over-50 eye query into the top 5.

## Part 5: Preventing analysis paralysis
Link the pages you have before writing more.

## Part A: Opportunity summary
Small but high-intent eye queries; the age pages now support the eye page.

## Part B: Priority opportunities
| Priority | Opportunity | Status |
|---|---|---|
| P0 | Age pages → eye page links | Done |
| P0 | Real 404 page | Done |
| P1 | Sensitive-skin eye section on the sensitive-skin page | Next run |
| P1 | Reviewer credit; affiliate decision | Owner |

## Part C: Customised Claude Code master prompt
> Repo `rckgregory66-design/wrinkle-creams.com` (static HTML; Workers assets; `.assetsignore` hides repo files). Pull main; check open PRs. Rules: no efficacy claims beyond the cited evidence; disclose any affiliate links. Steps: re-pull US rankings in 6–8 weeks; add the sensitive-skin eye section; ship via PR; verify live; IndexNow.

## Part D: Execution sequence
1. This run: links and 404 (shipped). 2. Next: sensitive-skin eye section. 3. Owner: reviewer.
