const fs = require('fs');
let code = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');

code = code.replace(
  "const priceId = pendingCheckout === 'Saturn AI' || pendingCheckout === 'Saturn Core' \n          ? 'pri_01kzqx623wqevm9twr16d4s334' \n          : 'pri_01kzqx9syk058h5dmk163z9ans';",
  "const priceId = pendingCheckout === 'Saturn AI' || pendingCheckout === 'Saturn Core' \n          ? import.meta.env.VITE_PADDLE_PRICE_CORE || 'pri_01kzqx623wqevm9twr16d4s334' \n          : import.meta.env.VITE_PADDLE_PRICE_PRO || 'pri_01kzqx9syk058h5dmk163z9ans';"
);

fs.writeFileSync('src/pages/DashboardPage.tsx', code);
