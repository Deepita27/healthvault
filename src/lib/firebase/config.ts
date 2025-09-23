// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "mock-api-key",
  authDomain: "healthvault-3d5b9.firebaseapp.com",
  projectId: "healthvault-3d5b9",
  storageBucket: "healthvault-3d5b9.appspot.com",
  messagingSenderId: "1035548679198",
  appId: "1:1035548679198:web:757e24e12361b2e1a8a9a4"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
}

export const auth = getAuth(app);
export const db = getFirestore(app);
