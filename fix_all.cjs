const fs = require('fs');

// Patch AuthModal.tsx
let authCode = fs.readFileSync('src/components/AuthModal.tsx', 'utf-8');
const authUploadStr = `
        let finalPhotoURL = profilePicBase64 || '';
        let authPhotoURL = finalPhotoURL.startsWith('data:') ? '' : finalPhotoURL;
        
        await updateProfile(userCredential.user, {
          displayName: fullName,
          photoURL: authPhotoURL
        });
`;
authCode = authCode.replace(/let finalPhotoURL = profilePicBase64 \|\| '';\s*await updateProfile\(userCredential\.user, \{\s*displayName: fullName,\s*photoURL: finalPhotoURL\s*\}\);/m, authUploadStr.trim());
fs.writeFileSync('src/components/AuthModal.tsx', authCode);

// Patch DashboardPage.tsx
let dashCode = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');
const dashUploadStr = `
        let finalPhotoURL = profilePicBase64;
        let authPhotoURL = finalPhotoURL.startsWith('data:') ? '' : finalPhotoURL;

        await updateProfile(auth.currentUser, {
          displayName: editName,
          photoURL: authPhotoURL
        });
`;
dashCode = dashCode.replace(/let finalPhotoURL = profilePicBase64;\s*await updateProfile\(auth\.currentUser, \{\s*displayName: editName,\s*photoURL: finalPhotoURL\s*\}\);/m, dashUploadStr.trim());
fs.writeFileSync('src/pages/DashboardPage.tsx', dashCode);
