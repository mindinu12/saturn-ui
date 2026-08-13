const fs = require('fs');

let code = fs.readFileSync('src/components/PricingSection.tsx', 'utf-8');

// 1. Disable the Managed AI button and make it say Coming Soon
code = code.replace(
  /\{\/\* Fully Managed AI Button \(SECOND\) \*\/\}\s*<button[\s\S]*?<\/button>/m,
  `{/* Fully Managed AI Button (SECOND) */}
            <button
              disabled
              className="relative z-10 px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-200 flex items-center gap-2 cursor-not-allowed text-gray-500 opacity-60"
            >
              <Sparkles className="w-4 h-4 text-gray-500" />
              <span>Fully Managed AI</span>
              <span className="text-[10px] bg-amber-100 text-amber-700 border border-amber-300 px-2 py-0.5 rounded-md font-extrabold uppercase tracking-wider ml-1">
                Coming Soon
              </span>
            </button>`
);

// 2. Change Saturn Core to Saturn AI
code = code.replace(
  /<h3 className="text-2xl sm:text-3xl font-bold font-ulm text-white">Saturn Core<\/h3>/g,
  '<h3 className="text-2xl sm:text-3xl font-bold font-ulm text-white">Saturn AI</h3>'
);

code = code.replace(
  /modelOption === 'byok' \? '\$35' : '\$55'/g,
  "modelOption === 'byok' ? '$20' : 'Coming Soon'"
);

code = code.replace(
  /Deploy Core Agent/g,
  "Deploy Saturn AI"
);

// 3. Saturn AI features
code = code.replace(
  /<ul className="space-y-3\.5 text-sm text-blue-100\/90 font-medium">[\s\S]*?<\/ul>/,
  `<ul className="space-y-3.5 text-sm text-blue-100/90 font-medium">
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5 border border-cyan-500/20"><Check className="w-4 h-4" /></div>
                    <span><strong>4 vCPU</strong> & <strong>8 GB RAM</strong> dedicated VMs</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5 border border-cyan-500/20"><Check className="w-4 h-4" /></div>
                    <span><strong>100 GB SSD</strong> storage</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5 border border-cyan-500/20"><Check className="w-4 h-4" /></div>
                    <span><strong>200 MB/s</strong> port & unlimited traffic</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5 border border-cyan-500/20"><Check className="w-4 h-4" /></div>
                    <span><strong>5,000 monthly credits</strong> for agent task executions</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5 border border-cyan-500/20"><Check className="w-4 h-4" /></div>
                    <span><strong>Live Demo</strong> environment included</span>
                  </motion.li>
                </ul>`
);


// 4. Saturn Pro features
code = code.replace(
  /modelOption === 'byok' \? '\$79' : '\$114'/g,
  "modelOption === 'byok' ? '$45' : 'Coming Soon'"
);

code = code.replace(
  /Everything in Core, plus:/g,
  "Everything in Saturn AI, plus:"
);

// We need to replace the second <ul> tag which is for Saturn Pro.
let firstUlIndex = code.indexOf('<ul');
let secondUlIndex = code.indexOf('<ul', firstUlIndex + 1);
let secondUlEnd = code.indexOf('</ul>', secondUlIndex) + 5;

const proFeatures = `<ul className="space-y-3.5 text-sm text-blue-100/90 font-medium">
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span><strong>6 vCPU</strong> & <strong>12 GB RAM</strong> (more capabilities for multi-agent)</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span><strong>200 GB SSD</strong> storage</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span><strong>300 MB/s</strong> port & unlimited traffic</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span><strong>10,000 monthly credits</strong> for agent task executions</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span>Integrations managed via <strong>Composio</strong> (1000+ cross-connection apps)</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span><strong>Live Demo</strong> environment included</span>
                  </motion.li>
                </ul>`;

code = code.slice(0, secondUlIndex) + proFeatures + code.slice(secondUlEnd);

fs.writeFileSync('src/components/PricingSection.tsx', code);

console.log("Pricing successfully updated!");
