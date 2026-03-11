import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
let firebase_app;
const isValidConfig = firebaseConfig.apiKey && firebaseConfig.apiKey !== "your_api_key";

if (isValidConfig) {
  firebase_app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
} else {
  console.warn("Firebase API Key is missing. Skipping initialization during build.");
}

export const auth = firebase_app ? getAuth(firebase_app) : null;
export const db = firebase_app ? getFirestore(firebase_app) : null;
export const storage = firebase_app ? getStorage(firebase_app) : null;

export default firebase_app;