const fs = require('fs');
let dashCode = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');
dashCode = dashCode.replace(/let finalPhotoURL = profilePicBase64;\n        \n        let finalPhotoURL = profilePicBase64;/g, 'let finalPhotoURL = profilePicBase64;');
fs.writeFileSync('src/pages/DashboardPage.tsx', dashCode);
