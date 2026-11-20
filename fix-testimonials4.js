const fs = require('fs');
let content = fs.readFileSync('src/components/home/Testimonials.tsx', 'utf8');
// Replace all standalone double quotes in JSX text content with "
// This regex finds a double quote that's on its own line with whitespace around it
content = content.replace(
  /(\s+)">\n\1\s+"\n\1\s+<\/motion\.div>/g,
  '$1">\n$1      "\n$1    </motion.div>'
);
fs.writeFileSync('src/components/home/Testimonials.tsx', content);
console.log('Fixed Testimonials quote with regex');