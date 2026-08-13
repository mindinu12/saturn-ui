const fs = require('fs');

function updateFile(path) {
  let code = fs.readFileSync(path, 'utf-8');
  
  if (!code.includes("useNavigate")) {
    code = code.replace(
      "import { motion, AnimatePresence } from 'motion/react';",
      "import { motion, AnimatePresence } from 'motion/react';\nimport { useNavigate } from 'react-router-dom';"
    );
  }

  code = code.replace(/Get Started for Free/g, "Get Started");
  code = code.replace(/onClick=\{.*?onOpenAuth.*?\}/g, "onClick={() => navigate('/pricing')}");
  
  if (code.includes("useNavigate") && !code.includes("const navigate = useNavigate();")) {
     code = code.replace(
       /(const \[.*?\] = useState.*?;)/,
       "const navigate = useNavigate();\n  $1"
     );
  }

  fs.writeFileSync(path, code);
}

updateFile('src/components/Hero.tsx');
updateFile('src/components/ValuePropositionSection.tsx');
