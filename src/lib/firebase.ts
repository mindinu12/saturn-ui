import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, initializeAuth, browserLocalPersistence, browserSessionPersistence, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBsMTK8apZuiB3E_EEhBMwEeLAfkOaHLr8",
  authDomain: "studio-5439949430-5c1b5.firebaseapp.com",
  projectId: "studio-5439949430-5c1b5",
  storageBucket: "studio-5439949430-5c1b5.firebasestorage.app",
  messagingSenderId: "364748732056",
  appId: "1:364748732056:web:9fbe2479572ef6960782ed"
};

const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, { persistence: [browserLocalPersistence, browserSessionPersistence] });
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
