const fs = require('fs');
let code = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');
code = code.replace(/setMobileMenuOpen\(false\); \}\}\}/g, "setMobileMenuOpen(false); }}");
fs.writeFileSync('src/components/Navbar.tsx', code);
