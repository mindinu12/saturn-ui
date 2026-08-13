const fs = require('fs');

let dashCode = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');
dashCode = dashCode.replace(/let authPhotoURL = finalPhotoURL\.startsWith\('data:'\) \? '' : finalPhotoURL;/g, "let authPhotoURL = finalPhotoURL && finalPhotoURL.length > 2000 ? '' : finalPhotoURL;");
fs.writeFileSync('src/pages/DashboardPage.tsx', dashCode);

let authCode = fs.readFileSync('src/components/AuthModal.tsx', 'utf-8');
authCode = authCode.replace(/let authPhotoURL = finalPhotoURL\.startsWith\('data:'\) \? '' : finalPhotoURL;/g, "let authPhotoURL = finalPhotoURL && finalPhotoURL.length > 2000 ? '' : finalPhotoURL;");
fs.writeFileSync('src/components/AuthModal.tsx', authCode);
