// firebase-config.js
// Initialisation de Firebase (Clés publiques uniquement)

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCc0KhaFzR3YrAR31suhWvi-cGvdFBlj1U",
  authDomain: "assiriktours-e576f.firebaseapp.com",
  projectId: "assiriktours-e576f",
  storageBucket: "assiriktours-e576f.firebasestorage.app",
  messagingSenderId: "458159028958",
  appId: "1:458159028958:web:f32b7e434459797109a04f",
  measurementId: "G-JLE5HCJSHT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
