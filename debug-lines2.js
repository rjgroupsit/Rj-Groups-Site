const fs = require('fs');
let content = fs.readFileSync('src/components/home/Testimonials.tsx', 'utf8');
const lines = content.split('\n');
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('"') && lines[i].trim().length < 5) {
    console.log('Line', i+1, ':', JSON.stringify(lines[i]));
    console.log('  Trimmed:', JSON.stringify(lines[i].trim()));
    console.log('  Trimmed === \'"\':', lines[i].trim() === '"');
  }
}