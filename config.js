// firebase configuration and service initialization for authentication and database
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// firebase project configuration with api keys and endpoints
const firebaseConfig = {
  apiKey: "AIzaSyD0QjwkczUwIcVOj8UZH22kUuZoiJXaDhU",
  authDomain: "muskantaneja-f8225.firebaseapp.com",
  databaseURL: "https://muskantaneja-f8225-default-rtdb.firebaseio.com",
  projectId: "muskantaneja-f8225",
  storageBucket: "muskantaneja-f8225.firebasestorage.app",
  messagingSenderId: "129397153821",
  appId: "1:129397153821:web:2c4b1e234959fccfe2e6f4",
  measurementId: "G-PEXPVPHB52"
};

// initialize firebase app and export configured services
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);     // authentication service
export const db = getFirestore(app);   // firestore database
export const storage = getStorage(app); // cloud storage
export default app;