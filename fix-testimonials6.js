const fs = require('fs');
let content = fs.readFileSync('src/components/home/Testimonials.tsx', 'utf8');
// Find the exact line with just the quote and replace it
const lines = content.split('\n');
for (let i = 0; i < lines.length; i++) {
  // Check if line contains only whitespace and a double quote (char code 34)
  const trimmed = lines[i].trim();
  if (trimmed === '"') {
    lines[i] = lines[i].replace('"', '"');
  }
}
content = lines.join('\n');
fs.writeFileSync('src/components/home/Testimonials.tsx', content);
console.log('Fixed Testimonials quote');