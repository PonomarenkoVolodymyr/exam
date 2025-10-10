// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBUlLC-LDr9gzH1Lv4HeGO4GXNOP1CnrJw",
  authDomain: "exam-bd9b0.firebaseapp.com",
  projectId: "exam-bd9b0",
  storageBucket: "exam-bd9b0.firebasestorage.app",
  messagingSenderId: "967823143385",
  appId: "1:967823143385:web:d0861d15cfca32da0429c8",
  measurementId: "G-879R1SGD5V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const  auth = getAuth(app)
export const db = getFirestore(app);

