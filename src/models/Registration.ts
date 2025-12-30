// src/models/Registration.ts

import { User } from './User.js';
import { Event } from './Event.js';

export class Registration {
  private static currentId = 1;

  public id: number;
  public userId: number;
  public eventId: number;
  public registrationDate: Date;

  constructor(userId: number, eventId: number, skipIdIncrement: boolean = false) {
    if (!skipIdIncrement) {
      this.id = Registration.currentId++;
    } else {
      this.id = 0; // Sera remplacé dans fromJSON
    }
    this.userId = userId;
    this.eventId = eventId;
    this.registrationDate = new Date();
  }

  // Getters
  getId(): number {
    return this.id;
  }

  getUserId(): number {
    return this.userId;
  }

  getEventId(): number {
    return this.eventId;
  }

  getRegistrationDate(): Date {
    return this.registrationDate;
  }

  // Méthode pour la sérialisation JSON
  toJSON(): any {
    return {
      id: this.id,
      userId: this.userId,
      eventId: this.eventId,
      registrationDate: this.registrationDate.toISOString()
    };
  }

  // Méthode statique pour créer depuis JSON
  static fromJSON(data: any): Registration {
    const registration = new Registration(data.userId, data.eventId, true); // Skip ID increment
    registration.id = data.id;
    registration.registrationDate = new Date(data.registrationDate);
    return registration;
  }

  // Méthode statique pour initialiser le currentId depuis une liste d'inscriptions
  static initializeCurrentId(registrations: Registration[]): void {
    if (registrations.length > 0) {
      const maxId = Math.max(...registrations.map(r => r.id));
      Registration.currentId = maxId + 1;
    }
  }
}
