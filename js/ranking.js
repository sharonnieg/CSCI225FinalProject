// SDK Library
import { initializeApp, getApps } from "https://gstatic.com";
import { getFirestore, collection, query, orderBy, limit, getDocs } from "https://gstatic.com";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAY_l84IukqOolEI9kJ4NDURD1aPm028xw",
  authDomain: "ezrecipes-bf082.firebaseapp.com",
  projectId: "ezrecipes-bf082",
  storageBucket: "ezrecipes-bf082.firebasestorage.app",
  messagingSenderId: "886982006052",
  appId: "1:886982006052:web:17f815825cbf8a6ecbcfb1"
};

// Initialize Firebase
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(app);

