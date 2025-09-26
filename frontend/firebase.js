// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "quickbite-d6e40.firebaseapp.com",
  projectId: "quickbite-d6e40",
  storageBucket: "quickbite-d6e40.firebasestorage.app",
  messagingSenderId: "818583739373",
  appId: "1:818583739373:web:4230e46b7e6fd9182365e4",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
export {app,auth}