// SDK Library
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';
import { getFirestore, collection, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js';

// Configure Firebase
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

const searchInput = document.getElementById('ingredient-search');
const searchBtn = document.getElementById('search-button');
const searchResults = document.getElementById('search-results');

// Search Database by ingredient (keywords field in Firestore)
async function searchByIngredient() {
    // User Input
    const uInput = searchInput.value.trim();
    searchResults.innerHTML = '';

    if (!uInput) {
        searchResults.textContent = 'Please enter an ingredient.';
        return;
    }

   try {
    const recipeSearch = collection(db, 'recipes');

    // Query database for 'keywords' array from user input
    const q = query(recipeSearch, where('keywords', 'array-contains', uInput));
    const querySnapshot = await getDocs(q);

    // Display results
    displayResults(querySnapshot);
   } catch (error) {
       console.error('Error searching recipes:', error);
       searchResults.textContent = 'An error occurred while searching.';
   }
}

// Display Results Function
function displayResults(querySnapshot) {
    if (querySnapshot.empty) {
        searchResults.textContent = 'No recipes found...';
        return;
    }

    querySnapshot.forEach((doc) => {
        const recipe = doc.id;
        const recipeData = doc.data();

        const recipeCard = document.createElement('div');
        const recipeLink = document.createElement('a');

        recipeLink.textContent = recipe;
        recipeLink.href = recipeData.url;

        recipeCard.appendChild(recipeLink);
        searchResults.appendChild(recipeCard);
    });
}


// Event Listeners
searchBtn.addEventListener('click', searchByIngredient);
searchInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        searchByIngredient();
    }
});