const fs = require('fs');
let code = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');
code = code.replace("import { PricingSection } from '../components/PricingSection';\nimport { X } from 'lucide-react';", "import { PricingSection } from '../components/PricingSection';");
fs.writeFileSync('src/pages/DashboardPage.tsx', code);
