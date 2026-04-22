// firestore.js
// Utilitaires pour lire/écrire dans Firestore

import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { db } from "./firebase-config.js";

/**
 * Enregistre une nouvelle demande dans une collection spécifique
 * @param {string} collectionName Nom de la collection (demandes_voyages, demandes_immobilier, etc.)
 * @param {object} data Données du formulaire
 */
export async function saveRequest(collectionName, data) {
  try {
    const docRef = await addDoc(collection(db, collectionName), {
      ...data,
      statut: 'nouveau',
      date: serverTimestamp()
    });
    console.log("Document écrit avec l'ID: ", docRef.id);
    return { success: true, id: docRef.id };
  } catch (e) {
    console.error("Erreur lors de l'ajout du document: ", e);
    return { success: false, error: e };
  }
}

/**
 * Récupère toutes les demandes d'une collection
 * @param {string} collectionName Nom de la collection
 */
export async function getRequests(collectionName) {
  try {
    const q = query(collection(db, collectionName), orderBy("date", "desc"));
    const querySnapshot = await getDocs(q);
    const requests = [];
    querySnapshot.forEach((doc) => {
      requests.push({ id: doc.id, ...doc.data() });
    });
    return requests;
  } catch (e) {
    console.error("Erreur lors de la récupération des données: ", e);
    return [];
  }
}
