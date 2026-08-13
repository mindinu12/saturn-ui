const fs = require('fs');

// 1. Update DashboardPage.tsx
let dashboardCode = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');
dashboardCode = dashboardCode.replace(
  /const subsUnsub = onSnapshot\(collection\(db, "users", currentUser\.uid, "subscriptions"\), \(snapshot\) => \{\n          setSubscriptions\(snapshot\.docs\.map\(doc => \(\{ id: doc\.id, \.\.\.doc\.data\(\) \}\)\)\);\n        \}\);/g,
  `const userDocRef = doc(db, 'users', currentUser.uid);
        const subsUnsub = onSnapshot(userDocRef, (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.subscriptions && Array.isArray(data.subscriptions)) {
              setSubscriptions(data.subscriptions);
            }
          }
        });`
);
fs.writeFileSync('src/pages/DashboardPage.tsx', dashboardCode);

// 2. Update PricingSection.tsx
let pricingCode = fs.readFileSync('src/components/PricingSection.tsx', 'utf-8');
pricingCode = pricingCode.replace(
  /await setDoc\(doc\(db, "users", auth\.currentUser\.uid, "subscriptions", event\.data\.transaction_id \|\| Date\.now\(\)\.toString\(\)\), \{[\s\S]*?\}, \{ merge: true \}\);/g,
  ``
);
pricingCode = pricingCode.replace(
  /await setDoc\(doc\(db, "users", auth\.currentUser\.uid\), \{[\s\S]*?hasActiveSubscription: true,[\s\S]*?updatedAt: new Date\(\)\.toISOString\(\)[\s\S]*?\}, \{ merge: true \}\);/g,
  `const { getDoc } = require('firebase/firestore');
              const userRef = doc(db, "users", auth.currentUser.uid);
              const userSnap = await getDoc(userRef);
              const userData = userSnap.exists() ? userSnap.data() : {};
              const existingSubs = userData.subscriptions || [];
              
              await setDoc(userRef, {
                hasActiveSubscription: true,
                subscriptions: [
                  ...existingSubs,
                  {
                    id: event.data.transaction_id || Date.now().toString(),
                    status: "active",
                    items: event.data.items,
                    transactionId: event.data.transaction_id,
                    createdAt: new Date().toISOString()
                  }
                ],
                updatedAt: new Date().toISOString()
              }, { merge: true });`
);
fs.writeFileSync('src/components/PricingSection.tsx', pricingCode);
