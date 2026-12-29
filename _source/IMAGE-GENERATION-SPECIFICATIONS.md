# Saksham Jewellers: image generation specifications

Date: 26 December 2026. Specification only: no website file or image was changed.
Where sizes differ, this file replaces `IMAGE-RECREATION-PLAN.md`. The phone sizes there were wrong for ChatGPT and for the hero.

## Start here
- **Generate four images, as six files.** All are fabric backgrounds with a normal, solid background. None contains jewellery.
- **Do not ask ChatGPT for transparent jewellery.** The site already has 11 genuine transparent cut-outs, made from your photographs.
- **Do not upload jewellery photos to ChatGPT.** Image generation redraws the whole picture, so links, stones and motifs can change. The original photo is placed over the new fabric instead.
- **The sharing image is assembled, not generated,** so the necklace and wording stay exact.

| Order | ID | File to generate | Shape to choose | Ask for | Smallest usable |
|---|---|---|---|---|---|
| 1 | IMG-01 | Hero silk, wide | 16:9 | 2560x1440 | 1536x864 |
| 2 | IMG-01 | Hero silk, phone | 1:1 | 1536x1536 | 1024x1024 |
| 3 | IMG-02 | Plain hero silk | 16:9 | 2560x1440 | 1536x864 |
| 4 | IMG-03 | Collections brocade, wide | 1:1 | 2048x2048 | 1024x1024 |
| 5 | IMG-03 | Collections brocade, phone | 1:3 | 1024x3072 | 640x1920 |
| 6 | IMG-04 | Shrimant Haar silk | 4:5 | 1600x2000 | 1024x1280 |

## How to work in ChatGPT
1. Make all six in **one conversation**, in the order above. After the first, start each request with "Same silk colour, light and photographic style as the first image."
2. Choose the shape from the ratio menu, or state it in the message. The prompts below already state it.
3. ChatGPT may return a different pixel size from the one requested. The **shape matters most**. Anything above the smallest usable size is fine, because I will resize it.
4. If the shape is wrong, use Resize or ask again. Do not stretch it.
5. Download the original file, not a screenshot. PNG is best.
6. Save the files in `_source/generated/` using the names below. Visitors cannot open that folder.

ChatGPT's supported shapes run from 1:3 to 3:1. That is why the tall phone background is 1:3.

## Shared look
- **Colours:** wine `#260b10`, tray burgundy `#3f0e19`, light burgundy `#5b1a27`, zari gold `#d7ad62`. Ivory appears only in jasmine.
- **Brightness:** dark overall. The headline is ivory and gold, so fabric under text must stay close to `#260b10` to `#3f0e19`.
- **Light:** soft, warm and from the upper left. The cut-outs already have soft shadows falling downwards.
- **Camera:** real fabric photograph, seen from above or slightly angled, with natural weave visible.
- **Avoid:** bright red, orange, purple, glitter, light rays, floating petals, heavy patterns and plastic shine.

## Reject an image if
- It contains any jewellery, coin, bead string, face, deity, letters or logo.
- The plain area under the text has folds, flowers, bright patches or gold.
- The zari or jasmine looks painted, melted or repeated.
- The colour is bright red instead of deep maroon.

---

## Priority 1: Hero images
Hero slides 1 and 2 share one computer-made cloth today. I recommend two fabrics: jasmine suits the necklace slide, but would sit behind the nine pairs of earrings on slide 2.

### IMG-01: Hero silk with jasmine

| Requirement | Details |
|---|---|
| Image ID | IMG-01 (files: wide and phone) |
| Website section | Hero, slide 1: "Gold Jewellery Manufacturer & Wholesale Distributor" |
| Current image | `assets/images/backgrounds/velvet.webp` (1800x1013), shared with slide 2 |
| Image purpose | Hero banner background |
| Image type | **Type 3, background only.** With the necklace and headline on top it becomes a banner (type 5) |
| Transparency | **Normal background, not transparent.** It fills the whole hero and nothing shows behind it |
| Background | Deep maroon silk saree fabric |
| Subject | Silk folds, a narrow gold zari border and a few jasmine buds. No jewellery |
| Composition | Wide: left 50% dark and plain; decoration only at 78 to 92% across and 68 to 88% down. Phone: decoration only at 74 to 94% across and 52 to 76% down |
| Aspect ratio | Wide 16:9. Phone 1:1 |
| Desktop dimensions | **2560x1440**. Shown at 1440x824, 1920x900 and 1024x692 |
| Mobile dimensions | **1536x1536**. Shown at 390x367 and up to 768x520 |
| File format | Generate PNG; I export WebP |
| File size | 180KB wide, 100KB phone, after export |
| Crop behaviour | Cover, centred. 1920px screens lose about 8% at top and bottom. 1024px screens lose about 8% at each side. Tablets lose about 16% at top and bottom of the phone file |
| Text space | **Wide: yes.** Headline, text and buttons cover the left half, 15 to 79% down. **Phone: no,** text sits below the image |
| Colour direction | Maroon and burgundy, a little zari gold, ivory jasmine |
| Reference image | Necklace placed on top: `assets/images/hero/coin-necklace.webp`, from `_source/originals/coin-necklaces.jpg` (left). **Do not upload it** |
| Output filename | `assets/images/backgrounds/hero-silk.webp` and `hero-silk-mobile.webp` |
| Special instructions | The necklace covers 50 to 89% across, with its pendant near 56 to 73%. Keep that area calm. On phones the bottom 18% fades to near-black |

**Prompt, wide**

```text
Create a 16:9 landscape photograph, 2560x1440. Deep maroon Indian silk saree fabric seen from above, in a few broad soft folds, with natural silk weave visible. The left half and the centre are very dark burgundy (#260b10 to #3f0e19), smooth and plain, with no decoration. In the lower right only, between 78% and 92% of the width and 68% and 88% of the height, a short length of narrow gold zari border and three or four small fresh jasmine buds, softly lit and understated. Soft warm light from the upper left. Realistic fabric photography, elegant and uncluttered, dark overall. Strictly no jewellery, no people, no statues, no text, no logo, no watermark.
```

**Prompt, phone**

```text
Create a 1:1 square photograph, 1536x1536, using the same silk colour, light and photographic style as the first image. Deep maroon Indian silk saree fabric in broad soft folds. The left side, centre and top are very dark burgundy and plain. On the right side only, between 74% and 94% of the width and 52% and 76% of the height, a short piece of narrow gold zari border and three small fresh jasmine buds. The bottom fifth is plain and very dark. Realistic fabric photography, uncluttered. Strictly no jewellery, no people, no statues, no text, no logo, no watermark.
```


### IMG-02: Plain hero silk

| Requirement | Details |
|---|---|
| Image ID | IMG-02 (one file) |
| Website section | Hero, slide 2: "Nine pairs, one open tray." |
| Current image | `assets/images/backgrounds/velvet.webp`, shared with slide 1 |
| Image purpose | Hero banner background |
| Image type | **Type 3, background only** |
| Transparency | **Normal background, not transparent.** It fills the whole hero |
| Background | Deep maroon silk, no decoration |
| Subject | Silk with very soft folds only. No jewellery |
| Composition | Even and quiet across the full width. Slightly lighter towards the right |
| Aspect ratio | 16:9 |
| Desktop dimensions | **2560x1440**. Same display sizes as IMG-01 |
| Mobile dimensions | **No separate file.** The wide file crops well because it is plain. Shown at 390x419 and up to 768x582 |
| File format | Generate PNG; I export WebP |
| File size | 140KB after export |
| Crop behaviour | Cover, centred |
| Text space | **Yes on desktop:** left half, 26 to 70% down. No on phones |
| Colour direction | Maroon and burgundy only |
| Reference image | Earrings placed on top: `assets/images/hero/nine-earrings.webp`, from `_source/originals/earrings.jpg`. **Do not upload it** |
| Output filename | `assets/images/backgrounds/hero-silk-plain.webp` |
| Special instructions | The earrings cover 35 to 95% of the width and almost the full height, and all of it on phones. Any flower or border would show between them |

**Prompt**

```text
Create a 16:9 landscape photograph, 2560x1440, using the same silk colour, light and photographic style as the first image. Plain deep maroon Indian silk fabric with only a few very soft, wide folds and fine natural weave. The left half is very dark burgundy (#260b10 to #3f0e19). The right half is slightly lighter burgundy (#3f0e19 to #5b1a27) and equally calm. No border, no flowers, no pattern, no objects. Soft warm light from the upper left. Realistic fabric photography, dark overall. Strictly no jewellery, no people, no statues, no text, no logo, no watermark.
```


### Genuine photographs in the hero
- **IMG-06**, coin necklace, and **IMG-07**, nine pairs of earrings: keep the existing transparent cut-outs and place them on IMG-01 and IMG-02.
- Slide 3 uses the approved Lakshmi photo (**IMG-20**). Keep it on its plain slate background.

---

## Priority 2: Collection images

### IMG-03: Collections brocade

| Requirement | Details |
|---|---|
| Image ID | IMG-03 (files: wide and phone) |
| Website section | Explore Collections, upper area with Necklaces and Gold |
| Current image | None. It is a plain CSS colour gradient today |
| Image purpose | Section background |
| Image type | **Type 3, background only** |
| Transparency | **Normal background, not transparent.** It fills the whole area behind text and jewellery |
| Background | Burgundy brocade with a faint tone-on-tone weave |
| Subject | Woven brocade with small traditional motifs, barely visible. No jewellery |
| Composition | Even all over. Slightly lighter in the upper right, dark at the edges and bottom |
| Aspect ratio | Wide 1:1. Phone 1:3 |
| Desktop dimensions | **2048x2048**. Shown at 1440x1388, 1920x1778, 1024x1032 and 768x833 |
| Mobile dimensions | **1024x3072**. Shown at 390x1457 |
| File format | Generate PNG; I export WebP |
| File size | 200KB wide, 160KB phone, after export |
| Crop behaviour | Cover, centred. Wide loses up to about 8% on one side pair. Phone loses about 10% at each side |
| Text space | **Yes, in several places:** title at the top left, "Gold" and "Necklaces" along the bottom. On phones text also crosses the middle |
| Colour direction | Burgundy on burgundy. No gold thread, no ivory |
| Reference image | Placed on top: `collections/coin-necklace-long.webp` (from `coin-necklaces.jpg`, right) and `collections/flower-tops-rows.webp` (from `flower-tops.jpg`). **Do not upload them** |
| Output filename | `assets/images/backgrounds/collections-brocade.webp` and `collections-brocade-mobile.webp` |
| Special instructions | The flower tops are small and detailed. If the pattern is noticeable at first glance, it is too strong |

**Prompt, wide**

```text
Create a 1:1 square photograph, 2048x2048, using the same maroon colour, light and photographic style as the first image. Burgundy Indian brocade fabric lying completely flat, filling the frame, seen straight from above. The woven motif is small, traditional and tone-on-tone, barely visible, burgundy on burgundy (#3f0e19 on #4a121d), with no gold thread. Slightly lighter in the upper right, darker towards the edges and bottom (#2a0910). No folds, no border, no flowers, no objects. Realistic fabric photography, very low contrast. Strictly no jewellery, no people, no statues, no text, no logo, no watermark.
```

**Prompt, phone**

```text
Create a very tall 1:3 portrait photograph, 1024x3072, using the same brocade as the previous image. Burgundy Indian brocade lying completely flat, filling the frame, seen straight from above. Small traditional tone-on-tone motif, barely visible, even from top to bottom, with no gold thread. Slightly lighter near the top right, darker at the bottom. No folds, no border, no flowers, no objects, no horizontal bands. Very low contrast. Strictly no jewellery, no people, no statues, no text, no logo, no watermark.
```


### Genuine photographs in Collections and Wholesale
- **IMG-08**, long coin necklace, and **IMG-09**, flower tops: keep the transparent cut-outs and place them on IMG-03.
- **IMG-10**, hoops: keep the cut-out on its plain burgundy panel. It sits directly below the brocade, and a second pattern would be crowded.
- **IMG-11**, rings in Wholesale: keep. It is a complete photograph with its own burgundy tray.
- The Silver card uses the approved Devi face (**IMG-19**). Keep.

---

## Priority 3: Gold jewellery images
**Nothing to generate.** Generated versions would change the actual designs.

- **IMG-12 to IMG-15**, the earrings slider: keep the transparent cut-outs on their plain burgundy panels. The pieces are small, so fabric behind them would hide detail.
- **IMG-16**, Long Ghantan: keep. Its burgundy background is part of the picture, and the name sits between the chains.
- **IMG-17**, Neck Chains: keep the transparent cut-out on its plain panel.
- **IMG-18**, Box Finger Rings: keep. It is a complete tray photograph.

The slider pictures will look soft on phones. Only new close-up photographs of the same pieces can fix that; sizes are in `IMAGE-RECREATION-PLAN.md`. Do not use ChatGPT to sharpen or enlarge them.

---

## Priority 4: Silver images
**Nothing to generate or edit.** All four approved photographs stay exactly as they are, with their normal photographed backgrounds: **IMG-19 to IMG-22**. Removing those backgrounds would alter approved images.

---

## Priority 5: Signature jewellery

### IMG-04: Shrimant Haar silk

| Requirement | Details |
|---|---|
| Image ID | IMG-04 (one file) |
| Website section | Signature Jewellery, Shrimant Haar feature |
| Current image | None. It is a plain CSS colour gradient today |
| Image purpose | Feature background |
| Image type | **Type 3, background only.** With the genuine haar on top it becomes a full composition (type 4) |
| Transparency | **Normal background, not transparent.** It fills the whole panel |
| Background | Deep maroon silk in a festive setting |
| Subject | Silk, a small jasmine garland and the soft edge of a brass diya. No jewellery |
| Composition | Vertical. Centre empty. Jasmine in the lower left and brass in the lower right, each only at 8 to 22% from its side and 76 to 90% down |
| Aspect ratio | 4:5 |
| Desktop dimensions | **1600x2000**. Shown at 864x1053, 1152x1173 and 614x749 |
| Mobile dimensions | **No separate file.** The same picture is shown at 390x578 and 768x904 |
| File format | Generate PNG; I export WebP |
| File size | 180KB after export |
| Crop behaviour | Cover, centred. Phones lose about 8% at each side. 1920px screens lose about 9% at top and bottom |
| Text space | **Yes:** "Shrimant Haar" in large type across the centre, 38 to 61% down |
| Colour direction | Maroon, burgundy, warm brass, ivory jasmine |
| Reference image | Haar placed on top: `assets/images/jewellery/shrimant-haar.webp`, from `_source/originals/shrimant-haar.jpg`. **Do not upload it** |
| Output filename | `assets/images/backgrounds/haar-silk.webp` |
| Special instructions | The haar forms a U from 7 to 93% down, leaving only the two lower corners free. The diya must be unlit or very dim, so it does not outshine the gold |

**Prompt**

```text
Create a 4:5 portrait photograph, 1600x2000, using the same silk colour, light and photographic style as the first image. Deep maroon Indian silk seen from above, smooth with very soft folds. The whole centre and top are plain and dark burgundy (#3f0e19), slightly lighter in the middle (#5b1a27). Only in the lower left corner, between 8% and 22% of the width and 76% and 90% of the height, a small curl of fresh jasmine garland. Only in the lower right corner, between 78% and 92% of the width and 76% and 90% of the height, the softly blurred edge of a small unlit antique brass diya. Nothing between them. Warm, gentle festive light from the upper left. Realistic, elegant, uncluttered. Strictly no jewellery, no people, no statues, no text, no logo, no watermark.
```


### Genuine photograph
- **IMG-23**, Shrimant Haar: keep the existing transparent cut-out and place it on IMG-04.

---

## Priority 6: Store and about section
**Nothing to generate or edit.**

- **IMG-24**, the signed Saksham tray, and **IMG-25**, the couple at the counter: genuine photographs with normal backgrounds. Do not put either through ChatGPT. It could change the faces, the shop or the jewellery.

---

## Priority 7: Social sharing images

### IMG-05: Link preview card

| Requirement | Details |
|---|---|
| Image ID | IMG-05 (assembled, not generated) |
| Website section | WhatsApp and Facebook link preview. Not visible on the page |
| Current image | `assets/images/store/share.jpg` (1200x630), headline "A blessing, worn in gold." |
| Image purpose | Social sharing image |
| Image type | **Type 6, social sharing image** |
| Transparency | **Normal background, not transparent.** Sharing apps may show transparent areas as black or white |
| Background | Crop of IMG-01, wide |
| Subject | The genuine coin necklace on maroon silk |
| Composition | Wording on the left 50%, necklace on the right. Keep 60px clear at every edge |
| Aspect ratio | 1200:630, about 1.91:1 |
| Desktop dimensions | **1200x630** |
| Mobile dimensions | Same file. Apps scale it down |
| File format | JPG, for the widest support |
| File size | Under 300KB |
| Crop behaviour | Shown whole in most apps. Some crop to a centred square |
| Text space | **Yes, inside the image:** "Gold Jewellery Manufacturer & Wholesale Distributor" |
| Colour direction | Maroon, ivory and gold lettering |
| Reference image | `assets/images/hero/coin-necklace.webp` |
| Output filename | `assets/images/store/share-2.jpg` |
| Special instructions | Use the existing Saksham Jewellers name styling. No new logo, weight, carat or price |

**No prompt needed.** I assemble this from IMG-01 after you approve it. ChatGPT could misspell the wording or redraw the necklace.


---

## Priority 8: Other decorative backgrounds
**Nothing more to generate.** I checked the remaining panels:

- **Earrings slider, Neck Chains and hoops panels:** keep the plain burgundy. Small jewellery needs a quiet background.
- **Wholesale (gold), Silver (slate), Customise, Discuss your requirements, Visit and footer:** keep plain. They carry reading text, and they give the eye a rest between fabric sections.
- **IMG-26 to IMG-28**, the pendant, clasp and beads close-ups: keep. They are genuine crops with burgundy backgrounds, shown in circles.
- **Star, arrows and tab icon:** text characters or small drawings, not photographs. Keep.

---

## Complete inventory of placements
Paths are inside `assets/images/`. "Cut-out" means it already has a transparent background, so a new one is not needed.

| ID | Section | File | Pixels | Type now | Shown at 390 / 1440px | Crop | Decision |
|---|---|---|---|---|---|---|---|
| IMG-01 | Hero slide 1 | `backgrounds/velvet.webp` | 1800x1013 | Background | 390x367 / 1440x824 | Cover | **Generate**, wide and phone |
| IMG-02 | Hero slide 2 | `backgrounds/velvet.webp` | 1800x1013 | Background | 390x419 / 1440x824 | Cover | **Generate**, one file |
| IMG-03 | Collections, upper area | CSS gradient | - | Background | 390x1457 / 1440x1388 | Cover | **Generate**, wide and phone |
| IMG-04 | Shrimant Haar | CSS gradient | - | Background | 390x578 / 864x1053 | Cover | **Generate**, one file |
| IMG-05 | Link preview | `store/share.jpg` | 1200x630 | Sharing card | Not on page | Whole | **Assemble** from IMG-01 and IMG-06 |
| IMG-06 | Hero slide 1 | `hero/coin-necklace.webp` | 560x1540 | Cut-out | 250x686 / 533x1465 | Natural | Keep; new background |
| IMG-07 | Hero slide 2 | `hero/nine-earrings.webp` | 1025x1060 | Cut-out | 390x371 / 717x742 | Natural | Keep; new background |
| IMG-08 | Collections: Necklaces | `collections/coin-necklace-long.webp` | 606x1570 | Cut-out | 205x480 / 432x1119 | Natural | Keep; new background |
| IMG-09 | Collections: Gold | `collections/flower-tops-rows.webp` | 1120x800 | Cut-out | 811x362 / 814x581 | Cover on phone | Keep; new background |
| IMG-10 | Collections: Earrings | `collections/hoops.webp` | 1010x330 | Cut-out | 780x255 / 682x223 | Natural | Keep |
| IMG-11 | Wholesale | `collections/rings.webp` | 1090x570 | Photo | 390x203 / 749x631 | Cover | Keep |
| IMG-12 | Earrings slider | `jewellery/traditional-earrings.webp` | 1030x290 | Cut-out | 1022x288 / 836x235 | Natural | Keep |
| IMG-13 | Earrings slider | `jewellery/flower-tops.webp` | 1170x200 | Cut-out | 1162x199 / 836x143 | Natural | Keep |
| IMG-14 | Earrings slider | `jewellery/pipe-rings.webp` | 1035x320 | Cut-out | 920x285 / 836x259 | Natural | Keep |
| IMG-15 | Earrings slider | `jewellery/rajkot-ladies-earrings.webp` | 1040x210 | Cut-out | 1022x206 / 836x169 | Natural | Keep |
| IMG-16 | Long Ghantan | `jewellery/long-ghantan.webp` | 2000x937 | Photo | 390x328 / 1440x648 | Cover | Keep |
| IMG-17 | Neck Chains | `jewellery/neck-chains.webp` | 1060x1235 | Cut-out | 281x328 / 443x516 | Natural | Keep |
| IMG-18 | Box Finger Rings | `jewellery/box-finger-rings.webp` | 1090x570 | Photo | 772x404 / 720x377 | Natural | Keep |
| IMG-19 | Silver gallery, **shared with** Collections: Silver | `silver/silver-deity-wall-art.webp` | 1200x1600 | Approved photo | 165x206 / 300x374 | Cover | Keep |
| IMG-20 | Silver gallery, **shared with** hero slide 3 | `silver/silver-lakshmi.webp` | 1200x1600 | Approved photo | 165x206 / 300x374 | Cover | Keep |
| IMG-21 | Silver gallery | `silver/silver-diya.webp` | 1200x1600 | Approved photo | 165x206 / 300x374 | Cover | Keep |
| IMG-22 | Silver gallery | `silver/silver-sai-baba.webp` | 1200x1600 | Approved photo | 165x206 / 300x374 | Cover | Keep |
| IMG-23 | Shrimant Haar | `jewellery/shrimant-haar.webp` | 1040x1440 | Cut-out | 351x486 / 657x909 | Natural | Keep; new background |
| IMG-24 | Weight and carat | `legacy/signed-tray.webp` | 1050x1000 | Photo | 390x378 / 778x748 | Cover | Keep |
| IMG-25 | About Us | `store/couple-at-counter.webp` | 1060x740 | Photo | 390x361 / 893x687 | Cover | Keep |
| IMG-26 | Customise: pendant | `details/detail-pendant.webp` | 391x391 | Photo crop | 289x289 / 390x390 | Natural | Keep |
| IMG-27 | Customise: clasp | `details/detail-clasp.webp` | 391x391 | Photo crop | 162x162 / 264x264 | Natural | Keep |
| IMG-28 | Customise: beads | `details/detail-beads.webp` | 391x391 | Photo crop | 162x162 / 264x264 | Natural | Keep |

Shared placements: IMG-19 and IMG-20 each appear twice. IMG-19 is shown at 289x361 / 384x480 in Collections, and IMG-20 at 390x419 / 720x824 in the hero. The current cloth is also shared by two slides; IMG-01 and IMG-02 separate them.

Both coin necklaces are confirmed as current designs. The project still has no name, weight or carat for them, so none is stated.

## Final summary

| Count of | Total | Which |
|---|---|---|
| Images to generate | **4** (6 files) | IMG-01 to IMG-04 |
| Images needing a new transparent background | **0** | 11 genuine cut-outs already exist |
| Images needing a normal background | **5** | IMG-01 to IMG-05 |
| Images needing original-product compositing | **6** | IMG-06 to IMG-09 and IMG-23 on the page, plus IMG-05 |
| Original photographs retained | **23** | IMG-06 to IMG-28 |
| ...of these, with no change at all around them | **18** | IMG-10 to IMG-22, IMG-24 to IMG-28 |
| Images needing a separate phone version | **2** | IMG-01 and IMG-03 |

## Checked and not checked
- Display sizes and positions were measured in Chrome at 390, 768, 1024, 1440 and 1920px.
- The prompts have not been tried in ChatGPT, so expect to repeat some of them.
- Shape limits and sizes: OpenAI's [image generation reference](https://developers.openai.com/api/docs/guides/image-prompting) and [Images in ChatGPT](https://help.openai.com/en/articles/11084440-images-in-chatgpt). The pixel limits are published for OpenAI's developer service. I found no official figure for ChatGPT downloads.
