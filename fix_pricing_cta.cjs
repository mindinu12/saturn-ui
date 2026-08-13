const fs = require('fs');
let code = fs.readFileSync('src/components/PricingSection.tsx', 'utf-8');

code = code.replace(
  "  const handleCtaClick = (planName: string, price: string, optionLabel: string) => {\n    if (!auth.currentUser && onOpenAuth) {",
  "  const handleCtaClick = (planName: string, price: string, optionLabel: string) => {\n    if (onSelectPlan) {\n      onSelectPlan(planName, price, optionLabel);\n      return;\n    }\n    if (!auth.currentUser && onOpenAuth) {"
);

fs.writeFileSync('src/components/PricingSection.tsx', code);
