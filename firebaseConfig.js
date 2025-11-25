// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAy_L5pCsnH91GZFAaIwltFmpZqgazx7uc",
  authDomain: "moamoa-be62c.firebaseapp.com",
  projectId: "moamoa-be62c",
  storageBucket: "moamoa-be62c.appspot.com",
  messagingSenderId: "382477154970",
  appId: "1:382477154970:android:531a8eb103b8f4ae69fd23"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
