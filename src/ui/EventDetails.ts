// src/ui/EventDetails.ts

import { Event } from '../models/Event.js';

export class EventDetails {
  private modal: HTMLElement;
  private content: HTMLElement;
  private closeButton: HTMLElement | null;
  private registrationContainerId: string = 'registration-container';
  private onRenderRegistrationForm?: (event: Event, containerId: string, onSuccess?: () => void) => void;

  constructor(modalId: string, contentId: string) {
    const modal = document.getElementById(modalId);
    const content = document.getElementById(contentId);

    if (!modal || !content) {
      throw new Error('Modal or content element not found');
    }

    this.modal = modal;
    this.content = content;
    
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
      this.closeButton = closeBtn as HTMLElement;
      this.setupEventListeners();
    } else {
      this.closeButton = null;
    }
  }

  // Afficher les détails d'un événement
  showDetails(event: Event, onRegistrationSuccess?: () => void): void {
    const date = new Date(event.getDate());
    const isPast = event.isPast();
    const isFull = event.isFull();
    const remaining = event.remainingPlaces();

    this.content.innerHTML = `
      <div class="event-details-header">
        <h2>${this.escapeHtml(event.getTitle())}</h2>
        <span class="event-category-badge category-${event.getCategory().toLowerCase()}">${this.escapeHtml(event.getCategory())}</span>
      </div>
      
      <div class="event-details-body">
        <div class="detail-section">
          <h3>Description</h3>
          <p>${this.escapeHtml(event.getDescription())}</p>
        </div>

        <div class="detail-section">
          <h3>Informations</h3>
          <div class="detail-grid">
            <div class="detail-item">
              <span class="detail-label">📅 Date :</span>
              <span>${date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">🕐 Heure :</span>
              <span>${date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">📍 Lieu :</span>
              <span>${this.escapeHtml(event.getLocation())}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">👥 Capacité :</span>
              <span>${event.getCapacity()} personnes</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">✅ Inscrits :</span>
              <span>${event.getRegisteredCount()} personnes</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">🎫 Places restantes :</span>
              <span>${remaining} places</span>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h3>Statut</h3>
          <div class="status-info">
            ${isPast 
              ? '<span class="status-badge status-past">Cet événement est terminé</span>' 
              : isFull 
                ? '<span class="status-badge status-full">Cet événement est complet</span>' 
                : `<span class="status-badge status-available">Il reste ${remaining} places disponibles</span>`
            }
          </div>
        </div>

        <div id="${this.registrationContainerId}"></div>
      </div>
    `;

    this.modal.style.display = 'block';

    // Appeler directement le callback pour afficher le formulaire d'inscription
    // Utiliser setTimeout pour s'assurer que le DOM est bien mis à jour
    setTimeout(() => {
      if (this.onRenderRegistrationForm) {
        this.onRenderRegistrationForm(event, this.registrationContainerId, onRegistrationSuccess);
      }
    }, 10);
  }

  // Masquer la modal
  hide(): void {
    this.modal.style.display = 'none';
  }

  // Configurer les écouteurs d'événements
  private setupEventListeners(): void {
    // Fermer en cliquant sur le bouton X
    if (this.closeButton) {
      this.closeButton.addEventListener('click', () => {
        this.hide();
      });
    }

    // Fermer en cliquant en dehors de la modal
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) {
        this.hide();
      }
    });

    // Fermer avec la touche Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.style.display === 'block') {
        this.hide();
      }
    });
  }

  // Définir le callback pour rendre le formulaire d'inscription
  setRegistrationFormRenderer(callback: (event: Event, containerId: string, onSuccess?: () => void) => void): void {
    this.onRenderRegistrationForm = callback;
  }

  // Échapper le HTML
  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
