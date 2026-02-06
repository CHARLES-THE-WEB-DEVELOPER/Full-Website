// ============================================
// HOSPITAL WEBSITE - MAIN JAVASCRIPT
// ============================================

// ============================================
// 1. MOBILE MENU TOGGLE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger) {
    hamburger.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }
});

// ============================================
// 2. ACTIVE NAV LINK ON SCROLL
// ============================================

window.addEventListener('scroll', function() {
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    
    if (section) {
      const sectionTop = section.offsetTop - 100;
      const sectionBottom = sectionTop + section.offsetHeight;
      const scrollPosition = window.scrollY;

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
});

// ============================================
// 3. FORM VALIDATION
// ============================================

function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;

  let isValid = true;
  const inputs = form.querySelectorAll('input, textarea, select');

  inputs.forEach(input => {
    if (input.hasAttribute('required') && !input.value.trim()) {
      input.style.borderColor = 'var(--danger-color)';
      isValid = false;
    } else if (input.type === 'email' && input.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        input.style.borderColor = 'var(--danger-color)';
        isValid = false;
      } else {
        input.style.borderColor = '';
      }
    } else if (input.type === 'tel' && input.value) {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(input.value.replace(/\D/g, ''))) {
        input.style.borderColor = 'var(--danger-color)';
        isValid = false;
      } else {
        input.style.borderColor = '';
      }
    } else {
      input.style.borderColor = '';
    }
  });

  return isValid;
}

// ============================================
// 4. APPOINTMENT BOOKING
// ============================================

function submitAppointmentForm() {
  if (validateForm('appointmentForm')) {
    const formData = new FormData(document.getElementById('appointmentForm'));
    const data = Object.fromEntries(formData);
    
    // Simulate booking confirmation
    alert(`Appointment booked successfully for ${data.patientName} on ${data.appointmentDate} at ${data.appointmentTime}`);
    
    // Clear form
    document.getElementById('appointmentForm').reset();
    return false;
  }
  return false;
}

// ============================================
// 5. SEARCH FUNCTIONALITY
// ============================================

function searchDoctors(query) {
  const searchInput = query.toLowerCase();
  const doctorCards = document.querySelectorAll('.doctor-card');

  doctorCards.forEach(card => {
    const name = card.querySelector('.doctor-name')?.textContent.toLowerCase() || '';
    const specialty = card.querySelector('.doctor-specialty')?.textContent.toLowerCase() || '';

    if (name.includes(searchInput) || specialty.includes(searchInput)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Add search input listener
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('doctorSearch');
  if (searchInput) {
    searchInput.addEventListener('keyup', function(e) {
      searchDoctors(e.target.value);
    });
  }
});

// ============================================
// 6. DEPARTMENT FILTER
// ============================================

function filterDepartments(category) {
  const cards = document.querySelectorAll('.department-card');

  cards.forEach(card => {
    if (category === 'all' || card.getAttribute('data-category') === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });

  // Update active button
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-filter') === category) {
      btn.classList.add('active');
    }
  });
}

// ============================================
// 7. APPOINTMENT CALENDAR
// ============================================

function generateCalendar(month, year) {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  let firstDay = new Date(year, month, 1).getDay();
  let daysInMonth = new Date(year, month + 1, 0).getDate();
  let calendar = '<div class="calendar-grid">';

  // Day headers
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  dayNames.forEach(day => {
    calendar += `<div class="calendar-day-header">${day}</div>`;
  });

  // Empty cells
  for (let i = 0; i < firstDay; i++) {
    calendar += '<div class="calendar-empty"></div>';
  }

  // Day cells
  for (let day = 1; day <= daysInMonth; day++) {
    const today = new Date();
    const isDisabled = new Date(year, month, day) < today ? 'disabled' : '';
    calendar += `<div class="calendar-day ${isDisabled}" onclick="selectDate(${day}, ${month}, ${year})">${day}</div>`;
  }

  calendar += '</div>';
  return calendar;
}

function selectDate(day, month, year) {
  const date = new Date(year, month, day);
  const dateString = date.toISOString().split('T')[0];
  const dateInput = document.getElementById('appointmentDate');
  if (dateInput) {
    dateInput.value = dateString;
  }
}

// ============================================
// 8. NEWSLETTER SUBSCRIPTION
// ============================================

function subscribeNewsletter() {
  const emailInput = document.getElementById('newsletterEmail');
  if (!emailInput) return false;

  const email = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address');
    return false;
  }

  alert(`Thank you for subscribing! Check your email at ${email} for confirmation.`);
  emailInput.value = '';
  return false;
}

// ============================================
// 9. AMBULANCE REQUEST
// ============================================

function requestAmbulance() {
  if (validateForm('ambulanceForm')) {
    const formData = new FormData(document.getElementById('ambulanceForm'));
    const data = Object.fromEntries(formData);
    
    alert(`Ambulance requested! 
Driver Name: ${data.driverName}
Location: ${data.location}
Estimated arrival: 5-10 minutes
Reference: AMB-${Math.floor(Math.random() * 10000)}`);
    
    document.getElementById('ambulanceForm').reset();
    return false;
  }
  return false;
}

// ============================================
// 10. SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ============================================
// 11. LAZY LOADING IMAGES
// ============================================

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// ============================================
// 12. ACCORDIONS
// ============================================

function toggleAccordion(accordionId) {
  const accordion = document.getElementById(accordionId);
  if (!accordion) return;

  const isOpen = accordion.classList.contains('open');
  
  // Close all other accordions
  document.querySelectorAll('.accordion.open').forEach(acc => {
    if (acc.id !== accordionId) {
      acc.classList.remove('open');
      acc.querySelector('.accordion-content').style.maxHeight = '0';
    }
  });

  // Toggle current accordion
  if (isOpen) {
    accordion.classList.remove('open');
    accordion.querySelector('.accordion-content').style.maxHeight = '0';
  } else {
    accordion.classList.add('open');
    const content = accordion.querySelector('.accordion-content');
    content.style.maxHeight = content.scrollHeight + 'px';
  }
}

// ============================================
// 13. NOTIFICATIONS / TOAST MESSAGES
// ============================================

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 5px;
    background-color: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
    color: white;
    font-weight: 600;
    z-index: 1000;
    animation: slideIn 0.3s ease-in-out;
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-in-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ============================================
// 14. MODAL WINDOWS
// ============================================

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal')) {
    e.target.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});

// ============================================
// 15. ANIMATIONS & SCROLL EFFECTS
// ============================================

const animateOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      animateOnScroll.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  animateOnScroll.observe(el);
});

// ============================================
// 16. INITIALIZE PAGE
// ============================================

// ============================================
// 17. AUTH (LOGIN / SIGNUP) VALIDATION
// ============================================

function passwordStrengthIndicator(password, indicatorEl) {
  if (!indicatorEl) return;
  let strength = 0;
  if (password.length >= 8) strength += 1;
  if (/[A-Z]/.test(password)) strength += 1;
  if (/[0-9]/.test(password)) strength += 1;
  if (/[^A-Za-z0-9]/.test(password)) strength += 1;

  const width = (strength / 4) * 100;
  const bar = indicatorEl.querySelector('i');
  if (bar) bar.style.width = width + '%';
}

function validateLoginForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;
  const email = form.querySelector('input[type="email"]');
  const password = form.querySelector('input[type="password"]');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !password) return false;
  if (!emailRegex.test(email.value.trim())) {
    showNotification('Please enter a valid email', 'error');
    email.focus();
    return false;
  }
  if (password.value.trim().length < 6) {
    showNotification('Password must be at least 6 characters', 'error');
    password.focus();
    return false;
  }

  // Simulate verification success
  showNotification('Login successful (demo)', 'success');
  closeModal(form.closest('.modal')?.id || 'loginModal');
  form.reset();
  return false;
}

function validateSignupForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;
  const email = form.querySelector('input[type="email"]');
  const password = form.querySelector('#signupPassword');
  const confirm = form.querySelector('#signupConfirm');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.value.trim())) {
    showNotification('Please enter a valid email', 'error');
    email.focus();
    return false;
  }

  if (password.value.length < 8) {
    showNotification('Password must be at least 8 characters', 'error');
    password.focus();
    return false;
  }

  if (password.value !== confirm.value) {
    showNotification('Passwords do not match', 'error');
    confirm.focus();
    return false;
  }

  // Simulate sending verification email
  showNotification('Account created. Verification email sent (demo).', 'success');
  closeModal('signupModal');
  form.reset();
  return false;
}

// Wire password strength indicator
document.addEventListener('input', function(e) {
  if (e.target && e.target.id === 'signupPassword') {
    const indicator = document.querySelector('#signupPasswordStrength');
    passwordStrengthIndicator(e.target.value, indicator);
  }
});

// ============================================
// 18. CONTACT PANEL HANDLING
// ============================================

function toggleContactPanel() {
  const panel = document.querySelector('.contact-panel');
  if (!panel) return;
  panel.classList.toggle('open');
}

function submitContactPanelForm(e) {
  e.preventDefault();
  const form = document.getElementById('contactPanelForm');
  if (!form) return false;
  if (validateForm('contactPanelForm')) {
    const data = Object.fromEntries(new FormData(form));
    // Demo: mark as received and show notification
    showNotification('Thank you! Your message has been received.', 'success');
    form.reset();
    // Here you could POST to backend for assessment
    return false;
  }
  return false;
}

// Attach contact panel handlers
document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.querySelector('.contact-toggle');
  if (toggle) toggle.addEventListener('click', toggleContactPanel);

  const contactForm = document.getElementById('contactPanelForm');
  if (contactForm) contactForm.addEventListener('submit', submitContactPanelForm);
});

console.log('Hospital Website Script Loaded Successfully');
