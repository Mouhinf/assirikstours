// admin.js
// Logique du dashboard administrateur

import { checkAuth, logoutAdmin, loginAdmin } from './auth.js';
import { getRequests } from './firestore.js';

document.addEventListener('DOMContentLoaded', () => {
  // Vérifie si l'utilisateur est sur la page admin
  if (!window.location.pathname.includes('admin.html')) return;

  const dashboardContent = document.getElementById('dashboard-content');
  const logoutBtn = document.getElementById('logout-btn');
  const loginSection = document.getElementById('login-section');
  const adminApp = document.getElementById('admin-app');
  const loginForm = document.getElementById('login-form');

  if (logoutBtn) {
    logoutBtn.addEventListener('click', logoutAdmin);
  }

  // Vérifier l'authentification
  checkAuth(async (user) => {
    if (user) {
      // Utilisateur connecté
      loginSection.style.display = 'none';
      adminApp.style.display = 'block';
      document.getElementById('admin-user-email').textContent = user.email;
      await loadDashboardData();
    } else {
      // Utilisateur non connecté
      loginSection.style.display = 'block';
      adminApp.style.display = 'none';
    }
  });

  // Gérer la soumission du formulaire de connexion
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('admin-email').value;
      const password = document.getElementById('admin-password').value;
      const errorEl = document.getElementById('login-error');
      
      const submitBtn = loginForm.querySelector('button');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Connexion...';
      submitBtn.disabled = true;

      const res = await loginAdmin(email, password);
      
      if (!res.success) {
        errorEl.textContent = "Identifiants incorrects ou compte inexistant.";
        errorEl.style.display = 'block';
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  }

  async function loadDashboardData() {
    dashboardContent.innerHTML = '<p>Chargement des données...</p>';
    
    try {
      // Charger les données en parallèle
      const [voyages, immo, nettoiement, contacts] = await Promise.all([
        getRequests('demandes_voyages'),
        getRequests('demandes_immobilier'),
        getRequests('demandes_nettoiement'),
        getRequests('contacts')
      ]);

      renderTable('Voyages', voyages);
      renderTable('Immobilier', immo);
      renderTable('Nettoiement (ATN)', nettoiement);
      renderTable('Messages Contacts', contacts);

    } catch (e) {
      dashboardContent.innerHTML = '<p style="color:red;">Erreur lors du chargement des données.</p>';
    }
  }

  function renderTable(title, data) {
    if (data.length === 0) return;

    const section = document.createElement('div');
    section.className = 'admin-section';
    
    let html = `<h3>${title} (${data.length})</h3>
                <div style="overflow-x:auto;">
                <table border="1" width="100%" cellspacing="0" cellpadding="10">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Nom</th>
                      <th>Email</th>
                      <th>Téléphone</th>
                      <th>Détails</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>`;
    
    data.forEach(item => {
      const dateStr = item.date ? new Date(item.date.toDate()).toLocaleDateString() : 'N/A';
      // Extraire quelques détails spécifiques selon le type
      let details = item.message || '';
      if(item.destination) details = `Dest: ${item.destination} | ${details}`;
      if(item.typeService) details = `Type: ${item.typeService} | ${details}`;

      html += `<tr>
                <td>${dateStr}</td>
                <td>${item.nom}</td>
                <td>${item.email}</td>
                <td>${item.telephone}</td>
                <td>${details}</td>
                <td><strong>${item.statut}</strong></td>
               </tr>`;
    });

    html += `</tbody></table></div><br/>`;
    section.innerHTML = html;
    
    // Si c'est le premier tableau, on vide le "Chargement..."
    if (dashboardContent.innerHTML.includes('Chargement')) {
      dashboardContent.innerHTML = '';
    }
    
    dashboardContent.appendChild(section);
  }
});
