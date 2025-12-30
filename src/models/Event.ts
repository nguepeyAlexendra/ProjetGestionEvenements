// src/models/Event.ts

export type EventCategory = "Conférence" | "Sport" | "Atelier" | "Autre";

export class Event {
  private static currentId = 1;

  public id: number;
  public title: string;
  public description: string;
  public date: Date;
  public location: string;
  public category: EventCategory;
  public capacity: number;
  public registeredCount: number;

  constructor(
    title: string,
    description: string,
    date: Date,
    location: string,
    category: EventCategory,
    capacity: number,
    skipIdIncrement: boolean = false
  ) {
    if (!skipIdIncrement) {
      this.id = Event.currentId++;
    } else {
      this.id = 0; // Sera remplacé dans fromJSON
    }
    this.title = title;
    this.description = description;
    this.date = date;
    this.location = location;
    this.category = category;
    this.capacity = capacity;
    this.registeredCount = 0;
  }

  // Getters
  getId(): number {
    return this.id;
  }

  getTitle(): string {
    return this.title;
  }

  getDescription(): string {
    return this.description;
  }

  getDate(): Date {
    return this.date;
  }

  getLocation(): string {
    return this.location;
  }

  getCategory(): EventCategory {
    return this.category;
  }

  getCapacity(): number {
    return this.capacity;
  }

  getRegisteredCount(): number {
    return this.registeredCount;
  }

  // Méthodes métier
  isFull(): boolean {
    return this.registeredCount >= this.capacity;
  }

  isPast(): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const eventDate = new Date(this.date);
    eventDate.setHours(0, 0, 0, 0);
    return eventDate < today;
  }

  remainingPlaces(): number {
    return this.capacity - this.registeredCount;
  }

  incrementRegistration(): void {
    if (!this.isFull()) {
      this.registeredCount++;
    }
  }

  decrementRegistration(): void {
    if (this.registeredCount > 0) {
      this.registeredCount--;
    }
  }

  // Méthode pour la sérialisation JSON
  toJSON(): any {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      date: this.date.toISOString(),
      location: this.location,
      category: this.category,
      capacity: this.capacity,
      registeredCount: this.registeredCount
    };
  }

  // Méthode statique pour créer depuis JSON
  static fromJSON(data: any): Event {
    const event = new Event(
      data.title,
      data.description,
      new Date(data.date),
      data.location,
      data.category,
      data.capacity,
      true // Skip ID increment
    );
    event.id = data.id;
    event.registeredCount = data.registeredCount || 0;
    return event;
  }

  // Méthode statique pour initialiser le currentId depuis une liste d'événements
  static initializeCurrentId(events: Event[]): void {
    if (events.length > 0) {
      const maxId = Math.max(...events.map(e => e.id));
      Event.currentId = maxId + 1;
    }
  }
}