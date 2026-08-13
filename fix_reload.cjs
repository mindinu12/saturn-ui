const fs = require('fs');
let dashCode = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');
dashCode = dashCode.replace(
  /setUser\(\{ \.\.\.user, \.\.\.auth\.currentUser, emailVerified: auth\.currentUser\?\.emailVerified \}\);/g,
  "setUser({ ...user, emailVerified: auth.currentUser?.emailVerified });"
);
fs.writeFileSync('src/pages/DashboardPage.tsx', dashCode);
