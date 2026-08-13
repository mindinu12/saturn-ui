const fs = require('fs');

let dashCode = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');

// Add onSnapshot to imports
dashCode = dashCode.replace(/import \{ doc, getDoc, updateDoc, setDoc \} from 'firebase\/firestore';/, "import { doc, getDoc, updateDoc, setDoc, onSnapshot } from 'firebase/firestore';");

// Replace onAuthStateChanged logic with onSnapshot
const snapshotLogic = `
  useEffect(() => {
    let unsubscribeSnapshot: (() => void) | undefined;
    const unsubscribeAuth = auth.onAuthStateChanged((currentUser) => {
      if (!currentUser) {
        navigate('/');
      } else {
        // Subscribe to firestore data
        const docRef = doc(db, 'users', currentUser.uid);
        unsubscribeSnapshot = onSnapshot(docRef, (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            setUser({ ...currentUser, ...data, emailVerified: currentUser.emailVerified });
            setEditName(currentUser.displayName || data.displayName || '');
            setProfilePicBase64(currentUser.photoURL || data.photoURL || '');
          } else {
            setUser(currentUser);
            setEditName(currentUser.displayName || '');
            setProfilePicBase64(currentUser.photoURL || '');
          }
        }, (e) => {
          console.error(e);
          setUser(currentUser);
        });
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeSnapshot) unsubscribeSnapshot();
    };
  }, [navigate]);
`;

dashCode = dashCode.replace(/useEffect\(\(\) => \{\s*const unsubscribe = auth\.onAuthStateChanged\(async \(currentUser\) => \{[\s\S]*?\}, \[navigate\]\);/, snapshotLogic.trim());

fs.writeFileSync('src/pages/DashboardPage.tsx', dashCode);
