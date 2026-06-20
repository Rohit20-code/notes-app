// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ⚠️  REPLACE these values with your own Firebase project config.
// Go to: https://console.firebase.google.com → Your Project → Project Settings → Your Apps → Web App
const firebaseConfig = {
  apiKey: "AIzaSyAs63Vfbt74eYupDfld16-XAF-DDNIE8e4",
  authDomain: "notes-app-f108d.firebaseapp.com",
  projectId: "notes-app-f108d",
  storageBucket: "notes-app-f108d.firebasestorage.app",
  messagingSenderId: "580670368589",
  appId: "1:580670368589:web:4dc57d310809e2fe22a504",
  measurementId: "G-BV8EB5R9FL"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
