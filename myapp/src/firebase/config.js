import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBKEkBHVVwWtjgjabsnwONi9B49IayOB04",
    authDomain: "shopfire-92b15.firebaseapp.com",
    projectId: "shopfire-92b15",
    storageBucket: "shopfire-92b15.firebasestorage.app",
    messagingSenderId: "855440239992",
    appId: "1:855440239992:web:ed16ff99384bd47b236c8d",
    measurementId: "G-EE4GB8QBM6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
console.log("Firebase Config:", firebaseConfig);
console.log("Firebase App Options:", app.options);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;