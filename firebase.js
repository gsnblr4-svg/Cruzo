import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAQxhIfykJXnVJxCBQMEdoIob6mjsRlckw",
  authDomain: "cruzo-631b3.firebaseapp.com",
  projectId: "cruzo-631b3",
  storageBucket: "cruzo-631b3.firebasestorage.app",
  messagingSenderId: "528318172433",
  appId: "1:528318172433:web:1de58b6a2cbcf37da150b0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);