const fs = require('fs');
const content = fs.readFileSync('src/components/home/Testimonials.tsx', 'utf8');
const lines = content.split('\n');
for (let i = 0; i < lines.length; i++) {
  const trimmed = lines[i].trim();
  if (trimmed === '"') {
    console.log('Line', i+1, ':', JSON.stringify(lines[i]));
    lines[i] = lines[i].replace('"', '"');
  }
}
const newContent = lines.join('\n');
fs.writeFileSync('src/components/home/Testimonials.tsx', newContent);
console.log('Fixed all standalone quotes');