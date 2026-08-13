const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');
code = code.replace(
  '<Route path="/pricing" element={<PricingPage />} />',
  '<Route path="/pricing" element={user ? <Navigate to="/dashboard" /> : <PricingPage />} />'
);
fs.writeFileSync('src/App.tsx', code);
