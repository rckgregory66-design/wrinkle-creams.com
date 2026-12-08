# Growth Prompt v3.0: wrinkle-creams.com (8 Dec 2026)

## Part A: Audit summary
- 7 ranked US keywords (DataForSEO), all on /eye-wrinkle-creams. It ranks #4–#5 for "why do I have a wrinkle under my eye" questions, but only #36–#41 for product terms.
- Head demand for that page: "eye cream for wrinkles" 12,100, "eye wrinkle cream" 12,100, "best eye cream for wrinkles" 9,900 (all high competition). The title led with "Eye Wrinkle Creams — …" and never said "eye cream for wrinkles".
- **Broken contact form:** contact.html still posts to a Formspree placeholder (`YOUR_FORM_ID`), so enquiries go nowhere. This is also noted in the spreadsheet.

## Part B: Strategy
- The site wins on question-style queries (why, what causes). Lead commercial pages with a short answer to the "why" question, then the product guidance. Target the head terms through title alignment and internal links from the age-specific pages (over 40/50/60).

## Part C: Roadmap
1. Eye page title and og:title changed to "Best Eye Cream for Wrinkles: Under-Eye Lines & Crow's Feet" (done).
2. **Owner:** set a real form endpoint for contact.html (Formspree ID or Web3Forms key). Not done automatically because it needs your account.
3. Link the over-40, over-50 and over-60 pages to the eye page with "eye cream for wrinkles" anchors.

## Part D: GEO / AI search
- llms.txt and AI-crawler rules are already in place. Keep the "why lines under eyes" answer as a quotable first paragraph.

## Implemented in this run
- `eye-wrinkle-creams.html`: `<title>` and og:title.
