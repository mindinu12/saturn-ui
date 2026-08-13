const fs = require('fs');
let dashCode = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');
dashCode = dashCode.replace(
  '<h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight" style={{ fontFamily: "\\\'Ulm Grotesk Bold\\\', sans-serif" }}>',
  '<h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight font-ulm">'
);
dashCode = dashCode.replace(
  '<h2 className="text-3xl font-extrabold text-slate-900 font-heading mb-4">',
  '<h2 className="text-3xl font-extrabold text-slate-900 font-ulm mb-4">'
);
fs.writeFileSync('src/pages/DashboardPage.tsx', dashCode);
