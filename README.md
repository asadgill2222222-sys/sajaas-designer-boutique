# SajaaS Designer Boutique

This static site introduces SajaaS Designer Boutique in Al Qusais Industrial Area 5, Dubai. Visitors can explore designer wear, plan a custom outfit, compare fabrics and contact the boutique.

## Pages

| Page | File |
| --- | --- |
| Home | [index.html](index.html) |
| The boutique (services) | [boutique.html](boutique.html) |
| Designer wear | [services/designer-wear.html](services/designer-wear.html) |
| Custom outfits | [services/custom-outfits.html](services/custom-outfits.html) |
| Saree blouses | [services/saree-blouses.html](services/saree-blouses.html) |
| Embroidery & embellishment | [services/embroidery.html](services/embroidery.html) |
| From fabric to fitting | [fabric-to-fitting.html](fabric-to-fitting.html) |
| Choosing fabric & embellishment | [choosing-fabric.html](choosing-fabric.html) |
| Style inspiration | [style-inspiration.html](style-inspiration.html) |
| About | [about.html](about.html) |
| FAQ & ordering | [faq.html](faq.html) |
| Contact | [contact.html](contact.html) |

## Before sharing

- The owner still needs to confirm **052 736 7418** for WhatsApp.
- Recheck **4.7** on the live Google listing. The rating appears only in the closing section, without a review count.
- The photos illustrate **Style inspiration**. They do not show the client’s work.
- Run mobile Lighthouse again on the deployed pages.

## Deploy on Vercel

Use the repository root as the project directory and select **Other** for the framework. Leave the install and build commands blank. The output directory is `.`. Vercel can serve the files directly with [vercel.json](vercel.json). The deployment excludes documentation, scripts, QA tools and reports.

The configured origin is `https://sajaas-designer-boutique.vercel.app`. Home uses `/` as its canonical path. All other pages keep the `.html` extension. [404.html](404.html) uses root-relative paths so its navigation and assets work at any depth. It carries `noindex` and stays out of [sitemap.xml](sitemap.xml).

### Change the domain

From the project root, supply the new HTTP or HTTPS origin without credentials, a path, a query or a fragment.

```sh
node scripts/set-site-url.mjs https://real-domain
```

The script reads the current origin from the canonical link in `index.html`. It updates the root and service HTML files, including `404.html`, along with `robots.txt`, `sitemap.xml` and this README. It leaves relative links intact and skips unchanged files. Redeploy to publish the new domain.

## Mobile loading

- Each photo uses responsive WebP files with `srcset`, `sizes`, explicit `width` and `height`, and descriptive alt text.
- Each photo hero and its matching responsive preload use `fetchpriority="high"`. Home selects a separate crop for wide screens. Images below the hero use `loading="lazy"` and `decoding="async"`.
- The local WOFF2 fonts use `font-display: swap`. Every page preloads Halant Regular and Palanquin Regular before the single stylesheet. Only Home also preloads Halant Light for the large title.
- The browser loads `site.js` with `defer`.

## Local checks

Use Node.js, Chrome, Hallmark and the dependencies in `qa/node_modules`. The brightness check also needs Python 3, Pillow and NumPy.

```sh
node qa/sloplint.mjs
node qa/check.mjs
node qa/hero-contrast.mjs
node qa/hero-brightness.mjs
python3 qa/contrast.py
node qa/lh.mjs
```

The browser checks start and close a local server. The layout check covers 360, 390 and 430 px, including the missing page. Lighthouse saves a report for each of the 12 content pages in `lighthouse/` and a table in `lighthouse-summary.md`.
