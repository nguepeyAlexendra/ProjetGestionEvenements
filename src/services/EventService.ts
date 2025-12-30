

import { Event, EventCategory } from '../models/Event.js';

export class EventService {
  private events: Event[] = [];
  private storageKey = 'event-app-events';

  constructor() {
    this.loadFromStorage();
  }

  // Créer un nouvel événement
  createEvent(
    title: string,
    description: string,
    date: Date,
    location: string,
    category: EventCategory,
    capacity: number
  ): Event {
    const event = new Event(title, description, date, location, category, capacity);
    this.events.push(event);
    this.saveToStorage();
    return event;
  }

  // Obtenir tous les événements
  getAllEvents(): Event[] {
    return [...this.events];
  }

  
  getEventById(id: number): Event | undefined {
    return this.events.find(event => event.getId() === id);
  }

  
  filterByCategory(category: EventCategory | ""): Event[] {
    if (!category) {
      return this.getAllEvents();
    }
    return this.events.filter(event => event.getCategory() === category);
  }

  
  filterByDate(date: Date | null): Event[] {
    if (!date) {
      return this.getAllEvents();
    }
    const filterDate = new Date(date);
    filterDate.setHours(0, 0, 0, 0);
    
    return this.events.filter(event => {
      const eventDate = new Date(event.getDate());
      eventDate.setHours(0, 0, 0, 0);
      return eventDate.getTime() === filterDate.getTime();
    });
  }

  // Filtrer les événements par catégorie et date
  filterEvents(category: EventCategory | "", date: Date | null): Event[] {
    let filtered = this.events;

    if (category) {
      filtered = filtered.filter(event => event.getCategory() === category);
    }

    if (date) {
      const filterDate = new Date(date);
      filterDate.setHours(0, 0, 0, 0);
      
      filtered = filtered.filter(event => {
        const eventDate = new Date(event.getDate());
        eventDate.setHours(0, 0, 0, 0);
        return eventDate.getTime() === filterDate.getTime();
      });
    }

    return filtered;
  }

  
  deleteEvent(id: number): boolean {
    const index = this.events.findIndex(event => event.getId() === id);
    if (index !== -1) {
      this.events.splice(index, 1);
      this.saveToStorage();
      return true;
    }
    return false;
  }

  
  private saveToStorage(): void {
    try {
      const data = this.events.map(event => event.toJSON());
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des événements:', error);
    }
  }

  
  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const data = JSON.parse(stored);
        this.events = data.map((item: any) => Event.fromJSON(item));
        
        Event.initializeCurrentId(this.events);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des événements:', error);
      this.events = [];
    }
  }

  // Mettre à jour le nombre d'inscriptions d'un événement
  updateEventRegistrationCount(eventId: number, increment: boolean): void {
    const event = this.getEventById(eventId);
    if (event) {
      if (increment) {
        event.incrementRegistration();
      } else {
        event.decrementRegistration();
      }
      this.saveToStorage();
    }
  }
}
