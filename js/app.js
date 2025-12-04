/**
 * ShoreSquad - Interactive Beach Cleanup App
 * Main JavaScript Application File
 * 
 * Features:
 * - Modern ES6+ JavaScript
 * - Performance optimizations
 * - Accessibility features
 * - Responsive interactions
 * - Weather API integration ready
 * - Map integration ready
 */

// ===================================
// Application State Management
// ===================================

class ShoreSquadApp {
  constructor() {
    this.state = {
      events: [],
      activeFilter: 'all',
      isLoading: false,
      userLocation: null,
      weatherData: null
    };
    
    this.init();
  }
  
  async init() {
    await this.loadInitialData();
    this.setupEventListeners();
    this.setupIntersectionObserver();
    this.setupAccessibilityFeatures();
    console.log('🏖️ ShoreSquad app initialized successfully!');
  }
  
  async loadInitialData() {
    try {
      this.state.isLoading = true;
      this.updateLoadingState();
      
      // Simulate API calls - replace with real endpoints
      await Promise.all([
        this.loadEvents(),
        this.loadWeatherData(),
        this.getUserLocation()
      ]);
      
      this.state.isLoading = false;
      this.updateLoadingState();
      this.renderEvents();
    } catch (error) {
      console.error('Error loading initial data:', error);
      this.handleError('Failed to load data. Please refresh the page.');
    }
  }
  
  async loadEvents() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock event data - replace with real API call
    this.state.events = [
      {
        id: 1,
        title: "Sunset Beach Cleanup",
        location: "Santa Monica Beach, CA",
        date: new Date(Date.now() + 86400000), // Tomorrow
        time: "10:00 AM",
        attendees: 24,
        difficulty: "Easy",
        description: "Join us for a beautiful morning cleanup at Santa Monica!",
        weather: "Sunny, 72°F",
        coordinates: { lat: 34.0195, lng: -118.4912 }
      },
      {
        id: 2,
        title: "Malibu Coastal Cleanup",
        location: "Malibu Pier, CA",
        date: new Date(Date.now() + 172800000), // Day after tomorrow
        time: "8:00 AM",
        attendees: 18,
        difficulty: "Moderate",
        description: "Help us clean the beautiful Malibu coastline!",
        weather: "Partly cloudy, 68°F",
        coordinates: { lat: 34.0259, lng: -118.6805 }
      },
      {
        id: 3,
        title: "Venice Beach Squad Up",
        location: "Venice Beach, CA",
        date: new Date(Date.now() + 604800000), // Next week
        time: "2:00 PM",
        attendees: 42,
        difficulty: "Easy",
        description: "Weekend vibes with the Venice crew!",
        weather: "Sunny, 75°F",
        coordinates: { lat: 33.9850, lng: -118.4695 }
      }
    ];
  }
  
  async loadWeatherData() {
    // Placeholder for weather API integration
    // Example: OpenWeatherMap, WeatherAPI, etc.
    this.state.weatherData = {
      current: {
        temp: 72,
        condition: "Sunny",
        windSpeed: 8,
        humidity: 65
      }
    };
  }
  
  async getUserLocation() {
    if ('geolocation' in navigator) {
      try {
        const position = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });
        
        this.state.userLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
      } catch (error) {
        console.log('Location access denied or unavailable');
      }
    }
  }
  
  setupEventListeners() {
    // Navigation
    this.setupNavigation();
    
    // Hero actions
    this.setupHeroActions();
    
    // Event filters
    this.setupEventFilters();
    
    // Scroll effects
    this.setupScrollEffects();
    
    // Keyboard navigation
    this.setupKeyboardNavigation();
  }
  
  setupNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        this.animateHamburger(navToggle, !isExpanded);
      });
    }
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Close mobile menu
          if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            this.animateHamburger(navToggle, false);
          }
        }
      });
    });
  }
  
  animateHamburger(toggle, isOpen) {
    const lines = toggle.querySelectorAll('.hamburger');
    
    if (isOpen) {
      lines[0].style.transform = 'rotate(45deg) translateY(8px)';
      lines[1].style.opacity = '0';
      lines[2].style.transform = 'rotate(-45deg) translateY(-8px)';
    } else {
      lines[0].style.transform = 'none';
      lines[1].style.opacity = '1';
      lines[2].style.transform = 'none';
    }
  }
  
  setupHeroActions() {
    const joinCleanupBtn = document.getElementById('join-cleanup');
    const createEventBtn = document.getElementById('create-event');
    
    joinCleanupBtn?.addEventListener('click', () => {
      this.handleJoinCleanup();
    });
    
    createEventBtn?.addEventListener('click', () => {
      this.handleCreateEvent();
    });
  }
  
  setupEventFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        this.setActiveFilter(filter);
        this.filterEvents(filter);
        
        // Update active state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }
  
  setupScrollEffects() {
    let lastScrollY = window.scrollY;
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Header hide/show on scroll
      if (header) {
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          header.style.transform = 'translateY(-100%)';
        } else {
          header.style.transform = 'translateY(0)';
        }
      }
      
      lastScrollY = currentScrollY;
    };
    
    // Throttle scroll event
    let scrollTimeout;
    window.addEventListener('scroll', () => {
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      
      scrollTimeout = setTimeout(handleScroll, 10);
    });
  }
  
  setupKeyboardNavigation() {
    // Enhanced keyboard navigation for accessibility
    document.addEventListener('keydown', (e) => {
      // ESC key to close mobile menu
      if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        const navToggle = document.querySelector('.nav-toggle');
        
        if (navMenu?.classList.contains('active')) {
          navMenu.classList.remove('active');
          navToggle?.setAttribute('aria-expanded', 'false');
          this.animateHamburger(navToggle, false);
        }
      }
    });
  }
  
  setupIntersectionObserver() {
    // Animate elements on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .impact-stat');
    animatedElements.forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });
  }
  
  setupAccessibilityFeatures() {
    // Enhanced focus management
    this.setupFocusTrapping();
    
    // Announce dynamic content changes to screen readers
    this.setupAriaLiveRegions();
    
    // Prefers reduced motion support
    this.respectReducedMotion();
  }
  
  setupFocusTrapping() {
    // Focus trapping for mobile menu
    const navMenu = document.querySelector('.nav-menu');
    const focusableElements = navMenu?.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex="0"]'
    );
    
    if (focusableElements && focusableElements.length) {
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      
      navMenu.addEventListener('keydown', (e) => {
        if (e.key === 'Tab' && navMenu.classList.contains('active')) {
          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              e.preventDefault();
              lastElement.focus();
            }
          } else {
            if (document.activeElement === lastElement) {
              e.preventDefault();
              firstElement.focus();
            }
          }
        }
      });
    }
  }
  
  setupAriaLiveRegions() {
    // Create live region for dynamic announcements
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.style.cssText = `
      position: absolute;
      left: -10000px;
      width: 1px;
      height: 1px;
      overflow: hidden;
    `;
    document.body.appendChild(liveRegion);
    
    this.liveRegion = liveRegion;
  }
  
  respectReducedMotion() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
      // Disable animations for users who prefer reduced motion
      document.documentElement.style.setProperty('--transition-fast', '0ms');
      document.documentElement.style.setProperty('--transition-normal', '0ms');
      document.documentElement.style.setProperty('--transition-slow', '0ms');
    }
  }
  
  // Event Management
  setActiveFilter(filter) {
    this.state.activeFilter = filter;
  }
  
  filterEvents(filter) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    const monthFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
    
    let filteredEvents = [...this.state.events];
    
    switch (filter) {
      case 'today':
        filteredEvents = this.state.events.filter(event => {
          const eventDate = new Date(event.date);
          return eventDate.toDateString() === today.toDateString();
        });
        break;
      case 'week':
        filteredEvents = this.state.events.filter(event => {
          const eventDate = new Date(event.date);
          return eventDate >= today && eventDate <= weekFromNow;
        });
        break;
      case 'month':
        filteredEvents = this.state.events.filter(event => {
          const eventDate = new Date(event.date);
          return eventDate >= today && eventDate <= monthFromNow;
        });
        break;
      default:
        // 'all' - no filtering
        break;
    }
    
    this.renderFilteredEvents(filteredEvents);
    this.announceToScreenReader(`Showing ${filteredEvents.length} events for ${filter}`);
  }
  
  renderEvents() {
    this.renderFilteredEvents(this.state.events);
  }
  
  renderFilteredEvents(events) {
    const container = document.getElementById('events-container');
    
    if (!container) return;
    
    if (events.length === 0) {
      container.innerHTML = `
        <div class="no-events">
          <div class="no-events-icon">🌊</div>
          <h3>No events found</h3>
          <p>Check back soon for new cleanup opportunities!</p>
          <button class="btn btn-primary" onclick="app.handleCreateEvent()">
            Create Your Own Event
          </button>
        </div>
      `;
      return;
    }
    
    const eventsHTML = events.map(event => this.createEventCard(event)).join('');
    container.innerHTML = eventsHTML;
    
    // Add event listeners to new cards
    this.attachEventCardListeners();
  }
  
  createEventCard(event) {
    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
    
    return `
      <article class="event-card" data-event-id="${event.id}">
        <div class="event-header">
          <div class="event-date">
            <span class="date-text">${formattedDate}</span>
            <span class="time-text">${event.time}</span>
          </div>
          <div class="event-difficulty ${event.difficulty.toLowerCase()}">${event.difficulty}</div>
        </div>
        
        <div class="event-content">
          <h3 class="event-title">${event.title}</h3>
          <p class="event-location">📍 ${event.location}</p>
          <p class="event-description">${event.description}</p>
          
          <div class="event-details">
            <div class="event-weather">🌤️ ${event.weather}</div>
            <div class="event-attendees">👥 ${event.attendees} joined</div>
          </div>
        </div>
        
        <div class="event-actions">
          <button class="btn btn-primary join-event-btn" 
                  data-event-id="${event.id}"
                  aria-label="Join ${event.title}">
            Join Event
          </button>
          <button class="btn-icon share-event-btn" 
                  data-event-id="${event.id}"
                  aria-label="Share ${event.title}">
            📤
          </button>
        </div>
      </article>
    `;
  }
  
  attachEventCardListeners() {
    // Join event buttons
    document.querySelectorAll('.join-event-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const eventId = parseInt(e.target.dataset.eventId);
        this.handleJoinEvent(eventId);
      });
    });
    
    // Share event buttons
    document.querySelectorAll('.share-event-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const eventId = parseInt(e.target.dataset.eventId);
        this.handleShareEvent(eventId);
      });
    });
  }
  
  updateLoadingState() {
    const loadingElement = document.getElementById('events-loading');
    
    if (loadingElement) {
      loadingElement.style.display = this.state.isLoading ? 'flex' : 'none';
    }
  }
  
  // Event Handlers
  handleJoinCleanup() {
    // Scroll to events section
    document.getElementById('events')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
    
    this.announceToScreenReader('Viewing available cleanup events');
  }
  
  handleCreateEvent() {
    // Placeholder for create event functionality
    this.showNotification('Create Event feature coming soon! 🚀', 'info');
  }
  
  handleJoinEvent(eventId) {
    const event = this.state.events.find(e => e.id === eventId);
    
    if (event) {
      // Simulate joining event
      event.attendees += 1;
      this.renderEvents();
      this.showNotification(`You've joined "${event.title}"! 🎉`, 'success');
      this.announceToScreenReader(`Successfully joined ${event.title}`);
    }
  }
  
  handleShareEvent(eventId) {
    const event = this.state.events.find(e => e.id === eventId);
    
    if (event && navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href
      }).catch(err => console.log('Error sharing:', err));
    } else {
      // Fallback: copy to clipboard
      const shareText = `Check out this beach cleanup: ${event?.title} at ${event?.location}`;
      navigator.clipboard.writeText(shareText).then(() => {
        this.showNotification('Event details copied to clipboard! 📋', 'info');
      });
    }
  }
  
  // Utility Methods
  announceToScreenReader(message) {
    if (this.liveRegion) {
      this.liveRegion.textContent = message;
    }
  }
  
  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <span class="notification-message">${message}</span>
      <button class="notification-close" aria-label="Close notification">×</button>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      this.removeNotification(notification);
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
      this.removeNotification(notification);
    });
    
    // Announce to screen readers
    this.announceToScreenReader(message);
  }
  
  removeNotification(notification) {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    
    setTimeout(() => {
      notification.remove();
    }, 300);
  }
  
  handleError(message) {
    console.error(message);
    this.showNotification(message, 'error');
  }
}

// ===================================
// Performance Optimizations
// ===================================

// Debounce function for performance
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function for scroll events
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// ===================================
// Additional CSS for Notifications
// ===================================

// Inject notification styles
const notificationStyles = `
  .notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--neutral-white);
    color: var(--neutral-dark);
    padding: var(--spacing-md) var(--spacing-lg);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-xl);
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    z-index: var(--z-tooltip);
    transition: all 0.3s ease;
    max-width: 400px;
    border-left: 4px solid var(--primary-teal);
  }
  
  .notification-success {
    border-left-color: #10b981;
  }
  
  .notification-error {
    border-left-color: #ef4444;
  }
  
  .notification-info {
    border-left-color: var(--primary-teal);
  }
  
  .notification-close {
    background: none;
    border: none;
    font-size: 1.25rem;
    cursor: pointer;
    color: var(--neutral-gray);
    transition: color var(--transition-fast);
  }
  
  .notification-close:hover {
    color: var(--neutral-dark);
  }
  
  .no-events {
    grid-column: 1 / -1;
    text-align: center;
    padding: var(--spacing-3xl);
    color: var(--neutral-gray);
  }
  
  .no-events-icon {
    font-size: 4rem;
    margin-bottom: var(--spacing-lg);
  }
  
  .event-card {
    background: var(--neutral-white);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-md);
    overflow: hidden;
    transition: all var(--transition-normal);
    border: 1px solid rgba(0, 0, 0, 0.05);
  }
  
  .event-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-xl);
  }
  
  .event-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--spacing-lg);
    background: var(--gradient-ocean);
    color: var(--neutral-white);
  }
  
  .event-date {
    text-align: center;
  }
  
  .date-text {
    display: block;
    font-weight: 700;
    font-size: 1.1rem;
  }
  
  .time-text {
    display: block;
    opacity: 0.9;
    font-size: 0.9rem;
  }
  
  .event-difficulty {
    padding: var(--spacing-xs) var(--spacing-sm);
    border-radius: var(--radius-full);
    font-size: 0.875rem;
    font-weight: 600;
    background: rgba(255, 255, 255, 0.2);
  }
  
  .event-content {
    padding: var(--spacing-lg);
  }
  
  .event-title {
    margin-bottom: var(--spacing-sm);
    color: var(--primary-blue);
  }
  
  .event-location,
  .event-description {
    margin-bottom: var(--spacing-md);
    color: var(--neutral-gray);
  }
  
  .event-details {
    display: flex;
    gap: var(--spacing-lg);
    margin-bottom: var(--spacing-lg);
    font-size: 0.875rem;
    color: var(--neutral-gray);
  }
  
  .event-actions {
    padding: var(--spacing-lg);
    padding-top: 0;
    display: flex;
    gap: var(--spacing-md);
    align-items: center;
  }
  
  .btn-icon {
    background: none;
    border: 2px solid var(--primary-teal);
    color: var(--primary-teal);
    width: 44px;
    height: 44px;
    border-radius: var(--radius-lg);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all var(--transition-fast);
    font-size: 1.25rem;
  }
  
  .btn-icon:hover {
    background: var(--primary-teal);
    color: var(--neutral-white);
  }
  
  @media (max-width: 768px) {
    .notification {
      left: 20px;
      right: 20px;
      max-width: none;
    }
    
    .event-actions {
      flex-direction: column;
      gap: var(--spacing-sm);
    }
    
    .btn {
      width: 100%;
    }
  }
`;

// Inject styles into document
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// ===================================
// Application Initialization
// ===================================

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize the app
  window.app = new ShoreSquadApp();
  
  // Add global error handling
  window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    if (window.app) {
      window.app.handleError('Something went wrong. Please try again.');
    }
  });
  
  // Add unhandled promise rejection handling
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    if (window.app) {
      window.app.handleError('Network error. Please check your connection.');
    }
  });
});

// ===================================
// Service Worker Registration
// ===================================

// Register service worker for offline functionality (if available)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ShoreSquadApp;
}