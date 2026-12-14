#!/usr/bin/env node
/**
 * Writes the burst test pages: project-01.html to project-40.html and
 * product-01.html to product-40.html, beside this file.
 *
 * A load test imports all of them at once, so every page has its own title and
 * its own image addresses (`?v=<page>`). The pictures themselves are reused from
 * the rest of the site. After changing this file, run `node burst/generate.mjs`.
 */
import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const IMAGES = join(HERE, '..', 'assets', 'images');
const SITE = 'https://maxime-rainville.github.io/test-architect';
const RATIOS = ['ratio-16-9', 'ratio-4-3', 'ratio-1-1', 'ratio-portrait'];

const PLACES = [
  'Kererū Ridge',
  'Amber Gully',
  'Salt Marsh',
  'Copper Bay',
  'Fern Hollow',
  'Lantern Hill',
  'Willow Bend',
  'Granite Point',
];
const PROJECT_TYPES = [
  {
    noun: 'House',
    text: 'a compact family home arranged around a sheltered north-facing courtyard, with timber cladding and deep eaves',
  },
  {
    noun: 'Cabin',
    text: 'a small off-grid retreat with a single living space, a sleeping loft and a wood stove at its centre',
  },
  {
    noun: 'Villa Restoration',
    text: 'the careful repair of a weatherboard villa, with a new kitchen pavilion at the rear',
  },
  {
    noun: 'Townhouse',
    text: 'a narrow three-level townhouse that brings daylight down through an open stair',
  },
  {
    noun: 'Pavilion',
    text: 'a low garden pavilion for guests, built from recycled timber under a planted roof',
  },
];
const PROJECT_FOLDERS = [
  'transdimensional-home',
  'coastal-retreat',
  'residential-house-a',
  'mountain-cabin',
  'heritage-restoration',
  'sustainable-pavilion',
  'urban-loft',
];

const FINISHES = ['Aurora', 'Basalt', 'Cinder', 'Dune', 'Estuary'];
const PRODUCT_TYPES = [
  {
    folder: 'ai-powered-mirror',
    noun: 'Vanity Mirror',
    category: 'Bathroom mirrors',
    price: 1890,
    text: 'a full-height mirror with a brushed aluminium frame and soft edge lighting',
  },
  {
    folder: 'vanity-solar-panel',
    noun: 'Solar Panel',
    category: 'Solar panels',
    price: 940,
    text: 'a decorative solar panel for walls and gables, with a slim powder-coated frame',
  },
  {
    folder: '4d-tesseract-sculpture',
    noun: 'Tesseract Sculpture',
    category: 'Sculpture',
    price: 5200,
    text: 'a free-standing metal sculpture of nested cubes for courtyards and foyers',
  },
  {
    folder: 'puzzle-cube-sculpture',
    noun: 'Cube Sculpture',
    category: 'Sculpture',
    price: 3100,
    text: 'an oversized cube sculpture with a hard-wearing satin coating',
  },
  {
    folder: 'model-rocket',
    noun: 'Desk Rocket',
    category: 'Decor',
    price: 180,
    text: 'a scale rocket in turned timber and aluminium for shelves and desks',
  },
  {
    folder: 'unliftable-thor-hammer',
    noun: 'Hammer Doorstop',
    category: 'Door hardware',
    price: 260,
    text: 'a heavy cast doorstop shaped like a hammer, with a felt base',
  },
  {
    folder: 'sentinel-monolith',
    noun: 'Garden Monolith',
    category: 'Garden features',
    price: 7400,
    text: 'a tall dark slab for gardens and plazas, finished to a fine matte surface',
  },
  {
    folder: 'homemade-loft-bed',
    noun: 'Loft Bed',
    category: 'Beds',
    price: 1450,
    text: 'a solid timber loft bed with a fixed ladder and space for a desk below',
  },
];

const pad = (number) => String(number).padStart(2, '0');

const webps = (kind, folder) =>
  readdirSync(join(IMAGES, kind, folder))
    .filter((name) => name.endsWith('.webp'))
    .sort()
    .map((name) => `assets/images/${kind}/${folder}/${name}`);

function figures(images, page, title, credit) {
  return images
    .map(
      (image, i) => `      <figure>
        <img src="../${image}?v=${page}" alt="${title}, view ${i + 1}" class="${RATIOS[i % RATIOS.length]}">
        <figcaption class="photo-credit">All photos: ${credit}</figcaption>
      </figure>`,
    )
    .join('\n');
}

function html({ page, title, description, type, image, head = '', body }) {
  return `<!DOCTYPE html>
<html lang="en" data-test-site="true">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${description}">
  <title>${title} — Test Architect</title>
  <link rel="icon" href="../assets/images/logo.webp" type="image/webp">
  <meta property="og:title" content="${title} — Test Architect">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${SITE}/${image}?v=${page}">
  <meta property="og:type" content="${type}">
  <link rel="stylesheet" href="../assets/css/main.css">
${head}</head>
<body>
  <div class="test-banner">This is a fake website for testing only. Do not use for real enquiries.</div>
  <nav class="site-nav">
    <div class="site-nav-inner">
      <a href="../index.html" class="site-logo"><img src="../assets/images/logo.webp" alt="Test Architect"></a>
      <a href="../index.html">Home</a>
      <a href="../projects/index.html">Projects</a>
      <a href="../products/index.html">Products</a>
    </div>
  </nav>
  <main>
${body}
  </main>
  <footer class="site-footer">
    <p>Dummy Architect Site — Profile automation testing. Not a real practice.</p>
  </footer>
</body>
</html>
`;
}

function projectPage(index) {
  const page = `project-${pad(index + 1)}`;
  const type = PROJECT_TYPES[Math.floor(index / PLACES.length)];
  const title = `${PLACES[index % PLACES.length]} ${type.noun}`;
  const year = 2010 + (index % 15);
  // From 8 to 20 pictures, the range real project pages have.
  const count = 8 + (index % 7) * 2;
  const pool = PROJECT_FOLDERS.flatMap((folder) => webps('projects', folder));
  const images = Array.from({ length: count }, (_, i) => pool[(index * 5 + i) % pool.length]);
  const description = `${title}: ${type.text}. Fictional project for testing.`;
  const body = `    <h1>${title}</h1>
    <p><strong>Location:</strong> Fictional City · <strong>Year:</strong> ${year}</p>
    <h2>Overview</h2>
    <div class="page-intro">
      <p>${title} is ${type.text}. The plan keeps the main rooms facing the garden and tucks storage and services along the cooler side of the site.</p>
      <p>Materials were chosen to last and to be repaired: local timber, lime plaster and standing-seam steel. The build took ${8 + (index % 9)} months and finished in ${year}.</p>
      <p>Placeholder project for load testing. All content is fictional.</p>
    </div>
    <div class="project-gallery">
${figures(images, page, title, 'Morgan Blake')}
    </div>
    <h2>Awards</h2>
    <ul class="awards-list">
      <li>Small Works Award (Fake), ${year + 1}</li>
    </ul>`;
  return [page, html({ page, title, description, type: 'website', image: images[0], body })];
}

function productPage(index) {
  const page = `product-${pad(index + 1)}`;
  const type = PRODUCT_TYPES[index % PRODUCT_TYPES.length];
  const title = `${FINISHES[Math.floor(index / PRODUCT_TYPES.length)]} ${type.noun}`;
  const sku = `TA-BURST-${pad(index + 1)}`;
  const price = type.price + index * 10;
  const images = webps('products', type.folder);
  const description = `${title}: ${type.text}. Fictional product for testing.`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: title,
    description,
    sku,
    image: images.map((image) => `${SITE}/${image}?v=${page}`),
    offers: {
      '@type': 'Offer',
      price: price.toFixed(2),
      priceCurrency: 'NZD',
      availability: 'https://schema.org/InStock',
    },
  };
  const head = `  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
`;
  const body = `    <h1>${title}</h1>
    <p class="product-meta">
      <strong>SKU:</strong> ${sku} ·
      <strong>Price:</strong> NZ$${price.toLocaleString('en-NZ')}.00 ·
      <strong>Category:</strong> ${type.category} ·
      <strong>Availability:</strong> In stock
    </p>
    <h2>Overview</h2>
    <div class="page-intro">
      <p>The ${title} is ${type.text}. It is made to order and ships flat where the design allows.</p>
      <p>This is a placeholder product for load testing. All content is fictional.</p>
    </div>
    <div class="project-gallery">
${figures(images, page, title, 'Riley Chen')}
    </div>`;
  return [page, html({ page, title, description, type: 'product', image: images[0], head, body })];
}

const projects = Array.from({ length: PLACES.length * PROJECT_TYPES.length }, (_, i) => projectPage(i));
const products = Array.from({ length: FINISHES.length * PRODUCT_TYPES.length }, (_, i) => productPage(i));
for (const [page, content] of [...projects, ...products]) {
  writeFileSync(join(HERE, `${page}.html`), content);
}
console.log(`Wrote ${projects.length} project pages and ${products.length} product pages.`);
