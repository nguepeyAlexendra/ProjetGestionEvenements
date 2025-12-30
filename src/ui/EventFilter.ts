// src/ui/EventFilter.ts

import { Event, EventCategory } from '../models/Event.js';

export class EventFilter {
  private categorySelect: HTMLSelectElement;
  private dateInput: HTMLInputElement;
  private clearButton: HTMLButtonElement | null;

  constructor(categorySelectId: string, dateInputId: string, clearButtonId?: string) {
    const categorySelect = document.getElementById(categorySelectId) as HTMLSelectElement;
    const dateInput = document.getElementById(dateInputId) as HTMLInputElement;

    if (!categorySelect || !dateInput) {
      throw new Error('Filter elements not found');
    }

    this.categorySelect = categorySelect;
    this.dateInput = dateInput;

    if (clearButtonId) {
      const clearBtn = document.getElementById(clearButtonId) as HTMLButtonElement;
      if (clearBtn) {
        this.clearButton = clearBtn;
        this.clearButton.addEventListener('click', () => this.clearFilters());
      } else {
        this.clearButton = null;
      }
    } else {
      this.clearButton = null;
    }
  }

  // Obtenir les valeurs de filtrage
  getFilterValues(): { category: EventCategory | ""; date: Date | null } {
    const category = this.categorySelect.value as EventCategory | "";
    const dateValue = this.dateInput.value;
    const date = dateValue ? new Date(dateValue) : null;

    return { category, date };
  }

  // Effacer les filtres
  clearFilters(): void {
    this.categorySelect.value = '';
    this.dateInput.value = '';
  }

  // Ajouter un écouteur d'événement pour les changements
  onFilterChange(callback: (category: EventCategory | "", date: Date | null) => void): void {
    this.categorySelect.addEventListener('change', () => {
      const values = this.getFilterValues();
      callback(values.category, values.date);
    });

    this.dateInput.addEventListener('change', () => {
      const values = this.getFilterValues();
      callback(values.category, values.date);
    });
  }
}
