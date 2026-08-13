const fs = require('fs');
let dashCode = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');

const replaceStr = `setUser({ ...currentUser, ...data, emailVerified: currentUser.emailVerified });`;
const newStr = `setUser({
              uid: currentUser.uid,
              email: currentUser.email,
              displayName: data.displayName || currentUser.displayName || '',
              photoURL: data.photoURL || currentUser.photoURL || '',
              emailVerified: currentUser.emailVerified,
              ...data
            });`;

dashCode = dashCode.replace(replaceStr, newStr);

fs.writeFileSync('src/pages/DashboardPage.tsx', dashCode);
