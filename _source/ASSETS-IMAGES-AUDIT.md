# Saksham Jewellers: assets/images audit

Date: 28 December 2026. Audit only: no image, HTML, CSS or JavaScript was changed. This report is the only file added.

## Summary
| | Pictures | Files |
|---|---|---|
| Inspected | 35 | 57 (22 are `-small` copies) |
| Good as they are, keep unchanged | 13 | 24 |
| In use, need improvement | 14 | 20 |
| Unused | 8 | 9 (12.2 of 16.5 MB) |

- **The six large PNG files are computer-generated.** Their embedded Content Credentials name OpenAI's image tool. Five show jewellery, silver or a model that are not from the shop.
- **The main weakness is resolution on phones**, not style. Only new close-up photographs of the same pieces can fix it.
- **Two cut-outs have visible flaws:** the nine earrings and the long coin necklace.
- No image is stretched, no image is broken, and no two files are identical.

## How this was checked
- Every file was opened and viewed; weak ones were also viewed at 100%.
- Dimensions, format and transparency were read from the files, not their names.
- The live page was measured at 1440 and 1920px desktop, and at 390px on a phone screen with 3 dots per pixel.
- Two background ideas were tried in temporary mock-ups outside the project.

## 1. Every image file
"Used" means referenced by `index.html`, `styles.css` or `script.js`. Sizes use 1 KB = 1,024 bytes.

| No. | File | Dimensions | Format | Size | Ratio | Background | Used |
|---|---|---|---|---|---|---|---|
| 1 | `backgrounds/hero-silk-mobile-small.webp` | 800x800 | WebP | 19.5 KB | 1:1 | Solid | Yes |
| 2 | `backgrounds/hero-silk-mobile.webp` | 1254x1254 | WebP | 66.0 KB | 1:1 | Solid | Yes |
| 3 | `backgrounds/hero-silk-plain.webp` | 1672x941 | WebP | 103.0 KB | 16:9 | Solid | Yes |
| 4 | `backgrounds/hero-silk.webp` | 1672x941 | WebP | 126.2 KB | 16:9 | Solid | Yes |
| 5 | `backgrounds/velvet.webp` | 1800x1013 | WebP | 13.1 KB | 16:9 | Solid | **Unused** |
| 6 | `Burgundy Silk and Jasmine Elegance.png` | 1672x941 | PNG | 1.75 MB | 16:9 | Solid | **Unused** |
| 7 | `collections/chains-small.webp` | 300x603 | WebP | 59.9 KB | 0.50:1 | Transparent | **Unused** |
| 8 | `collections/chains.webp` | 500x1005 | WebP | 117.5 KB | 0.50:1 | Transparent | **Unused** |
| 9 | `collections/coin-necklace-long-small.webp` | 364x943 | WebP | 76.9 KB | 0.39:1 | Transparent | Yes |
| 10 | `collections/coin-necklace-long.webp` | 606x1570 | WebP | 144.4 KB | 0.39:1 | Transparent | Yes |
| 11 | `collections/flower-tops-rows-small.webp` | 672x480 | WebP | 70.4 KB | 7:5 | Transparent | Yes |
| 12 | `collections/flower-tops-rows.webp` | 1120x800 | WebP | 141.4 KB | 7:5 | Transparent | Yes |
| 13 | `collections/hoops-small.webp` | 760x248 | WebP | 74.8 KB | 3.06:1 | Transparent | Yes |
| 14 | `collections/hoops.webp` | 1010x330 | WebP | 103.5 KB | 3.06:1 | Transparent | Yes |
| 15 | `collections/rings-small.webp` | 654x342 | WebP | 14.4 KB | 1.91:1 | Solid | Yes |
| 16 | `collections/rings.webp` | 1090x570 | WebP | 34.6 KB | 1.91:1 | Solid | Yes |
| 17 | `details/detail-beads.webp` | 391x391 | WebP | 8.8 KB | 1:1 | Solid | Yes |
| 18 | `details/detail-clasp.webp` | 391x391 | WebP | 9.1 KB | 1:1 | Solid | Yes |
| 19 | `details/detail-pendant.webp` | 391x391 | WebP | 15.3 KB | 1:1 | Solid | Yes |
| 20 | `hero/coin-necklace-small.webp` | 336x924 | WebP | 74.4 KB | 0.36:1 | Transparent | Yes |
| 21 | `hero/coin-necklace.webp` | 560x1540 | WebP | 141.5 KB | 0.36:1 | Transparent | Yes |
| 22 | `hero/nine-earrings-small.webp` | 615x636 | WebP | 88.7 KB | 0.97:1 | Transparent | Yes |
| 23 | `hero/nine-earrings.webp` | 1025x1060 | WebP | 185.5 KB | 0.97:1 | Transparent | Yes |
| 24 | `jewellery/box-finger-rings-small.webp` | 654x342 | WebP | 15.6 KB | 1.91:1 | Solid | Yes |
| 25 | `jewellery/box-finger-rings.webp` | 1090x570 | WebP | 39.8 KB | 1.91:1 | Solid | Yes |
| 26 | `jewellery/flower-tops-small.webp` | 760x130 | WebP | 31.9 KB | 5.85:1 | Transparent | Yes |
| 27 | `jewellery/flower-tops.webp` | 1170x200 | WebP | 57.0 KB | 5.85:1 | Transparent | Yes |
| 28 | `jewellery/long-ghantan-small.webp` | 1100x515 | WebP | 32.2 KB | 2.14:1 | Solid | Yes |
| 29 | `jewellery/long-ghantan.webp` | 2000x937 | WebP | 76.2 KB | 2.13:1 | Solid | Yes |
| 30 | `jewellery/neck-chains-small.webp` | 636x741 | WebP | 121.5 KB | 0.86:1 | Transparent | Yes |
| 31 | `jewellery/neck-chains.webp` | 1060x1235 | WebP | 239.4 KB | 0.86:1 | Transparent | Yes |
| 32 | `jewellery/pipe-rings-small.webp` | 760x235 | WebP | 61.5 KB | 3.23:1 | Transparent | Yes |
| 33 | `jewellery/pipe-rings.webp` | 1035x320 | WebP | 88.3 KB | 3.23:1 | Transparent | Yes |
| 34 | `jewellery/rajkot-ladies-earrings-small.webp` | 760x153 | WebP | 32.9 KB | 4.97:1 | Transparent | Yes |
| 35 | `jewellery/rajkot-ladies-earrings.webp` | 1040x210 | WebP | 47.2 KB | 4.95:1 | Transparent | Yes |
| 36 | `jewellery/shrimant-haar-small.webp` | 624x864 | WebP | 95.9 KB | 0.72:1 | Transparent | Yes |
| 37 | `jewellery/shrimant-haar.webp` | 1040x1440 | WebP | 181.6 KB | 0.72:1 | Transparent | Yes |
| 38 | `jewellery/traditional-earrings-small.webp` | 700x197 | WebP | 46.7 KB | 3.55:1 | Transparent | Yes |
| 39 | `jewellery/traditional-earrings.webp` | 1030x290 | WebP | 81.8 KB | 3.55:1 | Transparent | Yes |
| 40 | `legacy/signed-tray-small.webp` | 680x648 | WebP | 59.3 KB | 1.05:1 | Solid | Yes |
| 41 | `legacy/signed-tray.webp` | 1050x1000 | WebP | 131.3 KB | 1.05:1 | Solid | Yes |
| 42 | `Opulent Burgundy Saree Portrait.png` | 1672x941 | PNG | 1.94 MB | 16:9 | Solid | **Unused** |
| 43 | `Ornate Gold Bangles on Burgundy Brocade.png` | 1671x941 | PNG | 2.01 MB | 16:9 | Solid | **Unused** |
| 44 | `Ornate Silver Jhumkas on Carved Wood.png` | 1670x941 | PNG | 2.07 MB | 16:9 | Solid | **Unused** |
| 45 | `Ornate Silver Pooja Still Life.png` | 1671x941 | PNG | 2.04 MB | 16:9 | Solid | **Unused** |
| 46 | `silver/silver-deity-wall-art-small.webp` | 600x800 | WebP | 80.2 KB | 3:4 | Solid | Yes |
| 47 | `silver/silver-deity-wall-art.webp` | 1200x1600 | WebP | 287.6 KB | 3:4 | Solid | Yes |
| 48 | `silver/silver-diya-small.webp` | 600x800 | WebP | 58.0 KB | 3:4 | Solid | Yes |
| 49 | `silver/silver-diya.webp` | 1200x1600 | WebP | 225.0 KB | 3:4 | Solid | Yes |
| 50 | `silver/silver-lakshmi-small.webp` | 600x800 | WebP | 64.6 KB | 3:4 | Solid | Yes |
| 51 | `silver/silver-lakshmi.webp` | 1200x1600 | WebP | 217.1 KB | 3:4 | Solid | Yes |
| 52 | `silver/silver-sai-baba-small.webp` | 600x800 | WebP | 49.1 KB | 3:4 | Solid | Yes |
| 53 | `silver/silver-sai-baba.webp` | 1200x1600 | WebP | 190.5 KB | 3:4 | Solid | Yes |
| 54 | `store/couple-at-counter-small.webp` | 636x444 | WebP | 60.6 KB | 1.43:1 | Solid | Yes |
| 55 | `store/couple-at-counter.webp` | 1060x740 | WebP | 119.6 KB | 1.43:1 | Solid | Yes |
| 56 | `store/share.jpg` | 1200x630 | JPG | 70.3 KB | 1.91:1 | Solid | Link preview only |
| 57 | `Traditional Gold Jewelry on Burgundy Silk.png` | 1672x941 | PNG | 2.20 MB | 16:9 | Solid | **Unused** |

## 2. Transparent and solid backgrounds
- **Transparent, 12 pictures (24 files):** hero coin necklace, nine earrings, chains, long coin necklace, flower tops rows, hoops, flower tops, neck chains, pipe rings, Rajkot earrings, Shrimant Haar, traditional earrings. All have soft shadows made for dark surfaces, so avoid placing them on ivory.
- **Solid, 23 pictures (33 files):** everything else. The six large PNGs have no transparency.

## 3. Duplicates and similar images
**Identical files:** none. The 22 `-small` files are intentional phone versions, not waste.

**Same jewellery in different files**
| Images | Overlap | Advice |
|---|---|---|
| `collections/chains` and `jewellery/neck-chains` | Same two chains, same photo | Real duplicate; `chains` is unused |
| `hero/nine-earrings`, `legacy/signed-tray`, `jewellery/traditional-earrings` | Same three crescent pairs, seen three times on the page | Vary when new photos exist |
| `hero/coin-necklace`, `details/detail-pendant`, `store/share.jpg` | Same necklace | Fine |
| `jewellery/shrimant-haar` and `detail-clasp`; `long-ghantan` and `detail-beads` | Close-up of the same piece | Fine |

**Look alike but are different**
- The two coin necklaces are separate pieces in one photo.
- `collections/rings` and `jewellery/box-finger-rings` show different rings.
- `collections/flower-tops-rows` and `jewellery/flower-tops` show different rows of one tray, as do `collections/hoops` and `jewellery/pipe-rings`.
- `hero-silk`, `hero-silk-mobile` and `hero-silk-plain` are a planned set.

## 4. Unused images
| Image | What it shows |
|---|---|
| `Burgundy Silk and Jasmine Elegance.png` | Generated cloth, jasmine and brass; no jewellery |
| `Opulent Burgundy Saree Portrait.png` | Generated model wearing invented jewellery |
| `Ornate Gold Bangles on Burgundy Brocade.png` | Generated bangles |
| `Ornate Silver Jhumkas on Carved Wood.png` | Generated silver earrings |
| `Ornate Silver Pooja Still Life.png` | Generated silver Ganesha, lamp and bowls |
| `Traditional Gold Jewelry on Burgundy Silk.png` | Generated necklace and earrings |
| `backgrounds/velvet.webp` | Old hero cloth; survives only inside `share.jpg` |
| `collections/chains.webp` and `-small` | Duplicate chains |

## 5. Low resolution
The figure is how much the file is enlarged on screen. Up to 1.0 is fully sharp. On a phone, above about 2 looks soft.

**Phone, 390px**
| Image | Enlargement |
|---|---|
| Traditional Earrings | 2.98x |
| Flower Tops | 2.98x |
| Rajkot Ladies Earrings | 2.95x |
| Pipe Rings | 2.67x |
| Collections hoops | 2.32x |
| Pendant close-up | 2.22x |
| Collections flower tops rows | 2.17x |
| Box Finger Rings | 2.12x |

**Desktop**
| Image | 1440px | 1920px |
|---|---|---|
| Wholesale rings | 1.11x | 1.24x |
| Couple at the counter | 0.93x | 1.24x |
| Hero silk, both wide versions | 0.88x | 1.15x (soft cloth, hardly noticeable) |
| Hero coin necklace | 0.95x | 1.04x |

The three close-ups are only 391x391 and, per the image inventory, were already enlarged 1.7x. The shop's originals are about 1200x1600 for a whole tray, so exporting again cannot add detail.

## 6. Quality findings
Main pictures only; each `-small` copy has the same result.

### Needs improvement (14)
| Image | What I saw | Fix |
|---|---|---|
| `hero/nine-earrings` | A thin dark stray mark left of the middle pair; one bottom-row drop touches the lower edge | Clean re-export. The original photo is complete |
| `collections/coin-necklace-long` | Pendant's lowest beads are cut off; bright glare on upper coins | New photo. It is already cut in the original |
| `collections/rings` | Enlarged on desktop, and right-hand rings are cropped away at 1440px; lower cushions cut | New photo |
| `jewellery/box-finger-rings` | Soft on phones; lower cushions cut | New photo |
| `collections/hoops` | Soft on phones; small bites in some hoop edges from the cut-out | New photo |
| `jewellery/pipe-rings` | Soft on phones; pale edges | New photo |
| `jewellery/rajkot-ladies-earrings` | Weakest product image: glare hides detail, first earring is side-on, rough edges | New photo first |
| `jewellery/traditional-earrings` | Good detail but soft on phones | New photo |
| `jewellery/flower-tops` | Only 200px tall, soft on phones | New photo |
| `collections/flower-tops-rows` | Small pieces with wide gaps; soft on phones | New photo |
| `details/detail-pendant` | Visibly soft at its full 390px | New photo |
| `details/detail-clasp` | Soft, over-sharpened edges | New photo |
| `details/detail-beads` | Blurry; black beads merge into the cloth | New photo |
| `store/share.jpg` | Old headline "A blessing, worn in gold" and the old velvet | Rebuild with the current headline and silk |

### Keep unchanged (13)
| Image | Note |
|---|---|
| `silver/` Devi face, Lakshmi, diya, Sai Baba | Approved. Shop background shows behind Lakshmi and the diya, but it is genuine |
| `legacy/signed-tray` | Genuine tray with the shop name |
| `store/couple-at-counter` | Genuine store photo; slightly soft at 1920px |
| `hero/coin-necklace` | Clean cut-out, strong hero |
| `jewellery/shrimant-haar` | Good. A few links at upper right are over-bright; that is in the photograph |
| `jewellery/long-ghantan` | Good. The clasp touches the right edge |
| `jewellery/neck-chains` | Good. The top crop is deliberate |
| `backgrounds/hero-silk`, `-mobile`, `-plain` | Suit the brand and keep the text readable |

### The six generated PNGs
- Technically sharp, well composed and close to the brand colours. The two silver scenes lean purple rather than burgundy.
- 1672x941 is slightly under a full 1920px hero, and at about 2 MB each they are too heavy to use without converting to WebP.
- Used as product or hero pictures, five would show customers pieces the shop does not make.

## 7. Suitability by section
"Generated" pictures appear only where they contain no jewellery.

| Section | Suitable now | Possible with changes | Not suitable |
|---|---|---|---|
| Hero, desktop | `hero-silk`, `hero-silk-plain`, `coin-necklace`, `nine-earrings`, `silver-lakshmi` | None | The five generated product scenes |
| Hero, mobile | `hero-silk-mobile`, `coin-necklace`, `nine-earrings`, `silver-lakshmi` | None | All wide PNGs: a phone crop loses the subject or the text space |
| Collections | `flower-tops-rows`, `hoops`, `silver-deity-wall-art` | `coin-necklace-long` after a new photo | Generated bangles and necklace |
| Gold jewellery | `signed-tray`, `neck-chains`, `long-ghantan`, `box-finger-rings`, `rings` | `chains`, as a spare only | Generated gold and model |
| Silver jewellery | The four approved photos | None | Generated jhumkas and pooja scene |
| Product gallery | Four earring rows, `neck-chains`, `box-finger-rings` | Sharper with new photos | All generated products |
| Shrimant Haar | `shrimant-haar` with `detail-clasp` | `_source/generated/IMG-04-shrimant-haar-silk.png` as cloth behind it | The generated necklace |
| About and store | `couple-at-counter`, `signed-tray` | None | The generated model |
| Customise | Three `details/` close-ups | New close-ups | None |
| Text-only bands (Discuss your requirements, Visit) | None | `Burgundy Silk and Jasmine Elegance.png`, darkened | None |
| Link preview | `share.jpg` works today | Rebuild on `hero-silk` | None |

The site has no silver ornaments photographed, although the text mentions "Ornaments, idols and articles". A genuine photo would fill that gap; the generated jhumkas should not.

## 8. Current images compared with the new ones
| Section | Current | New candidate | Result |
|---|---|---|---|
| Hero 1 cloth | `hero-silk.webp` | Burgundy Silk and Jasmine | **Keep current.** In a mock-up the pendant was lost against the gold border and the chain crossed the brass bowl |
| Hero 1 necklace | Genuine coin necklace | Generated necklace, or model | **Keep current.** The new ones are not real products |
| Hero 2 | Genuine nine earrings | Generated bangles | **Keep current**, re-exported cleanly |
| Hero 3 | Approved Lakshmi | Generated pooja scene | **Keep current** |
| Shrimant Haar | Genuine haar on a plain gradient | Same haar on the IMG-04 silk | **Improve.** In a mock-up the haar stayed clear, with jasmine and brass at the edges |
| Silver gallery | Four approved photos | Generated jhumkas | **Keep current** |

## 9. Image-by-image replacement plan
Nothing below starts without your approval. Genuine photographs are replaced only by better genuine photographs.

### Step 1: can be done now
| No. | Image | Action |
|---|---|---|
| 1 | `hero/nine-earrings` and `-small` | Re-export from `_source/originals/earrings.jpg`: remove the stray mark, include the full drop |
| 2 | Shrimant Haar background | Add the IMG-04 silk behind the untouched haar |
| 3 | `store/share.jpg` | New card: genuine necklace, `hero-silk`, current headline |

For no. 3, `og:image` is also a relative address. WhatsApp and Facebook need the full https:// address once the domain is known.

### Step 2: needs new photographs from the shop
In this order. Photograph 1 to 4 pairs at a time, close up, on a plain dark surface, with no flash.

| No. | Image | Suggested final width |
|---|---|---|
| 4 | `jewellery/rajkot-ladies-earrings` | 2400px |
| 5 | `jewellery/flower-tops` | 2400px |
| 6 | `jewellery/traditional-earrings` | 2400px |
| 7 | `jewellery/pipe-rings` | 2400px |
| 8 | `collections/coin-necklace-long`, whole pendant in frame | 1200px |
| 9 | `collections/hoops` | 2400px |
| 10 | `collections/rings` | 2400px |
| 11 | `jewellery/box-finger-rings` | 2400px |
| 12 | `collections/flower-tops-rows` | 2400px |
| 13 to 15 | `details/` pendant, clasp, beads | 1200x1200 |

### Step 3: tidy up
| No. | Image | Action |
|---|---|---|
| 16 | `collections/chains`, `-small` | Move to `_source/unused-images/` |
| 17 | `backgrounds/velvet` | Move there too; the finished `share.jpg` does not need it |
| 18 to 22 | Five generated product and model PNGs | Move to `_source/generated/`; do not publish as products |
| 23 | `Burgundy Silk and Jasmine Elegance.png` | Move there; optional later use in a text-only band |

### No change
The 13 pictures listed under "Keep unchanged".

## 10. Also noticed
`assets/images.zip` (4.1 MB) sits beside the images folder and could be downloaded from the live site. It was not counted or changed. I suggest leaving it out of the upload.
