const fs = require('fs');

let authCode = fs.readFileSync('src/components/AuthModal.tsx', 'utf-8');
const authUploadStr = `
        let finalPhotoURL = profilePicBase64 || '';
`;
authCode = authCode.replace(/let finalPhotoURL = '';[\s\S]*?finalPhotoURL = await getDownloadURL\(storageRef\);\n          \} catch \(e: any\) \{[\s\S]*?\}\n        \}/m, authUploadStr.trim());
fs.writeFileSync('src/components/AuthModal.tsx', authCode);

let dashCode = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');
const dashUploadStr = `
        let finalPhotoURL = profilePicBase64;
`;
dashCode = dashCode.replace(/\/\/ If it's a base64 string, upload it to storage[\s\S]*?return; \/\/ abort\n          \}\n        \}/m, dashUploadStr.trim());
fs.writeFileSync('src/pages/DashboardPage.tsx', dashCode);
