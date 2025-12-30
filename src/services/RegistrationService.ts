

import { Registration } from '../models/Registration.js';
import { EventService } from './EventService.js';

export class RegistrationService {
  private registrations: Registration[] = [];
  private storageKey = 'event-app-registrations';
  private eventService: EventService;

  constructor(eventService: EventService) {
    this.eventService = eventService;
    this.loadFromStorage();
  }

  // S'inscrire à un événement (avec validation)
  registerUser(eventId: number, userId: number): { success: boolean; message: string } {
    // Vérifier si l'utilisateur est déjà inscrit
    if (this.isUserRegistered(eventId, userId)) {
      return {
        success: false,
        message: 'Vous êtes déjà inscrit à cet événement'
      };
    }

    
    const event = this.eventService.getEventById(eventId);
    if (!event) {
      return {
        success: false,
        message: 'Événement introuvable'
      };
    }

    
    if (event.isPast()) {
      return {
        success: false,
        message: 'Cet événement est déjà terminé'
      };
    }

    // Vérifier si l'événement est complet
    if (event.isFull()) {
      return {
        success: false,
        message: 'Cet événement est complet'
      };
    }

    // Créer l'inscription
    const registration = new Registration(userId, eventId);
    this.registrations.push(registration);
    
    // Mettre à jour le nombre d'inscriptions de l'événement
    this.eventService.updateEventRegistrationCount(eventId, true);
    
    this.saveToStorage();
    
    return {
      success: true,
      message: 'Inscription réussie'
    };
  }

  
  unregisterUser(eventId: number, userId: number): boolean {
    const index = this.registrations.findIndex(
      reg => reg.getEventId() === eventId && reg.getUserId() === userId
    );

    if (index !== -1) {
      this.registrations.splice(index, 1);
      this.eventService.updateEventRegistrationCount(eventId, false);
      this.saveToStorage();
      return true;
    }

    return false;
  }

  
  isUserRegistered(eventId: number, userId: number): boolean {
    return this.registrations.some(
      reg => reg.getEventId() === eventId && reg.getUserId() === userId
    );
  }

  
  getRegistrationsByEvent(eventId: number): Registration[] {
    return this.registrations.filter(reg => reg.getEventId() === eventId);
  }

  
  getRegistrationsByUser(userId: number): Registration[] {
    return this.registrations.filter(reg => reg.getUserId() === userId);
  }

  
  getAllRegistrations(): Registration[] {
    return [...this.registrations];
  }

  
  private saveToStorage(): void {
    try {
      const data = this.registrations.map(reg => reg.toJSON());
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des inscriptions:', error);
    }
  }

  
  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const data = JSON.parse(stored);
        this.registrations = data.map((item: any) => Registration.fromJSON(item));
        
        Registration.initializeCurrentId(this.registrations);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des inscriptions:', error);
      this.registrations = [];
    }
  }
}
