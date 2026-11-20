const fs = require('fs');
const content = fs.readFileSync('src/components/home/Testimonials.tsx', 'utf8');
const idx = content.indexOf('font-serif');
const snippet = content.substring(idx+220, idx+360);
for (let i = 0; i < snippet.length; i++) {
  if (snippet[i] === '&' || snippet[i] === '"' || snippet.charCodeAt(i) > 127) {
    console.log('Pos', i, ':', snippet[i], '(', snippet.charCodeAt(i), ')');
  }
}