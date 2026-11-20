const fs = require('fs');
let content = fs.readFileSync('src/components/home/Testimonials.tsx', 'utf8');
// Replace the plain quote in the QUOTE ICON section with "
// The pattern is: aria-hidden="true"\n              >\n                "\n              </motion.div>
content = content.replace(
  'aria-hidden="true"\n              >\n                "\n              </motion.div>',
  'aria-hidden="true"\n              >\n                "\n              </motion.div>'
);
fs.writeFileSync('src/components/home/Testimonials.tsx', content);
console.log('Fixed Testimonials quote');