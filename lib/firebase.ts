// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore/lite";
import { getAuth } from "firebase/auth/web-extension";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB18JPNFSPMVHEeK3YnSei-2DlyndjslNc",
  authDomain: "duffers-7a018.firebaseapp.com",
  projectId: "duffers-7a018",
  storageBucket: "duffers-7a018.firebasestorage.app",
  messagingSenderId: "897978018786",
  appId: "1:897978018786:web:dbd4caa00d71bc48d367bb",
  measurementId: "G-HH9K6EDZT8"
};

const app = !getApps().length
  ? initializeApp(firebaseConfig)
  : getApp();

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);