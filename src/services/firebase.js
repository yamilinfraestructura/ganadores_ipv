// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBZM_aCCuZi5GJerc7cEc0IHuzKsn-7fe0",
  authDomain: "sorteo-ipv.firebaseapp.com",
  projectId: "sorteo-ipv",
  storageBucket: "sorteo-ipv.firebasestorage.app",
  messagingSenderId: "99005791879",
  appId: "1:99005791879:web:1d42218d8f7316db3ac222",
  measurementId: "G-Q6JWZDJYYX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Analytics (opcional, para métricas)
export const analytics = getAnalytics(app);

export default app;
