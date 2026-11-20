const fs = require('fs');
let content = fs.readFileSync('src/components/home/Testimonials.tsx', 'utf8');
// Replace the specific line
const lines = content.split('\n');
// Line 208 (0-indexed: 207) has the quote
lines[207] = lines[207].replace('"', '"');
content = lines.join('\n');
fs.writeFileSync('src/components/home/Testimonials.tsx', content);
console.log('Fixed line 208 with entity');