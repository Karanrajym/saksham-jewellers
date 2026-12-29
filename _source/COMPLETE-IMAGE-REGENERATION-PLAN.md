# Saksham Jewellers: complete image regeneration plan

Date: 28 December 2026. Audit and planning only: nothing has been generated, and no website file or image was changed.

## Master summary
Rows follow the homepage from top to bottom.

| Section | Images | Regenerate | Retain | New photo needed | Priority |
|---|---|---|---|---|---|
| 1. Hero banners | 3 | 0 (already updated) | 3 | 0 | Done |
| 2. Weight and carat | 1 | 0 | 1 | 0 | None |
| 3. Wholesale | 1 | **1** (IMG-05) | 0 | 0 | High |
| 4. Explore Collections | 4 | **3** (IMG-06, 07, 09) | 1 | 0 | High |
| 5. Signature: Shrimant Haar | 1, plus 1 new background | **1** (IMG-10, background only) | 1 | 0 | Medium |
| 6. Signature: earrings slider | 4 | 0 | 0 | 4 | High, by camera |
| 7. Signature: Long Ghantan, Neck Chains, Box Finger Rings | 3 | 0 | 2 | 1 | Medium, by camera |
| 8. Silver | 4 | 0 | 4 | 0 | None |
| 9. About Us | 1 | 0 | 1 | 0 | None |
| 10. Customise | 3 | 0 | 0 | 3 | Medium, by camera |
| 11. Enquire, Visit, footer | 0 | 0 | 0 | 0 | None |
| 12. Link preview card | 1 | 0 (rebuild, IMG-27) | 0 | 0 | Medium |
| **Total** | **26, plus 1 new** | **5** | **13** | **8** | |

The one image not in those three columns is the link preview card, which is assembled rather than generated.

## The main points
- **Five prompts to review:** IMG-05, 06, 07, 09 and 10.
- **Named products are not regenerated.** Anything shown with a product name, weight or carat must be your real piece. Eight of those are too soft and need new photographs.
- **The site is one page.** `index.html` is the only page visitors can open.
- **The Collections and Wholesale pictures can be generated** because they introduce a category, not a specific product. They currently use real pieces, so this swaps real photographs for illustrative ones. The existing files would be kept.

### Your decision before generating
**Should Explore Collections use generated lifestyle pictures?** My recommendation is yes, as you asked for this look and the real pieces follow directly below in Signature Jewellery. Note two effects:
- The full coin necklace would no longer appear on the page, only its pendant close-up.
- These pictures are cut-outs laid on burgundy today. Full photographs need small CSS changes in that section, shown to you first.

## How this was checked
The HTML, CSS and JavaScript were read, and the live page was opened at 390, 768, 1440 and 1920px. "Shown at" gives the phone size at 390px and the desktop size at 1440px. Every image is used on both. Previews load when this file is opened from its current folder.

The numbers below replace those in `IMAGE-GENERATION-SPECIFICATIONS.md`, which used a different order.

## Rules for generating
1. Work through one image at a time. Approve it before moving on.
2. Generate at the stated shape. The shape matters more than the exact pixel size.
3. Do not upload photographs of your jewellery. The tool redraws the whole picture and would change the design.
4. Reject a picture with bent hands, melted metal, uneven pairs, letters or bright red cloth.
5. Save new files in `_source/generated/`. Nothing goes onto the site until you approve it there.

---

## 1. Hero banners (already updated, not for regeneration)
### IMG-01: Gold Jewellery Manufacturer
<img src="../assets/images/hero/banner-saree-portrait.webp" width="220" alt="Gold Jewellery Manufacturer">

- **File:** `assets/images/hero/banner-saree-portrait.webp`
- **Size and format:** 1672x941, WebP, 144 KB
- **Shown at:** phone 390x367, desktop 1440x824
- **Shows:** Woman in a burgundy and gold saree wearing a gold necklace, jhumkas and bangle
- **Composition:** Subject on the right, seen from chest up; carved wood, brass lamp and jasmine behind; warm window light; left half clear for the headline
- **Type:** Generated
- **Decision:** **Retain**

### IMG-02: Gold for every occasion
<img src="../assets/images/hero/banner-gold-necklace.webp" width="220" alt="Gold for every occasion">

- **File:** `assets/images/hero/banner-gold-necklace.webp`
- **Size and format:** 1672x941, WebP, 240 KB
- **Shown at:** phone 390x406, desktop 1440x824
- **Shows:** Gold Lakshmi necklace with a pair of jhumkas
- **Composition:** Raised angle on burgundy silk; lit lamp, jasmine and zari border; left third clear for text
- **Type:** Generated
- **Decision:** **Retain**

### IMG-03: The quiet shine of silver
<img src="../assets/images/hero/banner-silver-pooja.webp" width="220" alt="The quiet shine of silver">

- **File:** `assets/images/hero/banner-silver-pooja.webp`
- **Size and format:** 1671x941, WebP, 180 KB
- **Shown at:** phone 390x374, desktop 1440x824
- **Shows:** Silver Ganesha, lamp and bowls
- **Composition:** Eye level on purple silk; brass and carved screen behind; left third clear for text
- **Type:** Generated
- **Decision:** **Retain**

---

## 2. Weight and carat
### IMG-04: Signed display tray
<img src="../assets/images/legacy/signed-tray.webp" width="220" alt="Signed display tray">

- **File:** `assets/images/legacy/signed-tray.webp`, phone copy `signed-tray-small.webp`
- **Size and format:** 1050x1000, WebP, 131 KB
- **Shown at:** phone 390x378, desktop 778x748
- **Shows:** Six pairs of gold drop earrings under the Saksham Jewellers name
- **Composition:** Straight-on; dark wine tray; even shop light; no text space
- **Type:** Genuine store photograph; the tray colour was toned earlier
- **Decision:** **Retain.** The caption says "One of our own trays", so it must stay real

---

## 3. Wholesale
### IMG-05: Wholesale partner picture
<img src="../assets/images/collections/rings.webp" width="220" alt="Wholesale partner picture">

- **File:** `assets/images/collections/rings.webp`, phone copy `rings-small.webp`
- **Size and format:** 1090x570, WebP, 35 KB
- **Shown at:** phone 390x203, desktop 749x631
- **Shows:** Eight engraved gold rings on burgundy cushions
- **Composition:** Straight-on, flat light, no props; right-hand rings are cut off on desktop; text sits beside it on gold, not on top
- **Type:** Genuine product photograph, tray toned
- **Decision:** **Regenerate** as an illustrative picture. It is enlarged on desktop, and rings alone do not express wholesale supply

**Replacement concept:** a jeweller's hands presenting open velvet trays of mixed gold jewellery across a counter. It shows range and personal trade service.

- **Shape:** 3:2 landscape, 2400x1600 (at least 1500x1000)
- **Text space:** none needed. Keep the subject in the middle 75%, because phones trim the top and bottom and desktops trim the sides
- **CSS note:** centre the picture; it is aligned left today

**Prompt**

```text
Create a 3:2 landscape photograph, 2400x1600. Subject: the hands of an adult Indian jeweller in a plain ivory cotton kurta, face out of frame, gently sliding an open burgundy velvet display tray across a dark polished wooden counter towards the viewer. The tray holds neat rows of generic traditional gold jewellery: plain finger rings, small floral ear studs and fine chains. Two more trays rest behind it, softly out of focus. Composition: seen from slightly above at about 35 degrees, main tray and hands inside the central 75 percent of the frame, nothing important near any edge. Props: a folded length of maroon silk with a narrow gold zari border on the far left and a few jasmine buds beside it, one blurred brass bowl in the background. Hands must be natural, with five correctly formed fingers. Photorealistic traditional Indian luxury photography: deep burgundy and maroon silk with visible weave, antique gold zari, fresh ivory jasmine, subtle aged brass. Warm natural window light from the upper left, soft shadows falling to the lower right, dark and calm overall, shallow depth of field. Palette limited to burgundy #3f0e19, wine #260b10, antique gold #d7ad62 and ivory. Avoid: text, letters, logos, watermarks, price tags, deities, coins, bright red, orange, purple, glitter, light rays, floating petals, plastic-looking metal, duplicated or melted details. Also avoid: faces, cash, calculators, weighing scales, glass glare, crowded clutter.
```

---

## 4. Explore Collections
On desktop, Necklaces hangs at the right, Gold sits at the left, and Silver and Earrings share the row below. Text sits beside or below each picture.

### IMG-06: Necklaces
<img src="../assets/images/collections/coin-necklace-long.webp" width="220" alt="Necklaces">

- **File:** `assets/images/collections/coin-necklace-long.webp`, phone copy `coin-necklace-long-small.webp`
- **Size and format:** 606x1570, transparent WebP, 144 KB
- **Shown at:** phone 205x480, desktop 432x1119
- **Shows:** Long gold coin necklace with a round pendant
- **Composition:** Flat lay cut-out on a burgundy gradient; no props; the pendant is cut off at the bottom
- **Type:** Genuine product photograph, background removed
- **Decision:** **Regenerate** as a lifestyle picture. The original photo is also cut off, so it cannot be repaired

**Replacement concept:** a long gold haar worn over a burgundy silk saree, framed from chin to waist. The tall shape suits a long necklace, and there is no face to compete with banner 1.

- **Shape:** 2:5 tall portrait, 1200x3000 (at least 800x2000)
- **Text space:** keep the lower left quiet and dark, because the word "Necklaces" sits close to it on phones
- **Edges:** must fade to dark burgundy so the picture blends into the section

**Prompt**

```text
Create a very tall 2:5 portrait photograph, 1200x3000. Subject: an adult Indian woman wearing a long traditional gold haar over a deep burgundy silk saree and matching modest blouse, framed from just below the lips to the waist, face not shown. The necklace is a generic design: two long strands of small ribbed gold beads meeting in one simple floral gold pendant, hanging down the centre and fully visible from shoulders to pendant. Composition: straight-on at chest height, body centred, necklace filling the middle 60 percent of the width and ending about 78 percent of the way down. The lower left corner stays plain and dark. All four edges fall away into dark burgundy #3f0e19. Props: a narrow gold zari border on the saree pleat and a short strand of jasmine resting over one shoulder. No other jewellery. Photorealistic traditional Indian luxury photography: deep burgundy and maroon silk with visible weave, antique gold zari, fresh ivory jasmine, subtle aged brass. Warm natural window light from the upper left, soft shadows falling to the lower right, dark and calm overall, shallow depth of field. Palette limited to burgundy #3f0e19, wine #260b10, antique gold #d7ad62 and ivory. Avoid: text, letters, logos, watermarks, price tags, deities, coins, bright red, orange, purple, glitter, light rays, floating petals, plastic-looking metal, duplicated or melted details. Also avoid: a visible face, bare midriff, revealing clothing, tangled or broken strands, a second necklace, bright background.
```

### IMG-07: Gold
<img src="../assets/images/collections/flower-tops-rows.webp" width="220" alt="Gold">

- **File:** `assets/images/collections/flower-tops-rows.webp`, phone copy `flower-tops-rows-small.webp`
- **Size and format:** 1120x800, transparent WebP, 141 KB
- **Shown at:** phone 811x362 with only the middle visible, desktop 814x581
- **Shows:** Twelve pairs of gold flower tops
- **Composition:** Flat rows cut out on burgundy; small pieces with wide gaps; no props or depth
- **Type:** Genuine product photograph, background removed
- **Decision:** **Regenerate** as a lifestyle picture. It looks like a catalogue sheet and is soft on phones

**Replacement concept:** a rich still life of floral gold, matching the text "Flowers, filigree and fine drops". It avoids the necklace and jhumka set used in banner 2.

- **Shape:** 7:5 landscape, 2100x1500 (at least 1400x1000)
- **Text space:** none on the picture. The large word "Gold" sits below it
- **CSS note:** on phones, show the whole picture instead of the middle slice
- **No-generation option:** `Ornate Gold Bangles on Burgundy Brocade.png` is already in `assets/images/` and could be tried here first

**Prompt**

```text
Create a 7:5 landscape photograph, 2100x1500. Subject: three pairs of generic traditional gold flower-shaped ear tops with layered petals, fine filigree and short hanging bead drops, arranged in a loose curve on folded burgundy silk brocade. The centre pair is largest and in sharp focus; the other two soften slightly. Each pair must match exactly in shape and size. Composition: low three-quarter angle from about 40 degrees above, jewellery inside the central 70 percent of the frame, calm dark fabric around it. Props: a wide antique gold zari border crossing the lower right corner, four fresh jasmine flowers at the left, and the blurred rim of a small brass bowl in the upper right. The left and bottom edges fade to dark burgundy #3f0e19. Photorealistic traditional Indian luxury photography: deep burgundy and maroon silk with visible weave, antique gold zari, fresh ivory jasmine, subtle aged brass. Warm natural window light from the upper left, soft shadows falling to the lower right, dark and calm overall, shallow depth of field. Palette limited to burgundy #3f0e19, wine #260b10, antique gold #d7ad62 and ivory. Avoid: text, letters, logos, watermarks, price tags, deities, coins, bright red, orange, purple, glitter, light rays, floating petals, plastic-looking metal, duplicated or melted details. Also avoid: necklaces, bangles, jhumka domes, gemstones other than a few tiny red accents, white or empty backgrounds, neat catalogue rows.
```

### IMG-08: Silver
<img src="../assets/images/silver/silver-deity-wall-art.webp" width="220" alt="Silver">

- **File:** `assets/images/silver/silver-deity-wall-art.webp`, phone copy `silver-deity-wall-art-small.webp`
- **Size and format:** 1200x1600, WebP, 288 KB
- **Shown at:** phone 289x361, desktop 384x480
- **Shows:** Silver Devi face with an engraved crown and halo
- **Composition:** Straight-on, centred, dark plain background, soft shop light; text sits below
- **Type:** Approved silver photograph
- **Decision:** **Retain**

### IMG-09: Earrings
<img src="../assets/images/collections/hoops.webp" width="220" alt="Earrings">

- **File:** `assets/images/collections/hoops.webp`, phone copy `hoops-small.webp`
- **Size and format:** 1010x330, transparent WebP, 104 KB
- **Shown at:** phone 780x255 with only part visible, desktop 682x223
- **Shows:** Gold hoop earrings with bead drops, some with coloured stones
- **Composition:** Flat row cut out on plain burgundy; no props; small bites in some edges
- **Type:** Genuine product photograph, background removed
- **Decision:** **Regenerate** as a lifestyle picture. It is enlarged 2.3 times on phones and looks soft

**Replacement concept:** three styles hanging from a slim brass rod, matching the text "Crescents, hoops and drops that move with you".

- **Shape:** 3:1 wide, 2400x800 (at least 1800x600)
- **Text space:** none on the picture. Phones show about the middle half, so the centre pair must work alone
- **CSS note:** centre the phone view, which leans right today

**Prompt**

```text
Create a very wide 3:1 landscape photograph, 2400x800. Subject: three pairs of generic traditional Indian gold earrings hanging from one slim horizontal antique brass rod. Left: plain slender hoops with tiny bead drops. Centre: larger crescent-shaped chandbali earrings with fine filigree. Right: narrow floral drops. Both earrings in each pair match exactly. Composition: straight-on at eye level, rod across the upper fifth of the frame, all earrings fully visible with space beneath them. The centre pair sits entirely inside the middle 40 percent of the width and looks complete if the sides are cropped away. Background: softly draped burgundy silk, out of focus, darkening to #4f1420 at every edge. Props: a small jasmine cluster tied to the rod at the far left and a soft glimpse of gold zari at the far right. Photorealistic traditional Indian luxury photography: deep burgundy and maroon silk with visible weave, antique gold zari, fresh ivory jasmine, subtle aged brass. Warm natural window light from the upper left, soft shadows falling to the lower right, dark and calm overall, shallow depth of field. Palette limited to burgundy #3f0e19, wine #260b10, antique gold #d7ad62 and ivory. Avoid: text, letters, logos, watermarks, price tags, deities, coins, bright red, orange, purple, glitter, light rays, floating petals, plastic-looking metal, duplicated or melted details. Also avoid: people, ears, mannequins, jewellery stands, necklaces, tangled hooks, mismatched pairs, large coloured gemstones.
```

---

## 5. Signature Jewellery: Shrimant Haar
### IMG-10: Shrimant Haar background (new)

- **File:** none today
- **Size and format:** plain CSS colour gradient, no image
- **Shown at:** phone 390x578, desktop 864x1053
- **Shows:** A burgundy gradient behind the haar
- **Composition:** Plain and even; "Shrimant Haar" is written across the centre
- **Type:** Not an image
- **Decision:** **Generate, fabric only.** The real haar stays on top, unchanged

**Replacement concept:** maroon silk with jasmine in one lower corner and a brass lamp in the other.

**A suitable picture already exists:** `_source/generated/IMG-04-shrimant-haar-silk.png`, 1122x1402. I tried it behind the real haar in a temporary mock-up and the haar stayed clear. Generate again only if you want a different one.

- **Shape:** 4:5 portrait, 1600x2000 (at least 1024x1280)
- **Text space:** the whole centre, from 35 to 65% down, plus the U-shaped path of the haar

**Prompt**

```text
Create a 4:5 portrait photograph, 1600x2000. Subject: an empty background of deep maroon Indian silk seen from directly above, smooth with very soft diagonal folds. No jewellery at all. Composition: the entire centre and top are plain and dark, slightly lighter in the middle. Decoration appears only in the two lower corners: a small curl of fresh jasmine garland at the lower left, and the softly blurred edge of a small unlit antique brass diya at the lower right, both between 76 and 90 percent of the way down and within 22 percent of the side edges. Nothing between them. Photorealistic traditional Indian luxury photography: deep burgundy and maroon silk with visible weave, antique gold zari, fresh ivory jasmine, subtle aged brass. Warm natural window light from the upper left, soft shadows falling to the lower right, dark and calm overall, shallow depth of field. Palette limited to burgundy #3f0e19, wine #260b10, antique gold #d7ad62 and ivory. Avoid: text, letters, logos, watermarks, price tags, deities, coins, bright red, orange, purple, glitter, light rays, floating petals, plastic-looking metal, duplicated or melted details. Also avoid: any jewellery, beads or chains, people, statues, flames, strong folds or highlights in the centre, patterned brocade.
```

### IMG-11: Shrimant Haar
<img src="../assets/images/jewellery/shrimant-haar.webp" width="220" alt="Shrimant Haar">

- **File:** `assets/images/jewellery/shrimant-haar.webp`, phone copy `shrimant-haar-small.webp`
- **Size and format:** 1040x1440, transparent WebP, 182 KB
- **Shown at:** phone 351x486, desktop 657x909
- **Shows:** Two long strands of ribbed gold beads joined by clasps with red stones
- **Composition:** Flat lay forming a U; background removed; a few links at the upper right are over-bright; product name in the centre
- **Type:** Genuine product photograph, shown with weight and carat
- **Decision:** **Retain**

---

## 6. Signature Jewellery: earrings slider
All four are named products with weight and carat, so **none may be generated**. All are cut-outs on burgundy panels with captions below. On phones they are enlarged about 3 times and look soft.

### IMG-12: Traditional Earrings
<img src="../assets/images/jewellery/traditional-earrings.webp" width="220" alt="Traditional Earrings">

- **File:** `assets/images/jewellery/traditional-earrings.webp`, phone copy `traditional-earrings-small.webp`
- **Size and format:** 1030x290, transparent WebP, 82 KB
- **Shown at:** phone 1022x288 with one pair visible, desktop 836x235
- **Shows:** Three pairs of crescent earrings with filigree and drops
- **Composition:** Straight-on row, even light, no props
- **Type:** Genuine product photograph
- **Decision:** **New product photograph**

### IMG-13: Flower Tops
<img src="../assets/images/jewellery/flower-tops.webp" width="220" alt="Flower Tops">

- **File:** `assets/images/jewellery/flower-tops.webp`, phone copy `flower-tops-small.webp`
- **Size and format:** 1170x200, transparent WebP, 57 KB
- **Shown at:** phone 1162x199 with one pair visible, desktop 836x143
- **Shows:** Four pairs of flower tops with beaded drops
- **Composition:** Straight-on row, even light, no props; only 200px tall
- **Type:** Genuine product photograph
- **Decision:** **New product photograph**

### IMG-14: Pipe Rings
<img src="../assets/images/jewellery/pipe-rings.webp" width="220" alt="Pipe Rings">

- **File:** `assets/images/jewellery/pipe-rings.webp`, phone copy `pipe-rings-small.webp`
- **Size and format:** 1035x320, transparent WebP, 88 KB
- **Shown at:** phone 920x285 with part visible, desktop 836x259
- **Shows:** Three pairs of hoops with bead drops
- **Composition:** Straight-on row, even light, no props; pale edges
- **Type:** Genuine product photograph
- **Decision:** **New product photograph**

### IMG-15: Rajkot Ladies Earrings
<img src="../assets/images/jewellery/rajkot-ladies-earrings.webp" width="220" alt="Rajkot Ladies Earrings">

- **File:** `assets/images/jewellery/rajkot-ladies-earrings.webp`, phone copy `rajkot-ladies-earrings-small.webp`
- **Size and format:** 1040x210, transparent WebP, 47 KB
- **Shown at:** phone 1022x206 with one pair visible, desktop 836x169
- **Shows:** Three pairs of ridged link earrings with bell drops
- **Composition:** Row with strong glare; the first earring is turned sideways
- **Type:** Genuine product photograph
- **Decision:** **New product photograph, first priority.** This is the weakest product picture on the site

**How to photograph them:** two pairs per photo, facing forward on a plain dark cloth, near a window, flash off, phone held directly in front at its highest quality. Fill most of the frame. I can then prepare the cut-outs without changing the jewellery.

---

## 7. Signature Jewellery: chains and rings
### IMG-16: Long Ghantan
<img src="../assets/images/jewellery/long-ghantan.webp" width="220" alt="Long Ghantan">

- **File:** `assets/images/jewellery/long-ghantan.webp`, phone copy `long-ghantan-small.webp`
- **Size and format:** 2000x937, WebP, 76 KB
- **Shown at:** phone 390x328, desktop 1440x648
- **Shows:** Double gold chain with black beads and gold barrels
- **Composition:** Flat lay across burgundy; product name sits in the clear centre; the clasp touches the right edge
- **Type:** Genuine product photograph, tray toned
- **Decision:** **Retain**

### IMG-17: Neck Chains
<img src="../assets/images/jewellery/neck-chains.webp" width="220" alt="Neck Chains">

- **File:** `assets/images/jewellery/neck-chains.webp`, phone copy `neck-chains-small.webp`
- **Size and format:** 1060x1235, transparent WebP, 239 KB
- **Shown at:** phone 281x328, desktop 443x516
- **Shows:** Four gold chains hanging side by side
- **Composition:** Straight-on cut-out on burgundy; cropped at the top on purpose
- **Type:** Genuine product photograph
- **Decision:** **Retain**

### IMG-18: Box Finger Rings
<img src="../assets/images/jewellery/box-finger-rings.webp" width="220" alt="Box Finger Rings">

- **File:** `assets/images/jewellery/box-finger-rings.webp`, phone copy `box-finger-rings-small.webp`
- **Size and format:** 1090x570, WebP, 40 KB
- **Shown at:** phone 772x404 with part visible, desktop 720x377
- **Shows:** Eight engraved gold rings on burgundy cushions
- **Composition:** Straight-on tray, flat light; lower cushions cut off
- **Type:** Genuine product photograph, tray toned
- **Decision:** **New product photograph.** Soft on phones. Photograph four rings at a time, close up

---

## 8. Silver
All four are your approved photographs. They have solid backgrounds, soft shop light and captions below, so no text sits on them.

### IMG-19: Devi Face
<img src="../assets/images/silver/silver-deity-wall-art.webp" width="220" alt="Devi Face">

- **File:** `assets/images/silver/silver-deity-wall-art.webp`, phone copy `silver-deity-wall-art-small.webp`
- **Size and format:** 1200x1600, WebP, 288 KB
- **Shown at:** phone 165x206, desktop 300x374
- **Shows:** Same photograph as IMG-08
- **Composition:** Straight-on, centred, dark plain background
- **Type:** Approved silver photograph
- **Decision:** **Retain**

### IMG-20: Lakshmi Idol
<img src="../assets/images/silver/silver-lakshmi.webp" width="220" alt="Lakshmi Idol">

- **File:** `assets/images/silver/silver-lakshmi.webp`, phone copy `silver-lakshmi-small.webp`
- **Size and format:** 1200x1600, WebP, 217 KB
- **Shown at:** phone 165x206, desktop 300x374
- **Shows:** Seated silver Lakshmi holding lotus flowers
- **Composition:** Eye level on a black tray; blurred shop behind
- **Type:** Approved silver photograph
- **Decision:** **Retain**

### IMG-21: Gajalakshmi Diya
<img src="../assets/images/silver/silver-diya.webp" width="220" alt="Gajalakshmi Diya">

- **File:** `assets/images/silver/silver-diya.webp`, phone copy `silver-diya-small.webp`
- **Size and format:** 1200x1600, WebP, 225 KB
- **Shown at:** phone 165x206, desktop 300x374
- **Shows:** Silver lamp with Lakshmi and elephants on its back plate
- **Composition:** Slightly raised angle on a black tray; blurred shop behind
- **Type:** Approved silver photograph
- **Decision:** **Retain**

### IMG-22: Sai Baba Idol
<img src="../assets/images/silver/silver-sai-baba.webp" width="220" alt="Sai Baba Idol">

- **File:** `assets/images/silver/silver-sai-baba.webp`, phone copy `silver-sai-baba-small.webp`
- **Size and format:** 1200x1600, WebP, 191 KB
- **Shown at:** phone 165x206, desktop 300x374, enlarged 1.3 times by CSS
- **Shows:** Silver Sai Baba seated on a textured stone
- **Composition:** Eye level on a brown wooden surface; idol small in the frame
- **Type:** Approved silver photograph
- **Decision:** **Retain**

---

## 9. About Us
### IMG-23: At the counter
<img src="../assets/images/store/couple-at-counter.webp" width="220" alt="At the counter">

- **File:** `assets/images/store/couple-at-counter.webp`, phone copy `couple-at-counter-small.webp`
- **Size and format:** 1060x740, WebP, 120 KB
- **Shown at:** phone 390x361, desktop 893x687
- **Shows:** A man and a woman seated at the shop counter, trays on the wall behind
- **Composition:** Eye level, bright shop light, real surroundings; text sits beside it
- **Type:** Genuine store photograph
- **Decision:** **Retain.** Never put it through an image generator, which could change their faces

---

## 10. Customise
These circles describe real pieces, so **none may be generated**. All are 391px close-ups that were enlarged when made. There are no phone copies, and captions sit below.

### IMG-24: The pendant
<img src="../assets/images/details/detail-pendant.webp" width="220" alt="The pendant">

- **File:** `assets/images/details/detail-pendant.webp`
- **Size and format:** 391x391, WebP, 15 KB
- **Shown at:** phone 289x289, desktop 390x390
- **Shows:** Lakshmi pendant of the coin necklace
- **Composition:** Straight-on close-up on dark cloth; visibly soft
- **Type:** Genuine product photograph, close crop
- **Decision:** **New close-up photograph**

### IMG-25: The clasp
<img src="../assets/images/details/detail-clasp.webp" width="220" alt="The clasp">

- **File:** `assets/images/details/detail-clasp.webp`
- **Size and format:** 391x391, WebP, 9 KB
- **Shown at:** phone 162x162, desktop 264x264
- **Shows:** Shrimant Haar clasp with a red stone
- **Composition:** Close-up on plain burgundy; hard, over-sharpened edges
- **Type:** Genuine product photograph, close crop
- **Decision:** **New close-up photograph**

### IMG-26: The beads
<img src="../assets/images/details/detail-beads.webp" width="220" alt="The beads">

- **File:** `assets/images/details/detail-beads.webp`
- **Size and format:** 391x391, WebP, 9 KB
- **Shown at:** phone 162x162, desktop 264x264
- **Shows:** Black beads and gold barrels of the Long Ghantan
- **Composition:** Close-up on plain burgundy; blurred, and the black beads are hard to see
- **Type:** Genuine product photograph, close crop
- **Decision:** **New close-up photograph**

**How to photograph them:** one detail filling the frame, square, at least 1200x1200, on burgundy or ivory cloth. Use ivory for the black beads.

---

## 11. Sections without images
- **Facts strip and Discuss your requirements:** text only.
- **Visit Our Store:** live Google map, not an image.
- **Header and footer:** the star logo is a text character. No meaningful imagery.

Nothing is recommended here. These quieter sections give the page breathing room.

---

## 12. Link preview card (not visible on the page)
### IMG-27: WhatsApp and Facebook preview
<img src="../assets/images/store/share.jpg" width="220" alt="WhatsApp and Facebook preview">

- **File:** `assets/images/store/share.jpg`
- **Size and format:** 1200x630, JPG, 70 KB
- **Shown at:** link previews only
- **Shows:** Coin necklace on old red velvet with "A blessing, worn in gold."
- **Composition:** Necklace right, headline left
- **Type:** Assembled: genuine necklace on a generated cloth
- **Decision:** **Rebuild, no new generation.** Use banner 1 with the current headline, so links match the site. It needs your domain name to work reliably

---

## Suggested review order
1. IMG-05, Wholesale
2. IMG-06, Necklaces
3. IMG-07, Gold
4. IMG-09, Earrings
5. IMG-10, Shrimant Haar background: approve the existing picture or generate again

For each one, reply "approved" or tell me what to change in the prompt. No image will be generated until its prompt is approved.
