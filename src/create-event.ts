

import { EventService } from './services/EventService.js';
import { EventCategory } from './models/Event.js';


const eventService = new EventService();


const eventForm = document.getElementById('event-form') as HTMLFormElement;
const formMessage = document.getElementById('form-message') as HTMLElement;

if (!eventForm) {
  throw new Error('Event form not found');
}


const dateInput = document.getElementById('date') as HTMLInputElement;
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}


eventForm.addEventListener('submit', (e) => {
  e.preventDefault();

  
  const title = (document.getElementById('title') as HTMLInputElement).value.trim();
  const description = (document.getElementById('description') as HTMLTextAreaElement).value.trim();
  const dateValue = (document.getElementById('date') as HTMLInputElement).value;
  const location = (document.getElementById('location') as HTMLInputElement).value.trim();
  const category = (document.getElementById('category') as HTMLSelectElement).value as EventCategory;
  const capacity = parseInt((document.getElementById('capacity') as HTMLInputElement).value);

  
  if (!title || !description || !dateValue || !location || !category || !capacity) {
    showMessage('Veuillez remplir tous les champs obligatoires.', 'error');
    return;
  }

  if (capacity < 1) {
    showMessage('La capacité doit être d\'au moins 1 personne.', 'error');
    return;
  }

  const date = new Date(dateValue);
  if (isNaN(date.getTime())) {
    showMessage('Date invalide.', 'error');
    return;
  }

  
  try {
    const newEvent = eventService.createEvent(
      title,
      description,
      date,
      location,
      category,
      capacity
    );

    showMessage(`Événement "${newEvent.getTitle()}" créé avec succès !`, 'success');

    
    setTimeout(() => {
      
      const fullUrl = window.location.href;
      const pagesIndex = fullUrl.lastIndexOf('/pages/');
      if (pagesIndex !== -1) {
       
        const baseUrl = fullUrl.substring(0, pagesIndex);
        window.location.href = baseUrl + '/index.html';
      } else {
        
        window.location.href = window.location.origin + '/index.html';
      }
    }, 2000);

  } catch (error) {
    showMessage('Une erreur est survenue lors de la création de l\'événement.', 'error');
    console.error(error);
  }
});


function showMessage(message: string, type: 'success' | 'error'): void {
  if (!formMessage) return;

  formMessage.textContent = message;
  formMessage.className = `form-message form-message-${type}`;
  formMessage.style.display = 'block';

  
  if (type === 'error') {
    setTimeout(() => {
      formMessage.style.display = 'none';
    }, 5000);
  }
}
