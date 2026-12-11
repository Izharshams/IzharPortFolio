import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import {  linkWithCredential, EmailAuthProvider } from "firebase/auth";

// Step: Firebase Console (https://console.firebase.google.com/?pli=1) se
// Project Settings > General > Your apps > Web app se apni values yahan paste karein:
const firebaseConfig = {
  // apiKey: 'YOUR_FIREBASE_API_KEY',
  // authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  // projectId: 'YOUR_PROJECT_ID',
  // storageBucket: 'YOUR_PROJECT_ID.firebasestorage.app',
  // messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  // appId: 'YOUR_APP_ID',

   apiKey: "AIzaSyDAO_YJj8j2uMPvgNSNU1i4gxMVtORdOTU",
  authDomain: "portfolioizhar.firebaseapp.com",
  projectId: "portfolioizhar",
  storageBucket: "portfolioizhar.firebasestorage.app",
  messagingSenderId: "78928621008",
  appId: "1:78928621008:web:fe33c488ffe214cb9bddd5",
  measurementId: "G-K2GSH5N2Q7",
  
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
