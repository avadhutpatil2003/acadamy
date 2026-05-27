// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAn9OCklaPvnaUdr2mQHd5hh9Ptr5eGYTw",
  authDomain: "agtkarad.firebaseapp.com",
  projectId: "agtkarad",
  storageBucket: "agtkarad.firebasestorage.app",
  messagingSenderId: "646846134363",
  appId: "1:646846134363:web:e1f94dd0959aba0786277e",
  measurementId: "G-BZMMWX1TPT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, db, storage };