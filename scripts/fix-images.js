const fs = require('fs');
const path = require('path');

const dbDir = path.join(__dirname, '..', 'src', 'data', 'db');
const publicDir = path.join(__dirname, '..', 'public');
const imagesDir = path.join(publicDir, 'images');

// 1. Create testimonials directory
const testimonialsDir = path.join(imagesDir, 'testimonials');
if (!fs.existsSync(testimonialsDir)) {
  fs.mkdirSync(testimonialsDir, { recursive: true });
}

// 2. Create testimonials SVGs
const userSvgs = {
  'user1': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="50" fill="#2E7D32"/>
    <text x="50" y="58" font-family="sans-serif" font-size="24" font-weight="bold" fill="#ffffff" text-anchor="middle">RT</text>
  </svg>`,
  'user2': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="50" fill="#D4A017"/>
    <text x="50" y="58" font-family="sans-serif" font-size="24" font-weight="bold" fill="#ffffff" text-anchor="middle">SS</text>
  </svg>`,
  'user3': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="50" fill="#6D4C41"/>
    <text x="50" y="58" font-family="sans-serif" font-size="24" font-weight="bold" fill="#ffffff" text-anchor="middle">VK</text>
  </svg>`
};

Object.entries(userSvgs).forEach(([name, content]) => {
  fs.writeFileSync(path.join(testimonialsDir, `${name}.svg`), content, 'utf8');
  fs.writeFileSync(path.join(testimonialsDir, `${name}.jpg`), content, 'utf8');
});

// 3. Update database JSON files to use .svg instead of .jpg (except vignesh.jpg)
const jsonFiles = [
  'blogs.json',
  'categories.json',
  'gallery.json',
  'homepageCms.json',
  'products.json',
  'testimonials.json'
];

jsonFiles.forEach(file => {
  const filePath = path.join(dbDir, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Replace all .jpg references with .svg, EXCEPT for vignesh.jpg
    content = content.replace(/(?<!vignesh)\.jpg/g, '.svg');
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file} to use SVG paths.`);
  } else {
    console.log(`File not found: ${file}`);
  }
});

console.log('Image fix script executed successfully!');
