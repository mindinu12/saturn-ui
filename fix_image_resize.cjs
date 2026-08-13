const fs = require('fs');

function addResizeHelper(code) {
  const resizeHelper = `
const resizeImage = (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 256;
        const MAX_HEIGHT = 256;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
};
`;
  
  if (!code.includes('resizeImage')) {
    code = code.replace(/export default function DashboardPage\(\) \{|export const AuthModal: React.FC<AuthModalProps> = \(\{.*\}\) => \{/, (match) => resizeHelper + '\n' + match);
  }
  
  // replace reader.readAsDataURL with resizeImage
  code = code.replace(/const reader = new FileReader\(\);\s*reader\.onloadend = \(\) => \{\s*setProfilePicBase64\(reader\.result as string\);\s*\};\s*reader\.readAsDataURL\(file\);/, 
    `resizeImage(file).then(base64 => setProfilePicBase64(base64));`);
    
  return code;
}

let dashCode = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');
dashCode = addResizeHelper(dashCode);
fs.writeFileSync('src/pages/DashboardPage.tsx', dashCode);

let authCode = fs.readFileSync('src/components/AuthModal.tsx', 'utf-8');
authCode = addResizeHelper(authCode);
fs.writeFileSync('src/components/AuthModal.tsx', authCode);
