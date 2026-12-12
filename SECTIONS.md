# SajaaS Designer Boutique in Al Qusais, Dubai

## Art direction

Follow the border of a saree from the first fold to the finished sleeve. A gold rosette with eight embroidered petals sits beside the header name. In the lower part of the full-bleed cover, two small sprays of gold thread hold the words Designer Boutique below the much larger SajaaS. The story link rests on the right, at the end of a thin gold thread on phones. A narrow double hem finishes the cover. Inner titles rest directly above the hem.

The menu draws in from the right with a woven edge and an indented group of four services. On phones the four service portraits on Home unwind sideways at a touch. The service index pairs four lengths of cloth like a swatch book, with straight edges and staggered ends. A square button detail interrupts the longer proportions of the story. A single gold seam follows one edge of each process portrait. Roman numerals sit in the margin of the captions, changing sides with the pictures on wide screens. Detail strips move only at the reader’s request. The fabric guide switches between the fall of the cloth, the trim and the stitch. The closing invitation sits on a light ground above a full-width Halant signature fading into rose ivory.

Halant Light shapes the large name and the fading wordmark. Halant Regular sets the smaller headings and numerals. Palanquin Regular sets captions, navigation and the reading text. All three faces use self-hosted Latin WOFF2 subsets with [licences](fonts/licenses/).

Ivory silk #FBF7F1, saffron sand #F3E6D3 and rose ivory #F4E8E6 are the three section grounds. Burgundy ink #2E1A1E carries the main text, burgundy #7D2E3B the captions and soft umber #5C4A45 the explanatory copy. Zari gold #C29B5C, pale zari #E9D2A6 and faded rose #D6A9A4 pick out fine details. Ivory on deep burgundy #4A1F28 measures 12.96:1. The lowest contrast pair is soft umber on saffron sand, 6.77:1.

The header and title fades leave the middle of each photograph untouched. The [palette check](qa/contrast.py), [rendered contrast check](qa/hero-contrast.mjs) and [brightness check](qa/hero-brightness.mjs) measure the colours and the rendered covers.

## Business information

- SajaaS Designer Boutique is in Al Qusais Industrial Area 5, Dubai. The four services are designer wear, custom outfits, saree blouses and embroidery.
- Calls and WhatsApp use 052 736 7418. Each service message names the service. The owner still needs to confirm the WhatsApp number.
- The closing invitation shows 4.7 on Google alongside the reviews link. Recheck the live listing before sharing the site.
- The [sharing image](images/whatsapp-preview.jpg) pairs the boutique name with a wide photograph of the clothing rail. Each page supplies the absolute image URL for link previews.

## Visual review

The four service covers show a kurta being worn, shoulder measurements, a blouse being pinned and a hand embroidering a motif. The other eight covers show dress forms, rooms or materials. The hero checks run at seven widths from 360px to 1920px.

## Hero and body image map

The [images directory](images/) contains 161 responsive WebP files for 32 approved images. The photos provide style inspiration and do not document the boutique’s previous work.

The step descriptions and alt text follow the visible actions, including measuring the wrist, pinning the cuff, marking the paper pattern, stitching trim and placing the floral outline.

The 4:5 portraits range up to 864 × 1080. The [stylesheet](site.css) positions the subjects in the displayed frames. Both Home crops and the square details retain their original proportions.

The table follows the order of the images in the HTML, including tabs, scrollable galleries and the closing invitation. Contact opens on the evening dress form and closes on the armchair view.

| Page | Hero | Body images in order | Closing |
|---|---|---|---|
| [Home](index.html) | hero-mobile / hero-wide | detail-2, svc-designer, svc-custom, svc-blouse, svc-embroidery, step-custom-fit, guide-fabrics, gallery-1, gallery-3 | closing |
| [The boutique](boutique.html) | rail-collection | svc-designer, svc-custom, svc-blouse, svc-embroidery, step-custom-consult | closing |
| [Designer wear](services/designer-wear.html) | svc-designer | rail-collection, step-design-browse, step-design-try, gallery-1, gallery-2 | closing |
| [Custom outfits](services/custom-outfits.html) | svc-custom | step-custom-consult, step-custom-measure, step-custom-cut, step-custom-fit, fabric-bolts | closing |
| [Saree blouses](services/saree-blouses.html) | svc-blouse | step-blouse-pattern, step-blouse-stitch, step-blouse-finish, detail-2 | closing |
| [Embroidery & embellishment](services/embroidery.html) | svc-embroidery | step-emb-motif, step-emb-hand, step-emb-detail, trims-tray, detail-1 | closing |
| [From fabric to fitting](fabric-to-fitting.html) | fabric-bolts | step-message, step-welcome, step-custom-consult, step-custom-measure, step-custom-cut, step-emb-hand, step-custom-fit, step-mirror | closing |
| [Choosing fabric & embellishment](choosing-fabric.html) | guide-fabrics | fabric-bolts, trims-tray, detail-1 | closing |
| [Style inspiration](style-inspiration.html) | gallery-2 | gallery-1, gallery-3, step-blouse-finish, step-emb-detail, svc-designer | closing |
| [About](about.html) | about-boutique | step-custom-consult, detail-1 | closing |
| [FAQ & ordering](faq.html) | trims-tray | Text only | closing |
| [Contact](contact.html) | closing | step-message | about-boutique |

## Section sources

The footer uses the supplied component code adapted to native HTML, the boutique’s fonts and its palette. The other sections use fresh code based on the linked designs. The divider uses a static repeating pattern.

### Home (index.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| Home hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| A blouse you reach for again | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Split Text (@sona-ui)](https://21st.dev/@sona-ui/components/sona-split-text) | design followed, coded fresh |
| The boutique | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Product Category Showcase (@shadcnspace)](https://21st.dev/@shadcnspace/components/product-category-04) | design followed, coded fresh |
| At the fitting mirror | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Basic Stepper (@sean0205)](https://21st.dev/@sean0205/components/c-stepper-1) | design followed, coded fresh |
| Will the border pull? | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Tabs (@coss.com)](https://21st.dev/@coss.com/components/tabs) | design followed, coded fresh |
| Style inspiration | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Portfolio Showcase Grid (@uiable)](https://21st.dev/@uiable/components/block-portfolio-9) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### The boutique (boutique.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| The boutique hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| What would you like to wear? | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Product Category Showcase (@shadcnspace)](https://21st.dev/@shadcnspace/components/product-category-04) | design followed, coded fresh |
| A piece or a pattern? | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Basic Stepper (@sean0205)](https://21st.dev/@sean0205/components/c-stepper-1) | design followed, coded fresh |
| Bring a scrap of colour | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Tabs (@coss.com)](https://21st.dev/@coss.com/components/tabs) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### Designer wear (services/designer-wear.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| Designer wear hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| When a kurta catches your eye | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Split Text (@sona-ui)](https://21st.dev/@sona-ui/components/sona-split-text) | design followed, coded fresh |
| What’s included | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Welcome Checklist Card (@olewandowski1)](https://21st.dev/@olewandowski1/components/onboarding-1) | design followed, coded fresh |
| Choosing a ready piece | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Basic Stepper (@sean0205)](https://21st.dev/@sean0205/components/c-stepper-1) | design followed, coded fresh |
| Two ways to wear gold | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Scroll Horizontal Gallery (@motiondotdev)](https://21st.dev/@motiondotdev/components/motion-scroll-horizontal) | design followed, coded fresh |
| Who it’s for | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Tabs (@coss.com)](https://21st.dev/@coss.com/components/tabs) | design followed, coded fresh |
| Questions about designer wear | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Collapsible (@anubra266)](https://21st.dev/@anubra266/components/collapsible-1) | design followed, coded fresh |
| Service enquiry | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### Custom outfits (services/custom-outfits.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| Custom outfits hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| Where the cuff meets your bangles | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Split Text (@sona-ui)](https://21st.dev/@sona-ui/components/sona-split-text) | design followed, coded fresh |
| What’s included | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Welcome Checklist Card (@olewandowski1)](https://21st.dev/@olewandowski1/components/onboarding-1) | design followed, coded fresh |
| At the cutting table | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Basic Stepper (@sean0205)](https://21st.dev/@sean0205/components/c-stepper-1) | design followed, coded fresh |
| What a fold tells you | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Scroll Horizontal Gallery (@motiondotdev)](https://21st.dev/@motiondotdev/components/motion-scroll-horizontal) | design followed, coded fresh |
| Who it’s for | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Tabs (@coss.com)](https://21st.dev/@coss.com/components/tabs) | design followed, coded fresh |
| Questions about custom outfits | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Collapsible (@anubra266)](https://21st.dev/@anubra266/components/collapsible-1) | design followed, coded fresh |
| Service enquiry | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### Saree blouses (services/saree-blouses.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| Saree blouses hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| Begin with the pallu | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Split Text (@sona-ui)](https://21st.dev/@sona-ui/components/sona-split-text) | design followed, coded fresh |
| What’s included | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Welcome Checklist Card (@olewandowski1)](https://21st.dev/@olewandowski1/components/onboarding-1) | design followed, coded fresh |
| A blouse takes shape | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Basic Stepper (@sean0205)](https://21st.dev/@sean0205/components/c-stepper-1) | design followed, coded fresh |
| Behind the blouse | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Scroll Horizontal Gallery (@motiondotdev)](https://21st.dev/@motiondotdev/components/motion-scroll-horizontal) | design followed, coded fresh |
| Who it’s for | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Tabs (@coss.com)](https://21st.dev/@coss.com/components/tabs) | design followed, coded fresh |
| Questions about saree blouses | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Collapsible (@anubra266)](https://21st.dev/@anubra266/components/collapsible-1) | design followed, coded fresh |
| Service enquiry | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### Embroidery & embellishment (services/embroidery.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| Embroidery & embellishment hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| A border the width of a finger | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Split Text (@sona-ui)](https://21st.dev/@sona-ui/components/sona-split-text) | design followed, coded fresh |
| What’s included | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Welcome Checklist Card (@olewandowski1)](https://21st.dev/@olewandowski1/components/onboarding-1) | design followed, coded fresh |
| From outline to border | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Basic Stepper (@sean0205)](https://21st.dev/@sean0205/components/c-stepper-1) | design followed, coded fresh |
| What catches the light | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Scroll Horizontal Gallery (@motiondotdev)](https://21st.dev/@motiondotdev/components/motion-scroll-horizontal) | design followed, coded fresh |
| Who it’s for | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Tabs (@coss.com)](https://21st.dev/@coss.com/components/tabs) | design followed, coded fresh |
| Questions about embroidery & embellishment | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Collapsible (@anubra266)](https://21st.dev/@anubra266/components/collapsible-1) | design followed, coded fresh |
| Service enquiry | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### From fabric to fitting (fabric-to-fitting.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| From fabric to fitting hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| Making a custom outfit | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Basic Stepper (@sean0205)](https://21st.dev/@sean0205/components/c-stepper-1) | design followed, coded fresh |
| Before you bring your fabric | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Collapsible (@anubra266)](https://21st.dev/@anubra266/components/collapsible-1) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### Choosing fabric & embellishment (choosing-fabric.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| Choosing fabric & embellishment hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| Compare the details | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Tabs (@coss.com)](https://21st.dev/@coss.com/components/tabs) | design followed, coded fresh |
| Try the two together | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Tabs (@coss.com)](https://21st.dev/@coss.com/components/tabs) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### Style inspiration (style-inspiration.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| Style inspiration hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| A dupatta in motion | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Portfolio Showcase Grid (@uiable)](https://21st.dev/@uiable/components/block-portfolio-9) | design followed, coded fresh |
| Where the gold sits | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Portfolio Showcase Grid (@uiable)](https://21st.dev/@uiable/components/block-portfolio-9) | design followed, coded fresh |
| Which detail would you keep? | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Portfolio Showcase Grid (@uiable)](https://21st.dev/@uiable/components/block-portfolio-9) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### About (about.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| About hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| Silk against your wrist | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Split Text (@sona-ui)](https://21st.dev/@sona-ui/components/sona-split-text) | design followed, coded fresh |
| At a table in Al Qusais | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Split Text (@sona-ui)](https://21st.dev/@sona-ui/components/sona-split-text) | design followed, coded fresh |
| The saree comes first | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Split Text (@sona-ui)](https://21st.dev/@sona-ui/components/sona-split-text) | design followed, coded fresh |
| A curve to remember | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Split Text (@sona-ui)](https://21st.dev/@sona-ui/components/sona-split-text) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### FAQ & ordering (faq.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| FAQ & ordering hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| How to order | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Collapsible (@anubra266)](https://21st.dev/@anubra266/components/collapsible-1) | design followed, coded fresh |
| Before you visit | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Collapsible (@anubra266)](https://21st.dev/@anubra266/components/collapsible-1) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### Contact (contact.html)

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| Contact hero | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Portfolio Hero (@clevision)](https://21st.dev/@clevision/components/elias-author-hero) | design followed, coded fresh |
| Embroidered rosette and double hem | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Text Marquee (@tom_ui)](https://21st.dev/@tom_ui/components/text-marquee) | design followed, coded fresh |
| Find the boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Have a date in mind? | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

### Page not found (404.html)

The error page uses the story section’s centred text and the standard navigation, contact section and footer. Its only photograph is the closing image.

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Content drawer (@ai2)](https://21st.dev/@ai2/components/ai2-drawer-content) | design followed, coded fresh |
| Page not found and return links | [Magic Textiles](https://www.awwwards.com/sites/magic-textiles) | [Split Text (@sona-ui)](https://21st.dev/@sona-ui/components/sona-split-text) | design followed, coded fresh |
| Visit SajaaS Designer Boutique | [AGNESTOTH](https://www.awwwards.com/sites/agnestoth) | [Banner (@serafimcloud)](https://21st.dev/@serafimcloud/components/banner) | design followed, coded fresh |
| Floating WhatsApp | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [AI Chat Button (@victordiazjauregui)](https://21st.dev/@victordiazjauregui/components/aichat-button) | design followed, coded fresh |
| Big Wordmark footer | [NeoCultural Couture](https://www.awwwards.com/sites/neocultural-couture) | [Footer with Big Wordmark (@vilqor, id 46554)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, adapted for SajaaS Designer Boutique |

## Image inventory

A trim position of 0 preserves the top edge and 1 preserves the bottom edge. A dash indicates that the input already has the requested proportions.

| Slot | Ratio | Source dimensions | Largest WebP | Trim position | Alt text |
|---|---|---|---|---:|---|
| hero-mobile | 9:16 | 720 × 1280 | 720 × 1280 | — | An ivory and burgundy gown on a dress form by an arched mirror and a bench of folded sarees. |
| hero-wide | 16:9 | 1280 × 720 | 1280 × 720 | — | Silk outfits on a curved rail behind two dress forms and a wide cutting table. |
| svc-designer | 4:5 | 864 × 1152 | 864 × 1080 | 0.18 | A woman in a burgundy silk kurta with a gold neckline and a draped dupatta beside a clothing rail. |
| svc-custom | 4:5 | 864 × 1152 | 864 × 1080 | 0.14 | A tailor measures across the shoulders of a woman in a long ivory dress. |
| svc-blouse | 4:5 | 864 × 1152 | 864 × 1080 | 0.75 | Hands pin a gold-edged burgundy blouse on a dress form beside a folded saree. |
| svc-embroidery | 4:5 | 864 × 1152 | 864 × 1080 | 1 | Hands embroider burgundy silk in a wooden hoop with fine gold thread. |
| step-design-browse | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | A woman in a cotton kurta runs her hand along silk outfits on a rail. |
| step-design-try | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | A woman holds an embroidered ivory gown against herself at a mirror while another holds up the dupatta. |
| step-custom-consult | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | Two women compare fabric swatches with a pencil sketch at a cutting table. |
| step-custom-measure | 4:5 | 864 × 1152 | 864 × 1080 | 0 | A tailor wraps a soft tape around a wrist at the end of an embroidered sleeve. |
| step-custom-cut | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | A hand steadies burgundy silk as shears follow a chalk line. |
| step-custom-fit | 4:5 | 864 × 1152 | 864 × 1080 | 0.12 | A tailor adjusts the cuff of an ivory gown at a fitting. |
| step-blouse-pattern | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | A hand holds chalk against a blouse pattern laid over rose and ivory silk. |
| step-blouse-stitch | 4:5 | 864 × 1152 | 864 × 1080 | 0.18 | A pair of hands guides burgundy silk with a gold border through a sewing machine. |
| step-blouse-finish | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | A matching saree draped over a gold-edged burgundy blouse on a dress form. |
| step-emb-motif | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | A fine floral outline on silk in a wooden hoop, with spools of gold thread. |
| step-emb-hand | 4:5 | 864 × 1152 | 864 × 1080 | 0.2 | Fingers sew tiny beads and gold sequins along the edge of rose silk. |
| step-emb-detail | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | Pearls, sequins and zari thread form a narrow border on burgundy silk. |
| fabric-bolts | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | Folded silk, chiffon and cotton in pale and deep shades on wooden shelves. |
| trims-tray | 4:5 | 864 × 1152 | 864 × 1080 | 0.95 | Gold thread, a rolled tape and scissors on a lace-edged tray with tassels. |
| rail-collection | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | A curved brass rail holds embroidered gowns, anarkalis and kurta sets. |
| step-message | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | Hands holding a phone next to a folded silk dupatta and a cup of chai. |
| step-welcome | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | Two women greet each other at the entrance to a boutique. |
| step-mirror | 4:5 | 864 × 1152 | 864 × 1080 | 0.22 | A woman looks in a mirror as another adjusts a dupatta over an ivory kurta. |
| guide-fabrics | 4:5 | 864 × 1152 | 864 × 1080 | 1 | Folded swatches in burgundy, rose, ivory and sage, each with a fine gold border. |
| about-boutique | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | An ivory armchair, folded sarees and a brass bowl of jasmine beside a tall mirror. |
| detail-1 | 1:1 | 1024 × 1024 | 1024 × 1024 | — | Tiny pearls sewn along a fine gold zari border on burgundy silk. |
| detail-2 | 1:1 | 1024 × 1024 | 1024 × 1024 | — | Covered buttons and fine fabric loops down the back of an ivory silk blouse. |
| gallery-1 | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | A rose and gold kurta seen from behind as the dupatta moves with each step. |
| gallery-2 | 4:5 | 864 × 1152 | 864 × 1080 | 0.08 | A long green silk gown with a gold embroidered yoke on a dress form. |
| gallery-3 | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | An embroidered ivory kurta sleeve beneath a burgundy dupatta. |
| closing | 4:5 | 864 × 1152 | 864 × 1080 | 0.5 | An evening view of a dress form in a gown beside a lamp-lit mirror and folded sarees. |
