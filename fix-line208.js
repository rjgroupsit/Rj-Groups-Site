const fs = require('fs');
let content = fs.readFileSync('src/components/home/Testimonials.tsx', 'utf8');
const lines = content.split('\n');
lines[207] = lines[207].replace('"', '"');
content = lines.join('\n');
fs.writeFileSync('src/components/home/Testimonials.tsx', content);
console.log('Fixed line 208');