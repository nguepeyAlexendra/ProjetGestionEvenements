// src/models/User.ts

export class User {
  private static currentId = 1;

  public id: number;
  public name: string;
  public email: string;

  constructor(name: string, email: string, skipIdIncrement: boolean = false) {
    if (!skipIdIncrement) {
      this.id = User.currentId++;
    } else {
      this.id = 0; // Sera remplacé dans fromJSON
    }
    this.name = name;
    this.email = email;
  }

  // Getters
  getId(): number {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getEmail(): string {
    return this.email;
  }

  // Méthode pour la sérialisation JSON
  toJSON(): any {
    return {
      id: this.id,
      name: this.name,
      email: this.email
    };
  }

  // Méthode statique pour créer depuis JSON
  static fromJSON(data: any): User {
    const user = new User(data.name, data.email, true); // Skip ID increment
    user.id = data.id;
    return user;
  }

  // Méthode statique pour initialiser le currentId depuis une liste d'utilisateurs
  static initializeCurrentId(users: User[]): void {
    if (users.length > 0) {
      const maxId = Math.max(...users.map(u => u.id));
      User.currentId = maxId + 1;
    }
  }
}
