import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCHNNP0xu6-lh0twv44eZlaGSkDCo2on14",
  authDomain: "fir-authentication-872da.firebaseapp.com",
  projectId: "fir-authentication-872da",
  storageBucket: "fir-authentication-872da.firebasestorage.app",
  messagingSenderId: "83042742299",
  appId: "1:83042742299:web:1d8c36517bbde15c8488be",
  measurementId: "G-7LPPVR0ER0"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
