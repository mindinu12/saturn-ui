const fs = require('fs');
let code = fs.readFileSync('src/components/PricingSection.tsx', 'utf-8');

if (!code.includes("useNavigate")) {
  code = code.replace(
    "import { motion, AnimatePresence } from 'motion/react';",
    "import { motion, AnimatePresence } from 'motion/react';\nimport { useNavigate } from 'react-router-dom';"
  );
}

if (!code.includes("const navigate = useNavigate();")) {
  code = code.replace(
    "const [modelOption, setModelOption] = useState<'byok' | 'managed'>('byok');",
    "const navigate = useNavigate();\n  const [modelOption, setModelOption] = useState<'byok' | 'managed'>('byok');"
  );
}

code = code.replace(
  "alert(\"Payment successful! Your subscription is now active.\");",
  "navigate('/dashboard');"
);

fs.writeFileSync('src/components/PricingSection.tsx', code);
