// src/ui/EventRenderer.ts

import { Event } from '../models/Event.js';

export class EventRenderer {
  private container: HTMLElement;
  private noEventsMessage: HTMLElement;

  constructor(containerId: string, noEventsMessageId: string) {
    const container = document.getElementById(containerId);
    const noEventsMsg = document.getElementById(noEventsMessageId);
    
    if (!container) {
      throw new Error(`Container with id "${containerId}" not found`);
    }
    if (!noEventsMsg) {
      throw new Error(`No events message with id "${noEventsMessageId}" not found`);
    }

    this.container = container;
    this.noEventsMessage = noEventsMsg;
  }

  // Afficher une liste d'événements
  renderEvents(events: Event[]): void {
    this.container.innerHTML = '';

    if (events.length === 0) {
      this.noEventsMessage.style.display = 'block';
      return;
    }

    this.noEventsMessage.style.display = 'none';

    events.forEach(event => {
      const card = this.createEventCard(event);
      this.container.appendChild(card);
    });
  }

  // Créer une carte d'événement
  private createEventCard(event: Event): HTMLElement {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.dataset.eventId = event.getId().toString();

    const date = new Date(event.getDate());
    const isPast = event.isPast();
    const isFull = event.isFull();
    const remaining = event.remainingPlaces();

    card.innerHTML = `
      <div class="event-card-header">
        <h3>${this.escapeHtml(event.getTitle())}</h3>
        <span class="event-category-badge category-${event.getCategory().toLowerCase()}">${this.escapeHtml(event.getCategory())}</span>
      </div>
      <p class="event-description">${this.escapeHtml(event.getDescription())}</p>
      <div class="event-details">
        <div class="event-detail-item">
          <span class="detail-icon">📅</span>
          <span>${date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>
        <div class="event-detail-item">
          <span class="detail-icon">📍</span>
          <span>${this.escapeHtml(event.getLocation())}</span>
        </div>
        <div class="event-detail-item">
          <span class="detail-icon">👥</span>
          <span>${event.getRegisteredCount()} / ${event.getCapacity()} inscrits</span>
        </div>
      </div>
      <div class="event-status">
        ${isPast 
          ? '<span class="status-badge status-past">Terminé</span>' 
          : isFull 
            ? '<span class="status-badge status-full">Complet</span>' 
            : `<span class="status-badge status-available">${remaining} places restantes</span>`
        }
      </div>
      <button class="btn-view-details" data-event-id="${event.getId()}">Voir les détails</button>
    `;

    return card;
  }

  // Échapper le HTML pour éviter les injections XSS
  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
