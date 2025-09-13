import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "studio-8722669234-f33ab",
  "appId": "1:68602087344:web:800e61da0006ca313c3875",
  "storageBucket": "studio-8722669234-f33ab.firebasestorage.app",
  "apiKey": "AIzaSyBKKAsEJ1Xh5ZylrPdHsIk_CfSG9-mhJwk",
  "authDomain": "studio-8722669234-f33ab.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "68602087344"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
