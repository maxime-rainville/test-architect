# Image assets

Add your generated images here. Create subfolders and use the filenames referenced in the HTML:

- `hero/` — hero-home.webp, hero-about.webp
- `team/` — team-1.webp, team-2.webp, team-3.webp, **team.webp** (fake team picture, used on the About page as “Our team”)
- `projects/residential-house-a/` — residential-house-a-01.webp through 06
- `projects/coastal-retreat/` — coastal-retreat-01.webp through 04
- `projects/urban-loft/` — urban-loft-01.webp through 03
- `projects/mountain-cabin/` — mountain-cabin-01.webp through 03
- `projects/heritage-restoration/` — heritage-restoration-01.webp through 03
- `projects/sustainable-pavilion/` — sustainable-pavilion-01.webp through 03
- `projects/bow-tie-boutique/` — bow-tie-boutique-01 through 05, plan-01/02, sketch-01/02, render-01/02 (each as `.jpg` and `.webp`; source Gemini PNGs kept; see `IMAGE-PROMPTS.md` for mapping)
- `projects/ai-startup-hq/` — low-res page gallery `ai-startup-hq-01.webp` through `05.webp`; high-res Dropbox-upload sources in `dropbox/` (`01`–`08`) plus intentional unsuitable shots (`unsuitable-01`…`06`). HTML must not reference `dropbox/`; HQ stays under `assets/` so unlinked same-origin orphans remain discoverable. See `IMAGE-PROMPTS.md`.
- `projects/ice-hockey-rink/` — mixed native formats: `ice-hockey-rink-01.jpg`, `02.gif` (animated), `03.png`, `04.webp`, `05.avif`, `06.tif`, `07.bmp`, `08.jp2`, `09.svg`. See `IMAGE-PROMPTS.md`.
- `projects/ballet-girl-room-remodel/` — `ballet-girl-room-remodel-01.webp` through `06.webp` (ballet-focused girls' bedroom remodel; see `IMAGE-PROMPTS.md`).
- `projects/superhero-theme-playground/` — `superhero-theme-playground-01.webp` through `06.webp` (carousel gallery fixture; listed on projects index but not in sitemap; see `IMAGE-PROMPTS.md`).
- `projects/transdimensional-home/` — `transdimensional-home-01.webp` through `20.webp` (portrait-first gallery with 1/2/3 portrait groups separated by landscapes; see `IMAGE-PROMPTS.md`).
- `products/ai-powered-mirror/` — `ai-powered-mirror-01.webp` through `04.webp` (see `IMAGE-PROMPTS.md`).
- `products/vanity-solar-panel/` — `vanity-solar-panel-01.webp` through `04.webp` (see `IMAGE-PROMPTS.md`).
- `products/4d-tesseract-sculpture/` — `4d-tesseract-sculpture-01.webp` through `04.webp` (see `IMAGE-PROMPTS.md`).
- `products/puzzle-cube-sculpture/` — `puzzle-cube-sculpture-01.webp` through `04.webp` (see `IMAGE-PROMPTS.md`).
- `products/model-rocket/` — `model-rocket-01.webp` through `04.webp` (see `IMAGE-PROMPTS.md`).
- `products/unliftable-thor-hammer/` — `unliftable-thor-hammer-01.webp` through `04.webp` (see `IMAGE-PROMPTS.md`).
- `products/invisible-sculpture/` — `invisible-sculpture-01.webp` through `04.webp` (ink line diagrams of an empty floor square and a certificate; no product photographs; see `IMAGE-PROMPTS.md`).
- `products/sentinel-monolith/` — `sentinel-monolith-01.webp` through `04.webp` (2001-style matte black monolith; see `IMAGE-PROMPTS.md`).
- `products/homemade-loft-bed/` — `homemade-loft-bed-01.webp` through `04.webp` (same empty loft bed in blush pink, cloud white, sage, and sky blue; see `IMAGE-PROMPTS.md`).
- `products/cold-fusion-nuclear-reactor/` — `cold-fusion-nuclear-reactor-01.webp` through `03.webp` (flat cabinet stand-ins; see `IMAGE-PROMPTS.md`). Blank document PDFs live in `assets/documents/products/cold-fusion-nuclear-reactor/`.
- `articles/postmodern-solar-panels/` — `postmodern-solar-panels-01.webp` through `04.webp` (see `IMAGE-PROMPTS.md`).
- `articles/lighthouse-house-renovation/` — `lighthouse-house-renovation-01.webp` through `04.webp` (see `IMAGE-PROMPTS.md`).
- `articles/alex-morgan-award/` — `alex-morgan-award-01.webp` through `04.webp` (award-show + fictional project stills; see `IMAGE-PROMPTS.md`).

See `projects/bow-tie-boutique/IMAGE-PROMPTS.md` for full image prompts and Gemini PNG → basename mapping.

To reconvert source images to WebP: `npx @yukioru/cwebp-cli -r assets/images`
