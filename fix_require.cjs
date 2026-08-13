const fs = require('fs');
let pricingCode = fs.readFileSync('src/components/PricingSection.tsx', 'utf-8');
pricingCode = pricingCode.replace("const { getDoc } = require('firebase/firestore');", "");

if (!pricingCode.includes("getDoc")) {
  pricingCode = pricingCode.replace(
    "import { doc, setDoc } from 'firebase/firestore';",
    "import { doc, setDoc, getDoc } from 'firebase/firestore';"
  );
} else {
  // if it's already there
  pricingCode = pricingCode.replace(
    "import { doc, setDoc } from 'firebase/firestore';",
    "import { doc, setDoc, getDoc } from 'firebase/firestore';" // well, just make sure it's imported.
  );
}
fs.writeFileSync('src/components/PricingSection.tsx', pricingCode);
