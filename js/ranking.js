// SDK Library
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';
import { getFirestore, collection, doc, query, orderBy, limit, getDocs, runTransaction } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js';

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

// Submit rating from recipe form
const ratingForm = document.getElementById('rating-form');
if (ratingForm) {
    ratingForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Identify Recipe 
        const recipeId = ratingForm.dataset.recipeId;
        const recipeTitle = ratingForm.dataset.recipeTitle;

        const formData = new FormData(ratingForm);
        const newRating = Number(formData.get('rating'));

        if (!recipeId || !newRating) {
            return;
        }

        const recipeRef = doc(db, 'recipes', recipeId);

        try {
            await runTransaction(db, async (transaction) => {
                const recipeDoc = await transaction.get(recipeRef);

                let totalRating = newRating;
                let ratingCount = 1;

                if (recipeDoc.exists()) {
                    const data = recipeDoc.data();
                    totalRating = (data.totalRating || 0) + newRating;
                    ratingCount = (data.ratingCount || 0) + 1;
                }

                // Calculate Average Rating
                const averageRating = Number((totalRating / ratingCount).toFixed(1));

                transaction.set(recipeRef, {
                    title: recipeTitle || recipeId,
                    totalRating: totalRating,
                    ratingCount: ratingCount,
                    rating: averageRating
                }, { merge: true });
            });
            alert('Rating submitted successfully!');
            ratingForm
        } catch (error) {
            console.error('Error submitting rating:', error);
        }
    });
}

// Get top rated item from Firestore
async function getTopItems() {
    const q = query(ratingCollection, orderBy('rating', 'desc'), limit(3));
    const snapshot = await getDocs(q);

    let rank = 1;

    snapshot.forEach((doc) => {
        const data = doc.data();

        const rElement = document.getElementById(`recipe${rank}`);
        const ratingElement = document.getElementById(`rating${rank}`);

        if (rElement && ratingElement) {
            rElement.textContent = data.title || doc.id;
            ratingElement.textContent = Number(data.rating).toFixed(1);
        }

        rank++;
    });
}

getTopItems();


