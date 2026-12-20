
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCDn7o34R44L1fTQbLDYgX82PxgCAins2I",
    authDomain: "waqf-track.firebaseapp.com",
    projectId: "waqf-track",
    storageBucket: "waqf-track.firebasestorage.app",
    messagingSenderId: "598160079244",
    appId: "1:598160079244:web:18f647afd2318b73747ea9"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  // Initialize Cloud Firestore
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const db = getFirestore(app);

export { db };


// Initialize Firebase Authentication
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const auth = getAuth(app);

export { auth };