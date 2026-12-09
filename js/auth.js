// Sdk library
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js';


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
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Sign in
function googleSign(){
    signInWithPopup(auth, provider)
    .then((result) => {
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;

    // User Info
    const user = result.user;
    console.log("Signed in as: ", user.displayName);

    // Error Handling
  }).catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.error("Error signing in with Google: ", errorMessage);
  });
}

const bE = document.getElementById('googlesignin');
if (bE) {
  bE.addEventListener('click', googleSign);
}