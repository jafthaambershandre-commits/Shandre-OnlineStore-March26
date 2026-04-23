// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD2C9H3OTFcYjGs6tl_5uoKl2EP3r6b5WU",
  authDomain: "urban-threads-2438b.firebaseapp.com",
  projectId: "urban-threads-2438b",
  storageBucket: "urban-threads-2438b.firebasestorage.app",
  messagingSenderId: "902478646188",
  appId: "1:902478646188:web:3ca88344c64629d8218809",
  measurementId: "G-QFZR92NEYN",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
