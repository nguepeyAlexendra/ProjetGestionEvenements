

import { User } from '../models/User.js';

export class UserService {
  private users: User[] = [];
  private storageKey = 'event-app-users';

  constructor() {
    this.loadFromStorage();
  }

  
  createUser(name: string, email: string): User {
    
    const existingUser = this.getUserByEmail(email);
    if (existingUser) {
      return existingUser;
    }

    const user = new User(name, email);
    this.users.push(user);
    this.saveToStorage();
    return user;
  }

  
  getAllUsers(): User[] {
    return [...this.users];
  }

  
  getUserById(id: number): User | undefined {
    return this.users.find(user => user.getId() === id);
  }

  
  getUserByEmail(email: string): User | undefined {
    return this.users.find(user => user.getEmail().toLowerCase() === email.toLowerCase());
  }

  
  private saveToStorage(): void {
    try {
      const data = this.users.map(user => user.toJSON());
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des utilisateurs:', error);
    }
  }

 
  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const data = JSON.parse(stored);
        this.users = data.map((item: any) => User.fromJSON(item));
        
        
        User.initializeCurrentId(this.users);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des utilisateurs:', error);
      this.users = [];
    }
  }
}
