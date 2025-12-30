// src/ui/RegistrationForm.ts

import { UserService } from '../services/UserService.js';
import { RegistrationService } from '../services/RegistrationService.js';
import { Event } from '../models/Event.js';

export class RegistrationForm {
  private userService: UserService;
  private registrationService: RegistrationService;
  private currentEventId: number | null = null;

  constructor(userService: UserService, registrationService: RegistrationService) {
    this.userService = userService;
    this.registrationService = registrationService;
  }

  // Créer et afficher le formulaire d'inscription
  render(event: Event, containerId: string, onSuccess?: () => void): void {
    const container = document.getElementById(containerId);
    if (!container) {
      throw new Error(`Container with id "${containerId}" not found`);
    }

    this.currentEventId = event.getId();
    const isPast = event.isPast();
    const isFull = event.isFull();

    const formHTML = `
      <div class="registration-section">
        <h3>S'inscrire à cet événement</h3>
        ${isPast || isFull 
          ? `<div class="registration-blocked">
              <p class="blocked-message">
                ${isPast ? '⚠️ Cet événement est déjà terminé. Les inscriptions ne sont plus possibles.' : '⚠️ Cet événement est complet. Aucune place disponible.'}
              </p>
            </div>`
          : `<form id="registration-form" class="registration-form">
              <div class="form-group">
                <label for="user-name">Nom complet *</label>
                <input type="text" id="user-name" name="user-name" placeholder="Ex: Jean Dupont" required>
              </div>
              <div class="form-group">
                <label for="user-email">Email institutionnel *</label>
                <input type="email" id="user-email" name="user-email" placeholder="Ex: jean.dupont@univ.fr" required>
                <small class="form-hint">Utilisez votre email académique ou institutionnel</small>
              </div>
              <button type="submit" class="btn-register">S'inscrire</button>
              <div id="registration-message" class="registration-message"></div>
            </form>`
        }
      </div>
    `;

    container.innerHTML = formHTML;

    if (!isPast && !isFull) {
      this.attachFormListener(event, onSuccess);
    }
  }

  // Attacher les écouteurs d'événements au formulaire
  private attachFormListener(event: Event, onSuccess?: () => void): void {
    const form = document.getElementById('registration-form') as HTMLFormElement;
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit(event, onSuccess);
    });
  }

  // Gérer la soumission du formulaire
  private handleSubmit(event: Event, onSuccess?: () => void): void {
    const nameInput = document.getElementById('user-name') as HTMLInputElement;
    const emailInput = document.getElementById('user-email') as HTMLInputElement;
    const messageDiv = document.getElementById('registration-message');

    if (!nameInput || !emailInput || !messageDiv) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    // Validation des champs
    if (!name || !email) {
      this.showMessage('Veuillez remplir tous les champs obligatoires.', 'error', messageDiv);
      return;
    }

    // Validation de l'email (format basique)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.showMessage('Veuillez entrer une adresse email valide.', 'error', messageDiv);
      return;
    }

    // Créer ou récupérer l'utilisateur
    const user = this.userService.createUser(name, email);

    // S'inscrire à l'événement
    const result = this.registrationService.registerUser(event.getId(), user.getId());

    const form = document.getElementById('registration-form') as HTMLFormElement;
    if (!form) return;

    if (result.success) {
      this.showMessage(result.message, 'success', messageDiv);
      // Réinitialiser le formulaire
      form.reset();
      
      // Appeler le callback de succès pour rafraîchir l'affichage
      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 1500);
      }
    } else {
      this.showMessage(result.message, 'error', messageDiv);
    }
  }

  // Afficher un message
  private showMessage(message: string, type: 'success' | 'error', container: HTMLElement): void {
    container.textContent = message;
    container.className = `registration-message registration-message-${type}`;
    container.style.display = 'block';

    // Masquer le message après 5 secondes
    setTimeout(() => {
      container.style.display = 'none';
    }, 5000);
  }
}
