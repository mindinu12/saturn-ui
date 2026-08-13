const fs = require('fs');
let dashCode = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');
dashCode = dashCode.replace(/style=\{\{ fontFamily: "'Ulm Grotesk Bold', sans-serif" \}\}/g, 'className="font-ulm"');
dashCode = dashCode.replace(/className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight" className="font-ulm"/g, 'className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight font-ulm"');
fs.writeFileSync('src/pages/DashboardPage.tsx', dashCode);
