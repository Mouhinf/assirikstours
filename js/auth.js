// auth.js
// Gestion de l'authentification Firebase pour l'espace administrateur

import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { auth } from "./firebase-config.js";

/**
 * Connecte un utilisateur
 * @param {string} email 
 * @param {string} password 
 */
export async function loginAdmin(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    console.error("Erreur de connexion:", error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Déconnecte l'utilisateur actuel
 */
export async function logoutAdmin() {
  try {
    await signOut(auth);
    window.location.href = 'index.html';
  } catch (error) {
    console.error("Erreur de déconnexion:", error);
  }
}

/**
 * Vérifie l'état de connexion et redirige si non autorisé
 * @param {function} callback Fonction appelée avec l'utilisateur si connecté
 */
export function checkAuth(callback) {
  onAuthStateChanged(auth, (user) => {
    if (callback) callback(user);
  });
}
