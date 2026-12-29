# Saksham Jewellers: image recreation plan

**Background sizes and prompts are replaced by `IMAGE-GENERATION-SPECIFICATIONS.md`.** The photo session sizes below still apply.

Status: waiting for approval. Nothing here has been started. Numbers match `IMAGE-AUDIT-REPORT.md`.

## Approach
The Traditional Indian Lifestyle look comes from the **setting**: silk, brocade, jasmine, brass and warm light. The jewellery always stays the genuine Saksham photograph, placed on the new setting without redrawing or recolouring.

A generated model wearing jewellery is not proposed, because the pieces would be invented. Real lifestyle portraits need a photo session with your own pieces.

## Images to recreate

### R1. Hero silk (replaces no. 1) - essential
- **Used in:** hero slides 1 and 2.
- **Scene:** deep maroon silk saree with soft folds. A narrow gold zari border and a few jasmine buds near the right or bottom edge.
- **Keep clear:** the left half stays dark and plain for the headline. The jewellery area stays calm.
- **Wide:** 2400x1350, 16:9. **Phone:** 1080x1200, 9:10.
- **Files:** `backgrounds/hero-silk.webp`, `backgrounds/hero-silk-tall.webp`. Target under 180KB and 90KB.

### R2. Collections brocade (new background behind nos. 7 and 8) - recommended
- **Used in:** the Necklaces and Gold area of Explore Collections. Replaces a plain CSS gradient.
- **Scene:** burgundy brocade with a very faint woven pattern, lit from the upper right. No objects.
- **Wide:** 2000x2000, 1:1. **Phone:** 900x3360, about 1:3.7, because this area is very tall on phones.
- **Files:** `backgrounds/collections-brocade.webp`, `backgrounds/collections-brocade-tall.webp`. Target under 180KB each.

### R3. Shrimant Haar silk (new background behind no. 11) - recommended
- **Used in:** the Shrimant Haar feature. Replaces a plain CSS gradient.
- **Scene:** maroon silk with warm festive light. Jasmine in one lower corner and the soft edge of a brass lamp in the other.
- **Keep clear:** the centre, where the haar and its name sit.
- **One size:** 1600x2000, 4:5.
- **File:** `backgrounds/haar-silk.webp`. Target under 160KB.

### R4. Link preview card (updates no. 25) - recommended
- **Used in:** WhatsApp and Facebook link previews.
- **Content:** the genuine coin necklace on the R1 silk, with "Gold Jewellery Manufacturer & Wholesale Distributor" and the existing name styling. This replaces "A blessing, worn in gold."
- **Size:** 1200x630, 1.91:1, JPG under 300KB.
- **File:** `store/share-2.jpg`.

## Where the new backgrounds come from
I have no picture generator in this session. I can crop, colour-match, combine and export, but the fabric itself has to come from one of these:

- **A. Photograph real fabric (recommended).** Lay a maroon silk saree near a window, with flash off and the camera at its highest quality. Take one wide photo and one tall photo. This is genuine and costs little.
- **B. Generate fabric only** in an image tool you use, then send me the files. Suggested wording:
  - R1: "Photograph of deep maroon Indian silk saree fabric in soft folds, narrow gold zari border along the right edge, a few fresh jasmine buds at lower right, left half dark and plain, warm window light, realistic, no jewellery, no people, no text"
  - R2: "Photograph of burgundy Indian brocade fabric lying flat, very faint woven motif, warm light from upper right, dark edges, realistic, no jewellery, no objects, no text"
  - R3: "Photograph of deep maroon silk, small jasmine garland in lower left corner, softly blurred brass diya at lower right edge, empty dark centre, warm festive light, realistic, no jewellery, no people, no text"

## Better originals to photograph (optional, no generation)
These keep the current layout. They need new photos of the same genuine pieces, taken close up.

| No. | Picture | Recommended size | Ratio |
|---|---|---|---|
| 6 | Wholesale rings | 2400x1600 | 3:2 |
| 10 | Collections hoops | 2400x785 | about 3:1 |
| 12 | Traditional Earrings | 2400x676 | about 3.5:1 |
| 13 | Flower Tops | 2400x410 | about 5.9:1 |
| 14 | Pipe Rings | 2400x742 | about 3.2:1 |
| 15 | Rajkot Ladies Earrings | 2400x485 | about 5:1 |
| 22-24 | Pendant, clasp, beads | 1200x1200 | 1:1 |

Photograph three or four pairs in one row on a plain dark surface. I crop to the exact ratio.

## Not to be replaced
- The four approved silver photographs: 4, 9, 19, 20.
- The store photographs: 5 and 21.
- All gold product photographs, except with your own better photos of the same pieces.
- The logo, layout, fonts, wording and functions.

## Steps after approval
1. Back up the current site to `_source/version-10/`.
2. Prepare R1 to R4 and show previews with the real jewellery before using them.
3. Add them as new files. Originals are never overwritten or deleted.
4. Change only the background lines in `styles.css`, the sharing image line in `index.html` and the version number.
5. Move the unused `collections/chains` files (no. 26) to `_source/unused-images/`, if approved.
6. Test at 360, 390, 430, 768, 1024, 1440 and 1920px: text contrast, crops, loading size and console errors. Confirm the silver files are unchanged.

## Risks
- A busy fabric would compete with fine gold work, so patterns stay faint and dark.
- The cut-outs have soft shadows made for dark surfaces. Ivory or bright backgrounds would show their edges.
- New backgrounds add up to about 500KB on desktop. Those below the hero should load only when needed, which may take a small script change.
