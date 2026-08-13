const fs = require('fs');
let code = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');

// We will add a PricingModal to DashboardPage
// First import PricingSection
code = code.replace(
  "import { SaturnLogo } from '../components/SaturnLogo';",
  "import { SaturnLogo } from '../components/SaturnLogo';\nimport { PricingSection } from '../components/PricingSection';\nimport { X } from 'lucide-react';"
);

const newEffect = `
  const [showPricingModal, setShowPricingModal] = useState(false);

  useEffect(() => {
    if (user) {
      const isVerified = user.emailVerified || user.providerData.some((p: any) => p.providerId === 'google.com');
      const pendingCheckout = sessionStorage.getItem('pendingCheckout');
      
      if (pendingCheckout) {
        if (isVerified) {
          sessionStorage.removeItem('pendingCheckout');
          setShowPricingModal(true);
        }
      }
    }
  }, [user]);

  // We don't automatically open Paddle checkout anymore, they choose in the modal
  const handleSelectPlan = (planName: string, price: string, optionType: string) => {
    if (!paddle) {
      alert("Payment system is loading...");
      return;
    }
    const priceId = planName === 'Saturn AI' || planName === 'Saturn Core' 
      ? import.meta.env.VITE_PADDLE_PRICE_CORE || 'pri_01kzqx623wqevm9twr16d4s334' 
      : import.meta.env.VITE_PADDLE_PRICE_PRO || 'pri_01kzqx9syk058h5dmk163z9ans';
    
    paddle.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      customer: {
        email: user?.email || '',
      },
      customData: {
        userId: user?.uid || ''
      }
    });
    setShowPricingModal(false);
  };
`;

// Replace the paddle effect
code = code.replace(
  /useEffect\(\(\) => \{\n    if \(user && paddle\) \{\n      const pendingCheckout = sessionStorage\.getItem\('pendingCheckout'\);[\s\S]*?paddle\.Checkout\.open\(\{[\s\S]*?\}\);\n      \}\n    \}\n  \}, \[user, paddle\]\);/,
  newEffect
);

fs.writeFileSync('src/pages/DashboardPage.tsx', code);
