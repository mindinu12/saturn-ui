const fs = require('fs');

let code = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');

if (!code.includes("useNavigate")) {
  code = code.replace(
    "import { motion, AnimatePresence } from 'motion/react';",
    "import { motion, AnimatePresence } from 'motion/react';\nimport { useNavigate } from 'react-router-dom';"
  );
}

if (code.includes("useNavigate") && !code.includes("const navigate = useNavigate();")) {
   code = code.replace(
     /(const \[mobileMenuOpen, setMobileMenuOpen\] = useState\(false\);)/,
     "const navigate = useNavigate();\n  $1"
   );
}

code = code.replace(/onClick=\{.*?onOpenAuth\('signup'\).*?\}/g, "onClick={() => { navigate('/pricing'); setMobileMenuOpen && setMobileMenuOpen(false); }}");

fs.writeFileSync('src/components/Navbar.tsx', code);
