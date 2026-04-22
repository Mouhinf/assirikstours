// forms.js
// Gestion des soumissions de formulaires

import { saveRequest } from './firestore.js';

// Système de Toast dynamique
function showToast(message, type = 'success') {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.style.position = 'fixed';
        toastContainer.style.bottom = '30px';
        toastContainer.style.right = '30px';
        toastContainer.style.zIndex = '9999';
        toastContainer.style.display = 'flex';
        toastContainer.style.flexDirection = 'column';
        toastContainer.style.gap = '10px';
        document.body.appendChild(toastContainer);
    }
    
    const toast = document.createElement('div');
    toast.style.padding = '15px 25px';
    toast.style.borderRadius = 'var(--radius)';
    toast.style.color = '#fff';
    toast.style.fontWeight = '600';
    toast.style.fontFamily = 'var(--font-body)';
    toast.style.boxShadow = 'var(--shadow)';
    toast.style.transition = 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(50px)';
    
    if (type === 'success') {
        toast.style.backgroundColor = 'var(--gold)'; // Doré
        toast.innerHTML = `<i class="fas fa-check-circle" style="margin-right: 10px;"></i> ${message}`;
    } else {
        toast.style.backgroundColor = '#E53E3E'; // Rouge
        toast.innerHTML = `<i class="fas fa-exclamation-circle" style="margin-right: 10px;"></i> ${message}`;
    }
    
    toastContainer.appendChild(toast);
    
    // Animate in
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    });
    
    // Animate out and remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 400);
    }, 5000);
}

document.addEventListener('DOMContentLoaded', () => {
  const setupForm = (formId, collectionName) => {
    const form = document.getElementById(formId);
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Validation basique supplémentaire (email)
        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput) {
            const oldError = emailInput.parentNode.querySelector('.error-text');
            if (oldError) oldError.remove();

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
                const errorMsg = document.createElement('span');
                errorMsg.className = 'error-text';
                errorMsg.style.color = '#E53E3E';
                errorMsg.style.fontSize = '0.85rem';
                errorMsg.style.marginTop = '5px';
                errorMsg.style.display = 'block';
                errorMsg.textContent = "Veuillez entrer une adresse email valide.";
                emailInput.parentNode.appendChild(errorMsg);
                return;
            }
        }
        
        // Afficher un état de chargement
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
        submitBtn.disabled = true;

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        const result = await saveRequest(collectionName, data);

        if (result.success) {
          showToast('Demande envoyée ! Nous vous contacterons sous 24h.', 'success');
          form.reset();
        } else {
          showToast('Une erreur est survenue lors de l\'envoi. Veuillez réessayer plus tard.', 'error');
        }

        // Restaurer le bouton
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      });
    }
  };

  // Initialisation des formulaires selon la page
  setupForm('voyage-form', 'demandes_voyages');
  setupForm('immo-form', 'demandes_immobilier');
  setupForm('nettoyage-form', 'demandes_nettoiement');
  setupForm('contact-form', 'contacts');
});
