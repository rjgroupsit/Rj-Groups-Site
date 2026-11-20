const fs = require('fs');
const content = fs.readFileSync('src/components/home/Testimonials.tsx', 'utf8');
const idx = content.indexOf('font-serif');
const snippet = content.substring(idx+220, idx+360);
console.log(snippet);