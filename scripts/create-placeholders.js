const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');
const imagesDir = path.join(publicDir, 'images');

const dirs = [
  path.join(imagesDir, 'categories'),
  path.join(imagesDir, 'products'),
  path.join(imagesDir, 'blog'),
  path.join(imagesDir, 'gallery'),
  path.join(imagesDir, 'hero'),
  path.join(publicDir, 'docs')
];

// Ensure all directories exist
dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Clean SVGs for different FMCG products
const svgPlaceholders = {
  // Categories
  'categories/rice': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
    <rect width="400" height="300" fill="#f4faf6"/>
    <circle cx="200" cy="150" r="80" fill="#e2f0e8"/>
    <path d="M170 170 C 180 130, 200 110, 230 130 C 200 130, 190 150, 170 170 Z" fill="#2E7D32"/>
    <path d="M190 190 C 200 150, 220 130, 250 150 C 220 150, 210 170, 190 190 Z" fill="#D4A017"/>
    <text x="200" y="260" font-family="'Playfair Display', serif" font-size="24" font-weight="bold" fill="#1b4d22" text-anchor="middle">Premium Rice</text>
  </svg>`,
  
  'categories/pulses': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="#fffcf4"/>
    <circle cx="200" cy="150" r="80" fill="#fdf3db"/>
    <circle cx="170" cy="140" r="15" fill="#6D4C41"/>
    <circle cx="200" cy="165" r="18" fill="#D4A017"/>
    <circle cx="230" cy="135" r="14" fill="#2E7D32"/>
    <text x="200" y="260" font-family="serif" font-size="24" font-weight="bold" fill="#4a3b1a" text-anchor="middle">Organic Pulses</text>
  </svg>`,

  'categories/grains': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="#faf6f0"/>
    <path d="M160 200 L240 100 M180 200 L250 110" stroke="#D4A017" stroke-width="6" stroke-linecap="round"/>
    <circle cx="190" cy="150" r="10" fill="#D4A017"/>
    <circle cx="210" cy="130" r="10" fill="#D4A017"/>
    <circle cx="230" cy="110" r="10" fill="#D4A017"/>
    <text x="200" y="260" font-family="serif" font-size="24" font-weight="bold" fill="#624615" text-anchor="middle">Whole Grains</text>
  </svg>`,

  'categories/millets': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="#fcfaf7"/>
    <circle cx="200" cy="150" r="85" fill="#f7f1e8"/>
    <circle cx="180" cy="130" r="8" fill="#2E7D32"/>
    <circle cx="200" cy="120" r="7" fill="#6D4C41"/>
    <circle cx="220" cy="140" r="9" fill="#D4A017"/>
    <circle cx="190" cy="165" r="8" fill="#6D4C41"/>
    <circle cx="215" cy="165" r="7" fill="#2E7D32"/>
    <text x="200" y="260" font-family="serif" font-size="24" font-weight="bold" fill="#4a3e2e" text-anchor="middle">Superfood Millets</text>
  </svg>`,

  'categories/flour': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="#fbfbfa"/>
    <path d="M150 200 Q200 120 250 200 Z" fill="#ebdcb9" opacity="0.8"/>
    <path d="M170 200 Q200 150 230 200 Z" fill="#f2ead5"/>
    <text x="200" y="260" font-family="serif" font-size="24" font-weight="bold" fill="#584c30" text-anchor="middle">Chakki Flours</text>
  </svg>`,

  'categories/future': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="#fdfbf7"/>
    <circle cx="200" cy="140" r="70" fill="#faf2e3"/>
    <path d="M190 120 L210 160 M210 120 L190 160" stroke="#D4A017" stroke-width="8" stroke-linecap="round"/>
    <text x="200" y="260" font-family="serif" font-size="24" font-weight="bold" fill="#75561b" text-anchor="middle">Spices &amp; Cold Oils</text>
  </svg>`,

  // Products
  'products/basmati': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="#f9fafb"/>
    <rect x="80" y="60" width="240" height="280" rx="20" fill="#ffffff" stroke="#e5e7eb" stroke-width="2"/>
    <rect x="80" y="60" width="240" height="60" rx="20" fill="#2E7D32"/>
    <text x="200" y="100" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff" text-anchor="middle">VEMULA FOODS</text>
    <text x="200" y="190" font-family="serif" font-size="24" font-weight="bold" fill="#D4A017" text-anchor="middle">BASMATI RICE</text>
    <text x="200" y="220" font-family="sans-serif" font-size="12" fill="#4b5563" text-anchor="middle">Aged Royal Aroma</text>
    <path d="M140 280 L160 250 L180 280 L200 250 L220 280 L240 250 L260 280" stroke="#D4A017" stroke-width="3" fill="none"/>
    <text x="200" y="315" font-family="sans-serif" font-size="14" font-weight="bold" fill="#2E7D32" text-anchor="middle">PREMIUM SELECTION</text>
  </svg>`,

  'products/sona_masoori': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="#f9fafb"/>
    <rect x="80" y="60" width="240" height="280" rx="20" fill="#ffffff" stroke="#e5e7eb" stroke-width="2"/>
    <rect x="80" y="60" width="240" height="60" rx="20" fill="#6D4C41"/>
    <text x="200" y="100" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff" text-anchor="middle">VEMULA FOODS</text>
    <text x="200" y="190" font-family="serif" font-size="22" font-weight="bold" fill="#2E7D32" text-anchor="middle">SONA MASOORI</text>
    <text x="200" y="220" font-family="sans-serif" font-size="12" fill="#4b5563" text-anchor="middle">Classic Staple Rice</text>
    <circle cx="200" cy="270" r="20" fill="#D4A017" opacity="0.2"/>
    <text x="200" y="315" font-family="sans-serif" font-size="14" font-weight="bold" fill="#6D4C41" text-anchor="middle">100% UNPOLISHED</text>
  </svg>`,

  'products/toor_dal': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="#fdfbf7"/>
    <rect x="80" y="60" width="240" height="280" rx="20" fill="#ffffff" stroke="#f2ead5" stroke-width="2"/>
    <rect x="80" y="60" width="240" height="60" rx="20" fill="#D4A017"/>
    <text x="200" y="100" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff" text-anchor="middle">VEMULA FOODS</text>
    <text x="200" y="190" font-family="serif" font-size="24" font-weight="bold" fill="#6D4C41" text-anchor="middle">TOOR DAL</text>
    <text x="200" y="220" font-family="sans-serif" font-size="12" fill="#4b5563" text-anchor="middle">Latur Sourced Pigeon Peas</text>
    <text x="200" y="315" font-family="sans-serif" font-size="14" font-weight="bold" fill="#2E7D32" text-anchor="middle">RICH IN PROTEIN</text>
  </svg>`,

  'products/moong_dal': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="#f9fafb"/>
    <rect x="80" y="60" width="240" height="280" rx="20" fill="#ffffff" stroke="#e5e7eb" stroke-width="2"/>
    <rect x="80" y="60" width="240" height="60" rx="20" fill="#2E7D32"/>
    <text x="200" y="100" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff" text-anchor="middle">VEMULA FOODS</text>
    <text x="200" y="190" font-family="serif" font-size="24" font-weight="bold" fill="#D4A017" text-anchor="middle">MOONG DAL</text>
    <text x="200" y="220" font-family="sans-serif" font-size="12" fill="#4b5563" text-anchor="middle">Organic Split Yellow Gram</text>
    <text x="200" y="315" font-family="sans-serif" font-size="14" font-weight="bold" fill="#2E7D32" text-anchor="middle">EASILY DIGESTIBLE</text>
  </svg>`,

  'products/jowar': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="#fdfbf7"/>
    <rect x="80" y="60" width="240" height="280" rx="20" fill="#ffffff" stroke="#f2ead5" stroke-width="2"/>
    <rect x="80" y="60" width="240" height="60" rx="20" fill="#6D4C41"/>
    <text x="200" y="100" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff" text-anchor="middle">VEMULA FOODS</text>
    <text x="200" y="190" font-family="serif" font-size="24" font-weight="bold" fill="#D4A017" text-anchor="middle">JOWAR GRAINS</text>
    <text x="200" y="220" font-family="sans-serif" font-size="12" fill="#4b5563" text-anchor="middle">Sorghum Millets</text>
    <text x="200" y="315" font-family="sans-serif" font-size="14" font-weight="bold" fill="#2E7D32" text-anchor="middle">GLUTEN FREE</text>
  </svg>`,

  'products/ragi': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="#f9fafb"/>
    <rect x="80" y="60" width="240" height="280" rx="20" fill="#ffffff" stroke="#e5e7eb" stroke-width="2"/>
    <rect x="80" y="60" width="240" height="60" rx="20" fill="#D4A017"/>
    <text x="200" y="100" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff" text-anchor="middle">VEMULA FOODS</text>
    <text x="200" y="190" font-family="serif" font-size="24" font-weight="bold" fill="#6D4C41" text-anchor="middle">RAGI GRAINS</text>
    <text x="200" y="220" font-family="sans-serif" font-size="12" fill="#4b5563" text-anchor="middle">Finger Millets</text>
    <text x="200" y="315" font-family="sans-serif" font-size="14" font-weight="bold" fill="#2E7D32" text-anchor="middle">CALCIUM SUPERFOOD</text>
  </svg>`,

  'products/atta': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="#fdfbf7"/>
    <rect x="80" y="60" width="240" height="280" rx="20" fill="#ffffff" stroke="#f2ead5" stroke-width="2"/>
    <rect x="80" y="60" width="240" height="60" rx="20" fill="#2E7D32"/>
    <text x="200" y="100" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff" text-anchor="middle">VEMULA FOODS</text>
    <text x="200" y="190" font-family="serif" font-size="22" font-weight="bold" fill="#D4A017" text-anchor="middle">SHARBATI ATTA</text>
    <text x="200" y="220" font-family="sans-serif" font-size="12" fill="#4b5563" text-anchor="middle">Stone Ground Chakki Fresh</text>
    <text x="200" y="315" font-family="sans-serif" font-size="14" font-weight="bold" fill="#6D4C41" text-anchor="middle">SUPER SOFT ROTIS</text>
  </svg>`,

  // Blogs
  'blog/millets': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="#edf3f0"/>
    <circle cx="300" cy="180" r="80" fill="#cbe3d5"/>
    <path d="M280 180 Q300 130 320 180 T360 180" stroke="#2E7D32" stroke-width="6" fill="none"/>
    <text x="300" y="320" font-family="serif" font-size="28" font-weight="bold" fill="#1b4d22" text-anchor="middle">The Comeback of Ancient Millets</text>
  </svg>`,

  'blog/basmati': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="#fffaf2"/>
    <circle cx="300" cy="180" r="80" fill="#fae8c8"/>
    <path d="M260 210 Q300 150 340 210" stroke="#D4A017" stroke-width="5" fill="none"/>
    <text x="300" y="320" font-family="serif" font-size="28" font-weight="bold" fill="#583f12" text-anchor="middle">Aged Basmati Cooking Secrets</text>
  </svg>`,

  // Gallery
  'gallery/factory1': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="#eceff1"/>
    <path d="M100 300 L200 200 L300 300 L400 200 L500 300 Z" fill="#b0bec5"/>
    <rect x="250" y="240" width="100" height="60" fill="#78909c"/>
    <text x="300" y="350" font-family="sans-serif" font-size="20" font-weight="bold" fill="#37474f" text-anchor="middle">Sorting Facility</text>
  </svg>`,

  'gallery/rice_field': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="#e8f5e9"/>
    <path d="M0 400 Q150 300 300 400 T600 400" fill="#c8e6c9"/>
    <path d="M0 350 Q200 250 400 350 T600 350" fill="#a5d6a7" opacity="0.6"/>
    <text x="300" y="350" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1b5e20" text-anchor="middle">Paddy Fields</text>
  </svg>`,

  'gallery/warehouse1': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="#efebe9"/>
    <rect x="150" y="150" width="120" height="150" fill="#d7ccc8"/>
    <rect x="330" y="150" width="120" height="150" fill="#d7ccc8"/>
    <text x="300" y="350" font-family="sans-serif" font-size="20" font-weight="bold" fill="#4e342e" text-anchor="middle">Stock Warehousing</text>
  </svg>`,

  'gallery/packaging1': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="#e0f2f1"/>
    <circle cx="300" cy="180" r="60" fill="#b2dfdb"/>
    <rect x="280" y="240" width="40" height="60" fill="#00695c"/>
    <text x="300" y="350" font-family="sans-serif" font-size="20" font-weight="bold" fill="#004d40" text-anchor="middle">Automated Bagging</text>
  </svg>`,

  'gallery/farmers1': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="#fffde7"/>
    <circle cx="300" cy="180" r="70" fill="#fff9c4"/>
    <path d="M250 220 C 270 200, 330 200, 350 220" stroke="#f57f17" stroke-width="4" fill="none"/>
    <text x="300" y="350" font-family="sans-serif" font-size="20" font-weight="bold" fill="#f57f17" text-anchor="middle">Farmer Unions Sourcing</text>
  </svg>`,

  'gallery/trucks': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="#eceff1"/>
    <rect x="150" y="180" width="200" height="100" fill="#90a4ae" rx="5"/>
    <rect x="350" y="210" width="80" height="70" fill="#546e7a" rx="5"/>
    <circle cx="210" cy="280" r="20" fill="#37474f"/>
    <circle cx="370" cy="280" r="20" fill="#37474f"/>
    <text x="300" y="350" font-family="sans-serif" font-size="20" font-weight="bold" fill="#263238" text-anchor="middle">Logistics Dispatch</text>
  </svg>`,

  // Hero & Default OG/Logo
  'hero/hero_bg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000">
    <rect width="1600" height="1000" fill="#f4fbf7"/>
    <path d="M 0 1000 L 800 600 L 1600 1000 Z" fill="#e8f5e9" opacity="0.7"/>
    <path d="M 400 1000 L 1200 700 L 1600 1000 Z" fill="#e8f5e9" opacity="0.4"/>
    <circle cx="1200" cy="400" r="250" fill="#fffde7" opacity="0.6"/>
  </svg>`,

  'og-default': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#133c24"/>
    <text x="600" y="280" font-family="serif" font-size="70" font-weight="bold" fill="#ffffff" text-anchor="middle">VEMULA FOODS</text>
    <text x="600" y="360" font-family="sans-serif" font-size="32" font-weight="bold" fill="#D4A017" text-anchor="middle">Pure Grains. Pure Trust.</text>
    <text x="600" y="420" font-family="sans-serif" font-size="18" fill="#a5d6a7" text-anchor="middle">Premium Rice • Pulses • Millets • Flours</text>
  </svg>`,

  'logo': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <rect width="200" height="200" fill="#133c24" rx="40"/>
    <text x="100" y="115" font-family="serif" font-size="75" font-weight="bold" fill="#D4A017" text-anchor="middle">V</text>
    <text x="100" y="160" font-family="sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle" letter-spacing="3">FOODS</text>
  </svg>`
};

// Write SVGs to files
Object.entries(svgPlaceholders).forEach(([name, content]) => {
  // We save both as .svg and as .jpg containing the SVG XML (so browsers resolve them properly regardless of path)
  const baseName = name.split('/').pop();
  const folderPath = name.includes('/') ? path.join(imagesDir, name.split('/')[0]) : publicDir;
  
  // Save as .svg
  const svgPath = path.join(folderPath, `${baseName}.svg`);
  fs.writeFileSync(svgPath, content, 'utf8');

  // Save as .jpg (with SVG content, which resolves in modern browsers)
  const jpgPath = path.join(folderPath, `${baseName}.jpg`);
  fs.writeFileSync(jpgPath, content, 'utf8');
});

// Create a mock brochure PDF
const pdfContent = 'Vemula Foods Product Catalogue Brochure - Premium Sourcing Standards';
fs.writeFileSync(path.join(publicDir, 'docs', 'basmati_brochure.pdf'), pdfContent);
fs.writeFileSync(path.join(publicDir, 'docs', 'sona_masoori_brochure.pdf'), pdfContent);
fs.writeFileSync(path.join(publicDir, 'docs', 'atta_brochure.pdf'), pdfContent);

console.log('Placeholders created successfully!');
