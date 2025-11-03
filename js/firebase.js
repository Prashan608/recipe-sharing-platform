// js/firebase.js

// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

// ✅ Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCO0eMYHQ1zrckvdv9e-3aMtnrwtku5vB8",
  authDomain: "recipesharingplatformfoo-90506.firebaseapp.com",
  databaseURL: "https://recipesharingplatformfoo-90506-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "recipesharingplatformfoo-90506",
  storageBucket: "recipesharingplatformfoo-90506.appspot.com", // ✅ corrected ".app" → ".appspot.com"
  messagingSenderId: "467857477155",
  appId: "1:467857477155:web:129e44b0aa129e57dd2b96",
  measurementId: "G-FZLELLZQM7"
};

// ✅ Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

console.log("✅ Firebase initialized successfully!");

