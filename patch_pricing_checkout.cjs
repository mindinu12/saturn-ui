const fs = require('fs');
let code = fs.readFileSync('src/components/PricingSection.tsx', 'utf-8');

const paddleEffect = `
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setCurrentUser(user);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (currentUser && paddle) {
      const pendingCheckout = sessionStorage.getItem('pendingCheckout');
      if (pendingCheckout) {
        sessionStorage.removeItem('pendingCheckout');
        
        const priceId = pendingCheckout === 'Saturn AI' || pendingCheckout === 'Saturn Core' 
          ? import.meta.env.VITE_PADDLE_PRICE_CORE || 'pri_01kzqx623wqevm9twr16d4s334' 
          : import.meta.env.VITE_PADDLE_PRICE_PRO || 'pri_01kzqx9syk058h5dmk163z9ans';

        paddle.Checkout.open({
          items: [{ priceId, quantity: 1 }],
          customer: {
            email: currentUser.email || '',
          },
          customData: {
            userId: currentUser.uid || ''
          }
        });
      }
    }
  }, [currentUser, paddle]);
`;

code = code.replace(
  "const handleCtaClick = (planName: string, price: string, optionLabel: string) => {",
  paddleEffect + "\n  const handleCtaClick = (planName: string, price: string, optionLabel: string) => {"
);

// Update priceId logic in handleCtaClick
code = code.replace(
  "const priceId = planName === 'Saturn AI' || planName === 'Saturn Core' \n      ? 'pri_01kzqx623wqevm9twr16d4s334' \n      : 'pri_01kzqx9syk058h5dmk163z9ans';",
  "const priceId = planName === 'Saturn AI' || planName === 'Saturn Core' \n      ? import.meta.env.VITE_PADDLE_PRICE_CORE || 'pri_01kzqx623wqevm9twr16d4s334' \n      : import.meta.env.VITE_PADDLE_PRICE_PRO || 'pri_01kzqx9syk058h5dmk163z9ans';"
);

fs.writeFileSync('src/components/PricingSection.tsx', code);
