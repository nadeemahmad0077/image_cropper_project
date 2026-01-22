// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBa2ibnDz5Idf-68ahKPukXXfWvgEXHjuQ",
  authDomain: "image-cropper-150d6.firebaseapp.com",
  projectId: "image-cropper-150d6",
  storageBucket: "image-cropper-150d6.firebasestorage.app",
  messagingSenderId: "185894393310",
  appId: "1:185894393310:web:d35f800ff8d9992601394f"
};

const app = initializeApp(firebaseConfig);

// ✅ THESE EXPORTS ARE REQUIRED
export const auth = getAuth(app);
export const db = getFirestore(app);