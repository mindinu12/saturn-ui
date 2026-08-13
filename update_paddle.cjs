const fs = require('fs');

let code = fs.readFileSync('src/components/PricingSection.tsx', 'utf-8');

// Add paddle import
code = code.replace(
  /import React, \{ useState \} from 'react';/,
  "import React, { useState, useEffect } from 'react';\nimport { initializePaddle, Paddle } from '@paddle/paddle-js';\nimport { auth } from '../lib/firebase';"
);

// Add paddle state and initialization
const initCode = `
  const [modelOption, setModelOption] = useState<'byok' | 'managed'>('byok');

  const [paddle, setPaddle] = useState<Paddle>();

  useEffect(() => {
    initializePaddle({ environment: 'sandbox', token: import.meta.env.VITE_PADDLE_CLIENT_TOKEN }).then(
      (paddleInstance: Paddle | undefined) => {
        if (paddleInstance) {
          setPaddle(paddleInstance);
        }
      }
    );
  }, []);

  const handleCtaClick = (planName: string, price: string, optionLabel: string) => {
    if (!auth.currentUser && onOpenAuth) {
      onOpenAuth('signup');
      return;
    }

    if (modelOption !== 'byok') {
      alert("This option is coming soon!");
      return;
    }

    if (!paddle) {
      alert("Payment system is loading, please try again in a moment.");
      return;
    }

    const priceId = planName === 'Saturn AI' || planName === 'Saturn Core' 
      ? 'pri_01kzqx623wqevm9twr16d4s334' 
      : 'pri_01kzqx9syk058h5dmk163z9ans';

    paddle.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      customer: {
        email: auth.currentUser?.email || '',
      },
      customData: {
        userId: auth.currentUser?.uid || ''
      }
    });
  };
`;

code = code.replace(
  /const \[modelOption, setModelOption\] = useState<'byok' \| 'managed'>\('byok'\);[\s\S]*?const handleCtaClick = \([\s\S]*?\} else if \(onOpenAuth\) \{[\s\S]*?onOpenAuth\('signup'\);[\s\S]*?\}[\s\S]*?\};/,
  initCode
);

fs.writeFileSync('src/components/PricingSection.tsx', code);
