const fs = require('fs');
let code = fs.readFileSync('src/components/PricingSection.tsx', 'utf-8');

// Add firestore imports
code = code.replace(
  /import \{ auth \} from '\.\.\/lib\/firebase';/,
  "import { auth, db } from '../lib/firebase';\nimport { doc, setDoc } from 'firebase/firestore';"
);

// Update initializePaddle with eventCallback
const initPaddleOld = /initializePaddle\(\{ environment: 'sandbox', token: import\.meta\.env\.VITE_PADDLE_CLIENT_TOKEN \}\)/;
const initPaddleNew = `initializePaddle({ 
      environment: 'sandbox', 
      token: import.meta.env.VITE_PADDLE_CLIENT_TOKEN,
      eventCallback: async (event) => {
        if (event.name === "checkout.completed") {
          console.log("Checkout completed!", event.data);
          try {
            if (auth.currentUser) {
              await setDoc(doc(db, "users", auth.currentUser.uid, "subscriptions", event.data.transaction_id || Date.now().toString()), {
                status: "active",
                items: event.data.items,
                transactionId: event.data.transaction_id,
                createdAt: new Date().toISOString()
              }, { merge: true });
              
              await setDoc(doc(db, "users", auth.currentUser.uid), {
                hasActiveSubscription: true,
                updatedAt: new Date().toISOString()
              }, { merge: true });
              
              alert("Payment successful! Your subscription is now active.");
            }
          } catch (e) {
            console.error("Error saving subscription:", e);
          }
        }
      }
    })`;

code = code.replace(initPaddleOld, initPaddleNew);
fs.writeFileSync('src/components/PricingSection.tsx', code);
