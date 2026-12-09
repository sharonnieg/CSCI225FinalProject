// SDK Library
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';
import { getFirestore, addDoc, collection } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js';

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

// Feedback Form
const feedbackForm = document.getElementById('feedback-form');

// add feedback event listener
feedbackForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    console.log('Feedback form submitted');
    const feedback = {
        comment: document.getElementById('comment').value,
        name: document.getElementById('user-name').value,
        timestamp: new Date()
    };
    await addDoc(collection(db, 'feedback'), feedback);
    alert('Feedback submitted successfully!');
});


// figure out database storage structure

// FOR COMMENTS