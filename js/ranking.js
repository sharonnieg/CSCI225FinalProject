// SDK Library
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';
import { getFirestore, collection, doc, setDoc, query, orderBy, limit, getDocs } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js';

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
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Access Collection
const ratingCollection = collection(db, 'recipes');

// Get top rated item from Firestore
async function getTopItems() {
    const q = query(ratingCollection, orderBy('rating', 'desc'), limit(3));
    const snapshot = await getDocs(q);

    let rank = 1; 

    snapshot.forEach((doc) => {
        const data = doc.data();
        console.log(`Item: ${data.title}, Rating: ${data.rating}`);

        const rElement = document.getElementById(`recipe${rank}`);
        const ratingElement = document.getElementById(`rating${rank}`);

        if (rElement && ratingElement) {
            rElement.textContent = data.title;
            ratingElement.textContent = data.rating;
        }

        rank++;
    });
}

getTopItems();


