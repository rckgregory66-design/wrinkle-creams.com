# Implementation changelog

Site: wrinkle-creams.com  
Date: 2026-12-08  
Method: crawl of the 26 static HTML files plus a wrangler dev smoke test.

- Titles shortened to 60 or fewer (brand suffix dropped; og/twitter titles kept in sync).
- Descriptions shortened to 160 or fewer (og/twitter descriptions kept in sync).
- All internal links rewritten to the clean canonical paths (nav active state now matches too).
- Lead paragraph on 19 content pages marked data-answer-block; 18 extended with one sentence already on the same page (two lightly rephrased).
- seo-audit/ and .wrangler added to .assetsignore so reports are not served.
- BingSiteAuth.xml added at the site root.
