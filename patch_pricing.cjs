const fs = require('fs');

let code = fs.readFileSync('src/components/PricingSection.tsx', 'utf-8');

code = code.replace(
  "if (!auth.currentUser && onOpenAuth) {\n      onOpenAuth('signup');\n      return;\n    }",
  "if (!auth.currentUser && onOpenAuth) {\n      sessionStorage.setItem('pendingCheckout', planName);\n      onOpenAuth('signup');\n      return;\n    }"
);

fs.writeFileSync('src/components/PricingSection.tsx', code);
