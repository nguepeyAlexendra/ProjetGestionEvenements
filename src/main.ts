


import { EventService } from './services/EventService.js';
import { UserService } from './services/UserService.js';
import { RegistrationService } from './services/RegistrationService.js';
import { EventRenderer } from './ui/EventRenderer.js';
import { EventDetails } from './ui/EventDetails.js';
import { EventFilter } from './ui/EventFilter.js';
import { RegistrationForm } from './ui/RegistrationForm.js';


const eventService = new EventService();
const userService = new UserService();
const registrationService = new RegistrationService(eventService);


const eventRenderer = new EventRenderer('events-container', 'no-events-message');
const eventDetails = new EventDetails('event-details-modal', 'event-details-content');
const eventFilter = new EventFilter('filter-category', 'filter-date', 'clear-filters');
const registrationForm = new RegistrationForm(userService, registrationService);


eventDetails.setRegistrationFormRenderer((event, containerId, onSuccess) => {
  registrationForm.render(event, containerId, () => {
    
    const updatedEvent = eventService.getEventById(event.getId());
    if (updatedEvent) {
      eventDetails.showDetails(updatedEvent, refreshDisplay);
    }
    if (onSuccess) {
      onSuccess();
    }
  });
});


function refreshDisplay(): void {
 
  const { category, date } = eventFilter.getFilterValues();
  if (category || date) {
    displayFilteredEvents();
  } else {
    displayEvents();
  }
}


function displayEvents(): void {
  const events = eventService.getAllEvents();
  eventRenderer.renderEvents(events);
  attachEventListeners();
}


function displayFilteredEvents(): void {
  const { category, date } = eventFilter.getFilterValues();
  const filteredEvents = eventService.filterEvents(category, date);
  eventRenderer.renderEvents(filteredEvents);
  attachEventListeners();
}


function attachEventListeners(): void {
  const viewDetailsButtons = document.querySelectorAll('.btn-view-details');
  viewDetailsButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const eventId = parseInt((e.target as HTMLElement).dataset.eventId || '0');
      const event = eventService.getEventById(eventId);
      if (event) {
        
        const updatedEvent = eventService.getEventById(eventId);
        if (updatedEvent) {
          eventDetails.showDetails(updatedEvent, refreshDisplay);
        }
      }
    });
  });
}


eventFilter.onFilterChange(() => {
  displayFilteredEvents();
});


displayEvents();