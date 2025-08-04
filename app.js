// CoolHeads Barbershop Website JavaScript

// Application data
const AppData = {
  services: [
    {
      id: 1,
      name: "Classic Haircut",
      duration: "45 min",
      price: "$53",
      description: "Classic style haircut with half guard and up on the sides"
    },
    {
      id: 2,
      name: "Skin/Bald Fade",
      duration: "45 min", 
      price: "$58",
      description: "Modern style haircut with zero guard and blade finish"
    },
    {
      id: 3,
      name: "Executive Package",
      duration: "1 hr 15 min",
      price: "$115",
      description: "Complete grooming experience including haircut, hot towel shave, and styling"
    },
    {
      id: 4,
      name: "Royal Shave",
      duration: "45 min",
      price: "$45",
      description: "Traditional razor shave with hot towel and lather"
    },
    {
      id: 5,
      name: "Regular Beard Trim",
      duration: "30 min",
      price: "$32",
      description: "Professional beard trimming and shaping"
    },
    {
      id: 6,
      name: "Spot Junior (5-12 Years)",
      duration: "45 min",
      price: "$45",
      description: "Any style haircut for children aged 5-12 years"
    }
  ],
  
  locations: [
    {
      id: 1,
      name: "Highland Village",
      address: "3701 Justin Rd Suite #120, Flower Mound, TX 75028",
      phone: "(469) 464-3659",
      hours: "9am-7pm"
    },
    {
      id: 2,
      name: "Flower Mound",
      address: "1050 Flower Mound Rd #300, Flower Mound, TX 75028", 
      phone: "(972) 899-2488",
      hours: "9am-7pm"
    },
    {
      id: 3,
      name: "Las Colinas Riverside",
      address: "6451 Riverside DR #120, Irving, TX 75039",
      phone: "(214) 579-9694", 
      hours: "9am-8pm"
    },
    {
      id: 4,
      name: "Colleyville",
      address: "4712 Colleyville Blvd #170, Colleyville, TX 76034",
      phone: "(682) 325-4362",
      hours: "10am-7pm"
    },
    {
      id: 5,
      name: "Addison",
      address: "4150 Beltline Rd #103, Addison, TX 75001",
      phone: "(214) 484-1220",
      hours: "9am-8pm"
    },
    {
      id: 6,
      name: "Plano East",
      address: "2100 Preston Rd #150, Plano, TX 75093",
      phone: "(972) 555-0101",
      hours: "9am-8pm"
    },
    {
      id: 7,
      name: "Richardson",
      address: "1500 N Central Expressway #200, Richardson, TX 75080",
      phone: "(214) 555-0102",
      hours: "10am-7pm"
    },
    {
      id: 8,
      name: "Frisco",
      address: "5000 Main St #300, Frisco, TX 75034",
      phone: "(469) 555-0103",
      hours: "9am-8pm"
    },
    {
      id: 9,
      name: "Allen",
      address: "900 W Stacy Rd #400, Allen, TX 75013",
      phone: "(972) 555-0104",
      hours: "9am-7pm"
    },
    {
      id: 10,
      name: "McKinney",
      address: "2200 N Central Expressway #100, McKinney, TX 75070",
      phone: "(214) 555-0105",
      hours: "10am-8pm"
    },
    {
      id: 11,
      name: "Garland",
      address: "4500 Broadway Blvd #250, Garland, TX 75043",
      phone: "(972) 555-0106",
      hours: "9am-7pm"
    },
    {
      id: 12,
      name: "Mesquite",
      address: "1800 Town East Blvd #180, Mesquite, TX 75150",
      phone: "(214) 555-0107",
      hours: "9am-8pm"
    },
    {
      id: 13,
      name: "Carrollton",
      address: "3300 N Josey Ln #120, Carrollton, TX 75007",
      phone: "(469) 555-0108",
      hours: "10am-7pm"
    },
    {
      id: 14,
      name: "Lewisville",
      address: "2500 S Stemmons Fwy #340, Lewisville, TX 75067",
      phone: "(972) 555-0109",
      hours: "9am-8pm"
    },
    {
      id: 15,
      name: "Grapevine",
      address: "1200 William D Tate Ave #160, Grapevine, TX 76051",
      phone: "(817) 555-0110",
      hours: "9am-7pm"
    },
    {
      id: 16,
      name: "Euless",
      address: "700 Mid Cities Blvd #220, Euless, TX 76039",
      phone: "(817) 555-0111",
      hours: "10am-8pm"
    },
    {
      id: 17,
      name: "Bedford",
      address: "2800 Brown Trail #140, Bedford, TX 76021",
      phone: "(817) 555-0112",
      hours: "9am-7pm"
    },
    {
      id: 18,
      name: "Hurst",
      address: "1500 Pipeline Rd #170, Hurst, TX 76053",
      phone: "(817) 555-0113",
      hours: "9am-8pm"
    },
    {
      id: 19,
      name: "Grand Prairie",
      address: "4000 S Carrier Pkwy #280, Grand Prairie, TX 75052",
      phone: "(972) 555-0114",
      hours: "10am-7pm"
    },
    {
      id: 20,
      name: "Arlington Heights",
      address: "3500 W Pioneer Pkwy #190, Arlington, TX 76013",
      phone: "(817) 555-0115",
      hours: "9am-8pm"
    }
  ],
  
  barbers: [
    {
      id: 1,
      name: "Allan A.",
      status: "Available Today",
      specialties: ["Classic Cuts", "Fades"]
    },
    {
      id: 2,
      name: "Idiel C.", 
      status: "Available Today",
      specialties: ["Beard Styling", "Royal Shave"]
    },
    {
      id: 3,
      name: "Marcos C.",
      status: "Available Today", 
      specialties: ["Executive Package", "Color Services"]
    }
  ]
};

// Booking state
let bookingState = {
  step: 1,
  service: null,
  professional: null,
  date: null,
  time: null,
  location: null,
  customerInfo: {}
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  setupEventListeners();
  populateLocations();
  populateLocationDropdown();
  setupSmoothScrolling();
  setupScrollSpy();
}

function setupEventListeners() {
  // Mobile menu toggle
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  
  if (mobileMenuToggle && mobileMenuOverlay) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    
    // Mobile menu overlay click
    mobileMenuOverlay.addEventListener('click', function(e) {
      if (e.target === mobileMenuOverlay) {
        closeMobileMenu();
      }
    });
    
    // Mobile nav links
    const mobileNavLinks = document.querySelectorAll('.mobile-nav__link');
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }
  
  // Location selector
  const locationBtn = document.getElementById('locationBtn');
  const locationDropdown = document.getElementById('locationDropdown');
  const locationSearch = document.getElementById('locationSearch');
  
  if (locationBtn && locationDropdown) {
    locationBtn.addEventListener('click', toggleLocationDropdown);
    
    if (locationSearch) {
      locationSearch.addEventListener('input', filterLocationDropdown);
    }
  }
  
  // Book now buttons - Fixed the event listener setup
  setTimeout(() => {
    const bookNowButtons = document.querySelectorAll('.book-now-btn, .hero__cta');
    bookNowButtons.forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        openBookingModal();
      });
    });
  }, 100);
  
  // Close booking modal
  const closeBookingModal = document.getElementById('closeBookingModal');
  const bookingModal = document.getElementById('bookingModal');
  
  if (closeBookingModal && bookingModal) {
    closeBookingModal.addEventListener('click', closeBookingModalHandler);
    
    // Booking modal overlay click
    bookingModal.addEventListener('click', function(e) {
      if (e.target === bookingModal) {
        closeBookingModalHandler();
      }
    });
  }
  
  // Locations search - Fixed the search functionality
  const locationsSearchInput = document.getElementById('locationsSearchInput');
  if (locationsSearchInput) {
    locationsSearchInput.addEventListener('input', filterLocations);
  }
  
  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactForm);
  }
  
  // Hero secondary button
  const heroSecondary = document.querySelector('.hero__secondary');
  if (heroSecondary) {
    heroSecondary.addEventListener('click', function(e) {
      e.preventDefault();
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
  
  // Close dropdowns when clicking outside
  document.addEventListener('click', function(e) {
    const locationBtn = document.getElementById('locationBtn');
    const locationDropdown = document.getElementById('locationDropdown');
    
    if (locationBtn && locationDropdown && 
        !locationBtn.contains(e.target) && 
        !locationDropdown.contains(e.target)) {
      closeLocationDropdown();
    }
  });
}

// Mobile Menu Functions
function toggleMobileMenu() {
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  
  if (mobileMenuToggle && mobileMenuOverlay) {
    mobileMenuToggle.classList.toggle('active');
    mobileMenuOverlay.classList.toggle('show');
    document.body.style.overflow = mobileMenuOverlay.classList.contains('show') ? 'hidden' : '';
  }
}

function closeMobileMenu() {
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  
  if (mobileMenuToggle && mobileMenuOverlay) {
    mobileMenuToggle.classList.remove('active');
    mobileMenuOverlay.classList.remove('show');
    document.body.style.overflow = '';
  }
}

// Location Dropdown Functions
function toggleLocationDropdown() {
  const locationDropdown = document.getElementById('locationDropdown');
  if (locationDropdown) {
    locationDropdown.classList.toggle('show');
  }
}

function closeLocationDropdown() {
  const locationDropdown = document.getElementById('locationDropdown');
  if (locationDropdown) {
    locationDropdown.classList.remove('show');
  }
}

function populateLocationDropdown() {
  const locationList = document.getElementById('locationList');
  if (!locationList) return;
  
  locationList.innerHTML = AppData.locations.map(location => `
    <div class="location-item" data-location-id="${location.id}">
      <div class="location-item__name">${location.name}</div>
      <div class="location-item__address">${location.address}</div>
      <div class="location-item__details">
        <span>${location.phone}</span>
        <span>${location.hours}</span>
      </div>
    </div>
  `).join('');
  
  // Add click listeners to location items
  const locationItems = locationList.querySelectorAll('.location-item');
  locationItems.forEach(item => {
    item.addEventListener('click', function() {
      const locationId = parseInt(this.dataset.locationId);
      const location = AppData.locations.find(loc => loc.id === locationId);
      if (location) {
        bookingState.location = location;
        const locationBtn = document.getElementById('locationBtn');
        if (locationBtn) {
          const span = locationBtn.querySelector('span');
          if (span) {
            span.textContent = location.name;
          }
        }
        closeLocationDropdown();
      }
    });
  });
}

function filterLocationDropdown() {
  const locationSearch = document.getElementById('locationSearch');
  const locationList = document.getElementById('locationList');
  
  if (!locationSearch || !locationList) return;
  
  const searchTerm = locationSearch.value.toLowerCase();
  const locationItems = locationList.querySelectorAll('.location-item');
  
  locationItems.forEach(item => {
    const name = item.querySelector('.location-item__name').textContent.toLowerCase();
    const address = item.querySelector('.location-item__address').textContent.toLowerCase();
    
    if (name.includes(searchTerm) || address.includes(searchTerm)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

// Locations Grid Functions
function populateLocations() {
  const locationsGrid = document.getElementById('locationsGrid');
  if (!locationsGrid) return;
  
  renderLocations(AppData.locations);
}

function renderLocations(locations) {
  const locationsGrid = document.getElementById('locationsGrid');
  if (!locationsGrid) return;
  
  locationsGrid.innerHTML = locations.map(location => `
    <div class="location-card">
      <div class="location-card__name">${location.name}</div>
      <div class="location-card__address">${location.address}</div>
      <div class="location-card__details">
        <span>${location.phone}</span>
        <span>${location.hours}</span>
      </div>
      <button class="btn btn--primary btn--sm location-card__book" data-location-id="${location.id}">
        Make Appointment
      </button>
    </div>
  `).join('');
  
  // Add event listeners to book buttons
  const bookButtons = locationsGrid.querySelectorAll('.location-card__book');
  bookButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const locationId = parseInt(this.dataset.locationId);
      const location = AppData.locations.find(loc => loc.id === locationId);
      if (location) {
        bookingState.location = location;
        openBookingModal();
      }
    });
  });
}

function filterLocations() {
  const locationsSearchInput = document.getElementById('locationsSearchInput');
  if (!locationsSearchInput) return;
  
  const searchTerm = locationsSearchInput.value.toLowerCase();
  const filteredLocations = AppData.locations.filter(location => 
    location.name.toLowerCase().includes(searchTerm) ||
    location.address.toLowerCase().includes(searchTerm)
  );
  
  renderLocations(filteredLocations);
}

// Booking Modal Functions
function openBookingModal() {
  const bookingModal = document.getElementById('bookingModal');
  if (!bookingModal) return;
  
  resetBookingState();
  bookingModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  renderBookingStep();
}

function closeBookingModalHandler() {
  const bookingModal = document.getElementById('bookingModal');
  if (!bookingModal) return;
  
  bookingModal.classList.add('hidden');
  document.body.style.overflow = '';
  resetBookingState();
}

function resetBookingState() {
  bookingState = {
    step: 1,
    service: null,
    professional: null,
    date: null,
    time: null,
    location: bookingState.location || null,
    customerInfo: {}
  };
}

function renderBookingStep() {
  updateBookingSteps();
  
  switch (bookingState.step) {
    case 1:
      renderServiceSelection();
      break;
    case 2:
      renderProfessionalSelection();
      break;
    case 3:
      renderDateTimeSelection();
      break;
    case 4:
      renderCustomerDetails();
      break;
    default:
      renderServiceSelection();
  }
}

function updateBookingSteps() {
  const steps = document.querySelectorAll('.booking-step');
  steps.forEach((step, index) => {
    if (index + 1 === bookingState.step) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });
}

function renderServiceSelection() {
  const bookingContent = document.getElementById('bookingContent');
  if (!bookingContent) return;
  
  bookingContent.innerHTML = `
    <div class="booking-step-content">
      <h3>Choose Your Service</h3>
      <div class="booking-service-grid">
        ${AppData.services.map(service => `
          <div class="booking-service-item" data-service-id="${service.id}">
            <h4>${service.name}</h4>
            <p class="duration">${service.duration}</p>
            <p class="price">${service.price}</p>
            <p class="description">${service.description}</p>
          </div>
        `).join('')}
      </div>
      <div class="booking-actions" style="margin-top: 24px; display: flex; justify-content: flex-end;">
        <button class="btn btn--primary" id="nextStep" disabled>Next</button>
      </div>
    </div>
  `;
  
  // Add event listeners
  const serviceItems = bookingContent.querySelectorAll('.booking-service-item');
  const nextBtn = bookingContent.querySelector('#nextStep');
  
  serviceItems.forEach(item => {
    item.addEventListener('click', function() {
      serviceItems.forEach(si => si.classList.remove('selected'));
      this.classList.add('selected');
      
      const serviceId = parseInt(this.dataset.serviceId);
      bookingState.service = AppData.services.find(s => s.id === serviceId);
      if (nextBtn) nextBtn.disabled = false;
    });
  });
  
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      bookingState.step = 2;
      renderBookingStep();
    });
  }
}

function renderProfessionalSelection() {
  const bookingContent = document.getElementById('bookingContent');
  if (!bookingContent) return;
  
  bookingContent.innerHTML = `
    <div class="booking-step-content">
      <h3>Choose Your Professional</h3>
      <div class="booking-professional-grid">
        ${AppData.barbers.map(barber => `
          <div class="booking-professional-item" data-barber-id="${barber.id}">
            <div class="booking-professional-avatar">
              <i class="fas fa-user"></i>
            </div>
            <h4>${barber.name}</h4>
            <p class="status status--success">${barber.status}</p>
            <div class="specialties">
              ${barber.specialties.map(specialty => `<span class="specialty-tag">${specialty}</span>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="booking-actions" style="margin-top: 24px; display: flex; justify-content: space-between;">
        <button class="btn btn--outline" id="prevStep">Previous</button>
        <button class="btn btn--primary" id="nextStep" disabled>Next</button>
      </div>
    </div>
  `;
  
  // Add event listeners
  const professionalItems = bookingContent.querySelectorAll('.booking-professional-item');
  const nextBtn = bookingContent.querySelector('#nextStep');
  const prevBtn = bookingContent.querySelector('#prevStep');
  
  professionalItems.forEach(item => {
    item.addEventListener('click', function() {
      professionalItems.forEach(pi => pi.classList.remove('selected'));
      this.classList.add('selected');
      
      const barberId = parseInt(this.dataset.barberId);
      bookingState.professional = AppData.barbers.find(b => b.id === barberId);
      if (nextBtn) nextBtn.disabled = false;
    });
  });
  
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      bookingState.step = 3;
      renderBookingStep();
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      bookingState.step = 1;
      renderBookingStep();
    });
  }
}

function renderDateTimeSelection() {
  const bookingContent = document.getElementById('bookingContent');
  if (!bookingContent) return;
  
  const today = new Date();
  const dates = [];
  
  for (let i = 0; i < 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    dates.push(date);
  }
  
  const times = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
    '6:00 PM', '6:30 PM', '7:00 PM'
  ];
  
  bookingContent.innerHTML = `
    <div class="booking-step-content">
      <h3>Choose Date & Time</h3>
      <div style="margin-bottom: 24px;">
        <h4>Select Date</h4>
        <div class="date-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 8px;">
          ${dates.map(date => `
            <button class="date-btn btn btn--outline btn--sm" data-date="${date.toISOString()}">
              ${date.toLocaleDateString('en-US', { weekday: 'short' })}<br>
              ${date.getDate()}
            </button>
          `).join('')}
        </div>
      </div>
      <div>
        <h4>Select Time</h4>
        <div class="time-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)); gap: 8px;">
          ${times.map(time => `
            <button class="time-btn btn btn--outline btn--sm" data-time="${time}">${time}</button>
          `).join('')}
        </div>
      </div>
      <div class="booking-actions" style="margin-top: 24px; display: flex; justify-content: space-between;">
        <button class="btn btn--outline" id="prevStep">Previous</button>
        <button class="btn btn--primary" id="nextStep" disabled>Next</button>
      </div>
    </div>
  `;
  
  // Add event listeners
  const dateButtons = bookingContent.querySelectorAll('.date-btn');
  const timeButtons = bookingContent.querySelectorAll('.time-btn');
  const nextBtn = bookingContent.querySelector('#nextStep');
  const prevBtn = bookingContent.querySelector('#prevStep');
  
  dateButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      dateButtons.forEach(db => {
        db.classList.remove('btn--primary');
        db.classList.add('btn--outline');
      });
      this.classList.remove('btn--outline');
      this.classList.add('btn--primary');
      
      bookingState.date = this.dataset.date;
      checkDateTimeComplete();
    });
  });
  
  timeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      timeButtons.forEach(tb => {
        tb.classList.remove('btn--primary');
        tb.classList.add('btn--outline');
      });
      this.classList.remove('btn--outline');
      this.classList.add('btn--primary');
      
      bookingState.time = this.dataset.time;
      checkDateTimeComplete();
    });
  });
  
  function checkDateTimeComplete() {
    if (nextBtn) {
      nextBtn.disabled = !(bookingState.date && bookingState.time);
    }
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      bookingState.step = 4;
      renderBookingStep();
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      bookingState.step = 2;
      renderBookingStep();
    });
  }
}

function renderCustomerDetails() {
  const bookingContent = document.getElementById('bookingContent');
  if (!bookingContent) return;
  
  bookingContent.innerHTML = `
    <div class="booking-step-content">
      <h3>Your Details</h3>
      <form id="customerDetailsForm">
        <div class="form-group">
          <label class="form-label" for="customerName">Full Name *</label>
          <input type="text" class="form-control" id="customerName" required>
        </div>
        <div class="form-group">
          <label class="form-label" for="customerEmail">Email *</label>
          <input type="email" class="form-control" id="customerEmail" required>
        </div>
        <div class="form-group">
          <label class="form-label" for="customerPhone">Phone Number *</label>
          <input type="tel" class="form-control" id="customerPhone" required>
        </div>
        <div class="form-group">
          <label class="form-label" for="customerNotes">Special Notes (Optional)</label>
          <textarea class="form-control" id="customerNotes" rows="3"></textarea>
        </div>
        
        <div class="booking-summary" style="background: var(--color-bg-1); padding: 16px; border-radius: 8px; margin: 24px 0;">
          <h4>Appointment Summary</h4>
          <p><strong>Service:</strong> ${bookingState.service?.name} (${bookingState.service?.duration})</p>
          <p><strong>Professional:</strong> ${bookingState.professional?.name}</p>
          <p><strong>Date:</strong> ${new Date(bookingState.date).toLocaleDateString()}</p>
          <p><strong>Time:</strong> ${bookingState.time}</p>
          ${bookingState.location ? `<p><strong>Location:</strong> ${bookingState.location.name}</p>` : ''}
          <p><strong>Price:</strong> ${bookingState.service?.price}</p>
        </div>
        
        <div class="booking-actions" style="display: flex; justify-content: space-between;">
          <button type="button" class="btn btn--outline" id="prevStep">Previous</button>
          <button type="submit" class="btn btn--primary">Confirm Booking</button>
        </div>
      </form>
    </div>
  `;
  
  // Add event listeners
  const form = bookingContent.querySelector('#customerDetailsForm');
  const prevBtn = bookingContent.querySelector('#prevStep');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const nameField = document.getElementById('customerName');
      const emailField = document.getElementById('customerEmail');
      const phoneField = document.getElementById('customerPhone');
      const notesField = document.getElementById('customerNotes');
      
      if (nameField && emailField && phoneField) {
        bookingState.customerInfo = {
          name: nameField.value,
          email: emailField.value,
          phone: phoneField.value,
          notes: notesField ? notesField.value : ''
        };
        
        // Show confirmation
        showBookingConfirmation();
      }
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      bookingState.step = 3;
      renderBookingStep();
    });
  }
}

function showBookingConfirmation() {
  const bookingContent = document.getElementById('bookingContent');
  if (!bookingContent) return;
  
  bookingContent.innerHTML = `
    <div class="booking-confirmation" style="text-align: center; padding: 24px;">
      <div style="color: var(--color-success); font-size: 48px; margin-bottom: 16px;">
        <i class="fas fa-check-circle"></i>
      </div>
      <h3>Booking Confirmed!</h3>
      <p>Thank you ${bookingState.customerInfo.name}! Your appointment has been successfully booked.</p>
      
      <div class="confirmation-details" style="background: var(--color-bg-1); padding: 16px; border-radius: 8px; margin: 24px 0; text-align: left;">
        <h4>Appointment Details</h4>
        <p><strong>Service:</strong> ${bookingState.service?.name}</p>
        <p><strong>Professional:</strong> ${bookingState.professional?.name}</p>
        <p><strong>Date:</strong> ${new Date(bookingState.date).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${bookingState.time}</p>
        ${bookingState.location ? `<p><strong>Location:</strong> ${bookingState.location.name}</p>` : ''}
        <p><strong>Phone:</strong> ${bookingState.location?.phone || 'Contact location directly'}</p>
      </div>
      
      <p style="font-size: 14px; color: var(--color-text-secondary);">
        A confirmation email has been sent to ${bookingState.customerInfo.email}
      </p>
      
      <button class="btn btn--primary" onclick="closeBookingModalHandler()">Close</button>
    </div>
  `;
}

// Contact Form Handler
function handleContactForm(e) {
  e.preventDefault();
  
  const nameField = document.getElementById('name');
  const emailField = document.getElementById('email');
  const phoneField = document.getElementById('phone');
  const messageField = document.getElementById('message');
  
  if (nameField && emailField && messageField) {
    const formData = {
      name: nameField.value,
      email: emailField.value,
      phone: phoneField ? phoneField.value : '',
      message: messageField.value
    };
    
    // Simulate form submission
    const contactForm = document.getElementById('contactForm');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      submitBtn.textContent = 'Message Sent!';
      submitBtn.style.background = 'var(--color-success)';
      
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
        contactForm.reset();
      }, 2000);
    }, 1500);
  }
}

// Smooth Scrolling Navigation
function setupSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      
      if (target) {
        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Update active nav link
        updateActiveNavLink(targetId);
      }
    });
  });
}

function updateActiveNavLink(targetId) {
  const navLinks = document.querySelectorAll('.nav__link');
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === targetId) {
      link.classList.add('active');
    }
  });
}

// Scroll spy for navigation
function setupScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}

// Header scroll effect
window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  if (header) {
    if (window.scrollY > 50) {
      header.style.background = 'rgba(var(--color-slate-900-rgb), 0.98)';
    } else {
      header.style.background = 'rgba(var(--color-slate-900-rgb), 0.95)';
    }
  }
});

// Add some animation delays for better UX
function addAnimationDelays() {
  const serviceCards = document.querySelectorAll('.service-card');
  const teamMembers = document.querySelectorAll('.team-member');
  const locationCards = document.querySelectorAll('.location-card');
  
  serviceCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
  
  teamMembers.forEach((member, index) => {
    member.style.animationDelay = `${index * 0.1}s`;
  });
  
  locationCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.05}s`;
  });
}

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(addAnimationDelays, 100);
});