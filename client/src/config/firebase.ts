import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "your_firebase_api_key",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "your_firebase_auth_domain",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "healthconcern-1234",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "your_firebase_storage_bucket",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "your_firebase_messaging_sender_id",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "your_firebase_app_id"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
