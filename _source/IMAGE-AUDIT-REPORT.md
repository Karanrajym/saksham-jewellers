# Saksham Jewellers: image audit

Date: 26 December 2026. Audit only: no website file or image was changed.

## Summary
- The site is one page: `index.html`, `styles.css`, `script.js`. There are no PHP files.
- 25 different pictures are in use: 23 in the page (25 placements), 1 CSS background and 1 social sharing image.
- **Only one is computer-made:** the red cloth behind hero slides 1 and 2. It contains no jewellery.
- All gold pictures come from the shop's own photographs. All four silver pictures are the approved ones.
- The main quality limit is resolution, not style. Most gold pictures are crops of 1200 x 1600 tray photos.

| Recommended action | Pictures |
|---|---|
| Recreate | 1 (cloth background) |
| Improve background/presentation | 6 (nos. 2, 3, 7, 8, 11, 25) |
| Retain original | 18 (9 of them would gain from a larger reshoot) |
| Remove duplicate | 1 unused picture, not shown on the site |
| Needs owner verification | 2, already counted above (coin necklaces) |

## Inventory
Paths are inside `assets/images/`. "Small" is the smaller version offered through `srcset`.

| No. | Page/Section | Current Image | File Path | Dimensions | Recommended Action |
|---|---|---|---|---|---|
| 1 | Hero, slides 1 and 2 (CSS background) | Red velvet cloth, computer-made | `backgrounds/velvet.webp` | 1800x1013 | **Recreate** |
| 2 | Hero, slide 1 | Coin necklace, cut-out | `hero/coin-necklace.webp` | 560x1540, small 336x924 | **Improve background** (through no. 1). **Needs owner verification** |
| 3 | Hero, slide 2 | Nine pairs of earrings, cut-out | `hero/nine-earrings.webp` | 1025x1060, small 615x636 | **Improve background** (through no. 1) |
| 4 | Hero, slide 3; Silver gallery | Lakshmi idol, approved | `silver/silver-lakshmi.webp` | 1200x1600, small 600x800 | Retain original |
| 5 | Weight and carat | Signed tray of earrings | `legacy/signed-tray.webp` | 1050x1000, small 680x648 | Retain original |
| 6 | Wholesale | Rings, tray rows 1 and 2 | `collections/rings.webp` | 1090x570, small 654x342 | Retain; reshoot larger |
| 7 | Collections: Necklaces | Long coin necklace, cut-out | `collections/coin-necklace-long.webp` | 606x1570, small 364x943 | **Improve background**. **Needs owner verification** |
| 8 | Collections: Gold | Twelve pairs of flower tops, cut-out | `collections/flower-tops-rows.webp` | 1120x800, small 672x480 | **Improve background** (shared with no. 7) |
| 9 | Collections: Silver; Silver gallery | Devi face, approved | `silver/silver-deity-wall-art.webp` | 1200x1600, small 600x800 | Retain original |
| 10 | Collections: Earrings | Hoops, cut-out | `collections/hoops.webp` | 1010x330, small 760x248 | Retain; reshoot larger |
| 11 | Signature: Shrimant Haar | Two-strand haar, cut-out | `jewellery/shrimant-haar.webp` | 1040x1440, small 624x864 | **Improve background** |
| 12 | Signature: earrings slider | Traditional Earrings | `jewellery/traditional-earrings.webp` | 1030x290, small 700x197 | Retain; reshoot larger |
| 13 | Signature: earrings slider | Flower Tops | `jewellery/flower-tops.webp` | 1170x200, small 760x130 | Retain; reshoot larger |
| 14 | Signature: earrings slider | Pipe Rings | `jewellery/pipe-rings.webp` | 1035x320, small 760x235 | Retain; reshoot larger |
| 15 | Signature: earrings slider | Rajkot Ladies Earrings | `jewellery/rajkot-ladies-earrings.webp` | 1040x210, small 760x153 | Retain; reshoot larger |
| 16 | Signature: Long Ghantan | Full-width chain | `jewellery/long-ghantan.webp` | 2000x937, small 1100x515 | Retain original |
| 17 | Signature: Neck Chains | Four chains, cut-out | `jewellery/neck-chains.webp` | 1060x1235, small 636x741 | Retain original |
| 18 | Signature: Box Finger Rings | Rings, tray rows 3 and 4 | `jewellery/box-finger-rings.webp` | 1090x570, small 654x342 | Retain original |
| 19 | Silver gallery | Gajalakshmi diya, approved | `silver/silver-diya.webp` | 1200x1600, small 600x800 | Retain original |
| 20 | Silver gallery | Sai Baba idol, approved | `silver/silver-sai-baba.webp` | 1200x1600, small 600x800 | Retain original |
| 21 | About Us | Couple at the counter | `store/couple-at-counter.webp` | 1060x740, small 636x444 | Retain original |
| 22 | Customise | Pendant close-up | `details/detail-pendant.webp` | 391x391, no small | Retain; reshoot larger |
| 23 | Customise | Clasp close-up | `details/detail-clasp.webp` | 391x391, no small | Retain; reshoot larger |
| 24 | Customise | Beads close-up | `details/detail-beads.webp` | 391x391, no small | Retain; reshoot larger |
| 25 | WhatsApp/Facebook link preview (not on the page) | Coin necklace card | `store/share.jpg` | 1200x630 | Improve presentation: old headline, same cloth as no. 1 |
| 26 | Not shown anywhere | Two neck chains, also in no. 17 | `collections/chains.webp` | 500x1005, small 300x603 | **Remove duplicate**: move to `_source/unused-images/` |

### Not photographs
- The star beside the logo is a text character. The tab icon, arrows and pause sign are small SVG drawings. Retain.
- The dark red panels behind Collections, Shrimant Haar, the earrings slider and Neck Chains are CSS colour gradients.
- The map is Google's live embed.

## Images by website section
- **Hero:** 1, 2, 3, 4
- **Weight and carat:** 5
- **Wholesale:** 6
- **Explore Collections:** 7, 8, 9, 10
- **Signature Jewellery:** 11 to 18
- **Silver:** 9, 4, 19, 20
- **About Us:** 21
- **Customise:** 22, 23, 24
- **Header, facts strip, Discuss your requirements, Visit, footer:** no photographs
- **Link preview:** 25

## Repeated images
**Same file, two places**
- Lakshmi idol: hero slide 3 and the Silver gallery.
- Devi face: Collections and the Silver gallery.
- Cloth: hero slides 1 and 2.

The silver repeats lead visitors to the gallery and use approved photos, so I suggest keeping them.

**Different files, same jewellery**
- The three crescent earring pairs appear in hero slide 2, the signed tray and Traditional Earrings. This is the most noticeable repeat, and only new photographs would fix it.
- The hero coin necklace appears again as the pendant close-up and on the sharing card.
- The clasp and beads close-ups come from the Shrimant Haar and Long Ghantan photos.

The two ring pictures (6 and 18) show different rings from one tray. They are not duplicates.

## Loading and responsive versions
- All page photos use `srcset`, except the three 391px close-ups. No `<picture>` element is used.
- There are no mobile-only pictures. Phones get smaller files, and some are cropped by CSS.
- Hero slides 2 and 3 are loaded by `script.js` shortly after the page opens. Everything below the hero loads on scroll.
- The cloth background has a single version for all screens.
- Small mismatch: `nine-earrings-small.webp` is 615px wide but labelled 600w. This has no visible effect.

## Sharpness
Measured at 360, 390, 430, 768, 1024, 1440 and 1920px, comparing display size with real file size.

| Picture | Largest enlargement |
|---|---|
| Wholesale rings | 1.11x at 1440px, 1.24x at 1920px |
| Couple at counter | 1.24x at 1920px |
| Traditional, Flower Tops, Rajkot sliders | 1.09x at 430px |
| Hero coin necklace | 1.04x at 1920px |
| Collections hoops | 1.03x at 390px |
| All others | Not enlarged |

- **Phones matter most.** Their screens pack two or three dots into each pixel. The earring slider pictures have only about one, so they will look soft on a real phone.
- The three close-ups were already enlarged about 1.7x when made, and Long Ghantan at least 1.25x. Exporting them again cannot add detail.
- **Correction:** my Phase 2 report said the rings were stretched 1.27x at 1024px and some earrings 1.2x on tablets. Both were measuring errors. Neither is enlarged at those widths.

## Needs owner verification
1. **Both coin necklaces (2 and 7):** the project holds no product name, weight or carat for them, though one leads the home page. Please confirm the name and that they are current designs.
2. **No. 5, the signed tray:** the tray leather and name plate were colour-toned earlier; the earrings were not redrawn. Please confirm you are happy with it as a genuine photograph.

## Other finding
`assets/images.zip` (4.1 MB, created today at 18:39) is a copy of the images folder. I did not create it or change it. Anyone with the address can download it, so please move it out of the website folder or leave it out of the upload.
