const fs = require('fs');

let code = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');

// 1. Add imports
code = code.replace(
  "import { SaturnLogo } from '../components/SaturnLogo';",
  "import { SaturnLogo } from '../components/SaturnLogo';\nimport { initializePaddle, Paddle } from '@paddle/paddle-js';"
);

// 2. Add state and effect
const paddleHook = `
  const [paddle, setPaddle] = useState<Paddle>();

  useEffect(() => {
    initializePaddle({ 
      environment: 'sandbox', 
      token: import.meta.env.VITE_PADDLE_CLIENT_TOKEN,
      eventCallback: async (event) => {
        if (event.name === "checkout.completed") {
          console.log("Checkout completed!", event.data);
          try {
            if (auth.currentUser) {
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
              }, { merge: true });
              
              alert("Payment successful! Your subscription is now active.");
            }
          } catch (e) {
            console.error("Error saving subscription:", e);
          }
        }
      }
    }).then(
      (paddleInstance: Paddle | undefined) => {
        if (paddleInstance) {
          setPaddle(paddleInstance);
        }
      }
    );
  }, []);

  useEffect(() => {
    if (user && paddle) {
      const pendingCheckout = sessionStorage.getItem('pendingCheckout');
      if (pendingCheckout) {
        sessionStorage.removeItem('pendingCheckout');
        
        const priceId = pendingCheckout === 'Saturn AI' || pendingCheckout === 'Saturn Core' 
          ? 'pri_01kzqx623wqevm9twr16d4s334' 
          : 'pri_01kzqx9syk058h5dmk163z9ans';

        paddle.Checkout.open({
          items: [{ priceId, quantity: 1 }],
          customer: {
            email: user.email || '',
          },
          customData: {
            userId: user.uid || ''
          }
        });
      }
    }
  }, [user, paddle]);
`;

code = code.replace(
  "const fileInputRef = useRef<HTMLInputElement>(null);",
  "const fileInputRef = useRef<HTMLInputElement>(null);\n" + paddleHook
);

fs.writeFileSync('src/pages/DashboardPage.tsx', code);
