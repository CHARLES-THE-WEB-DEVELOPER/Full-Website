# CareHealth Hospital Website

A comprehensive, modern, and professional hospital website built with HTML, CSS, and JavaScript. Fully responsive, accessible, and feature-rich for healthcare providers.

## Features

### 1. Homepage

- Welcoming hero banner with call-to-action buttons
- Quick statistics (years of service, doctors, patients, emergency availability)
- Mission statement with 4 core pillars
- Featured departments showcase
- Featured doctors section
- "Why Choose Us" section with key benefits
- Patient testimonials with star ratings
- Newsletter subscription

### 2. About Us Page

- Hospital history and journey timeline
- Vision and mission statements
- Core values with icons
- Leadership team profiles with contact info
- Accreditations and certifications
- Key statistics and achievements

### 3. Departments & Services

- 9 medical departments with detailed descriptions:
  - Cardiology
  - Pediatrics
  - General Surgery
  - Maternity & OB/GYN
  - Radiology & Imaging
  - Neurology
  - Orthopedics
  - Dermatology
  - Internal Medicine
- Department cards with services and "Learn More" links

### 4. Doctors & Staff Directory

- Searchable doctor profiles (6+ doctors)
- Filter by specialty
- Doctor details: name, specialty, qualifications, experience
- Contact information
- Direct "Book Now" buttons
- "View Profile" links for detailed information

### 5. Online Appointment Booking System

- Comprehensive booking form with patient details
- Department selection dropdown
- Doctor selection (optional)
- Date picker with calendar
- Time slot selection (9 AM to 4 PM)
- Symptoms and medical history fields
- Patient login section for existing patients
- FAQ accordion about appointment process
- Confirmation system

### 6. Emergency Services

- 24/7 emergency hotline display
- Emergency room location
- Ambulance request form with:
  - Patient and location details
  - Emergency type selection
  - Description field
  - Request confirmation
- Emergency preparedness guide (cardiac, stroke, allergies, trauma, bleeding, choking)
- Emergency facilities listing

### 7. Patient Resources

- Insurance & Billing information
- Medical Records requests
- Downloadable forms (PDF):
  - Patient Intake Form
  - Medical History Form
  - Consent Form
  - Emergency Contact Form
  - Advanced Directive
- Health & Wellness resources
- Comprehensive FAQ section

### 8. Blog/Health Articles

- 6 featured health articles with categories:
  - Heart Health
  - Immunization Schedules
  - Nutrition Tips
  - Mental Health
  - Exercise Benefits
  - Sleep Quality
- Article cards with publish date and author
- Newsletter subscription CTA

### 9. News & Events

- Latest hospital news and updates
- Upcoming events calendar with dates and registration buttons
- Medical camps, health awareness programs, community outreach
- Recruitment drives

### 10. Careers Page

- "Why Work at CareHealth" benefits section
- 5+ current job openings with details:
  - Position titles
  - Department
  - Experience requirements
  - Full descriptions
- Internship opportunities:
  - Medical Interns
  - Nursing Interns
  - Research Interns
  - Administrative Interns
- Online application form with file upload
- Experience level selectors

### 11. Footer

- Company information and social media links
- Quick links navigation
- Contact information
- Newsletter subscription form
- Privacy Policy, Terms of Service links
- Copyright information

## Design Features

### Color Scheme

- **Primary**: #0066cc (Professional Blue)
- **Secondary**: #00a651 (Healing Green)
- **Tertiary**: #f39200 (Alert Orange)
- **Dark**: #1a1a1a (Text)
- **Light**: #f8f9fa (Background)
- **White**: #ffffff (Pure White)

### Responsive Design

- Mobile-first approach
- Breakpoints at 768px and 480px
- Hamburger menu for mobile navigation
- Flexible grid layout (1-4 columns based on screen)
- Touch-friendly buttons and forms
- Optimized images and icons

### Accessibility Features

- Semantic HTML5 structure
- ARIA labels and roles
- High contrast ratios (WCAG AA compliant)
- Keyboard navigation support
- Form labels and placeholders
- Alt text for images
- Proper heading hierarchy

### Performance Optimizations

- Lazy loading for images
- Minimal external dependencies
- Font Awesome CDN for icons
- Smooth scrolling
- Optimized CSS with variables
- Efficient JavaScript with event delegation

## File Structure

```
Hospital Website/
├── index.html                 # Homepage
├── assets/
│   ├── css/
│   │   └── styles.css        # Main stylesheet
│   ├── js/
│   │   └── main.js           # JavaScript functionality
│   └── images/               # Image assets
└── pages/
    ├── about.html            # About Us
    ├── appointments.html     # Appointment Booking
    ├── blog.html             # Health Articles
    ├── careers.html          # Careers & Jobs
    ├── departments.html      # Medical Departments
    ├── doctors.html          # Doctors Directory
    ├── emergency.html        # Emergency Services
    ├── news.html             # News & Events
    └── patient-resources.html # Patient Resources
```

## Key JavaScript Functions

### 1. Mobile Menu Toggle

- Hamburger menu functionality
- Close on link click
- Smooth transitions

### 2. Active Navigation Link

- Highlights nav link based on scroll position
- Updates on page navigation

### 3. Form Validation

- Email, phone, and text field validation
- Required field checks
- Custom error styling

### 4. Appointment Booking

- Date/time selection
- Form submission with confirmation
- Automatic form reset

### 5. Search & Filter

- Real-time doctor search by name/specialty
- Department filtering
- Dynamic display updates

### 6. Accordion/Collapsible Sections

- Toggle accordion panels
- Smooth height animations
- Multiple accordion support

### 7. Newsletter Subscription

- Email validation
- Subscription confirmation
- Success notifications

### 8. Ambulance Request

- Emergency form handling
- Confirmation with reference number
- Auto-generated ambulance ID

### 9. Notifications/Toast Messages

- Toast message display
- Auto-dismiss after 3 seconds
- Slide animation effects

### 10. Smooth Scrolling

- Anchor link smooth scroll
- Browser scroll-behavior support

## CSS Features

### Utility Classes

- Text alignment: `.text-center`, `.text-left`, `.text-right`
- Text colors: `.text-primary`, `.text-secondary`, `.text-danger`
- Background colors: `.bg-primary`, `.bg-secondary`, `.bg-light`
- Margin: `.mt-1` to `.mt-5`, `.mb-1` to `.mb-5`
- Padding: `.p-1` to `.p-4`
- Flexbox: `.flex`, `.flex-center`, `.flex-between`
- Gaps: `.gap-1` to `.gap-4`

### Component Styles

- Responsive cards with hover effects
- Styled buttons with multiple variants
- Professional form inputs
- Hero sections with gradients
- Section headers with dividers
- Testimonial cards with borders
- Doctor profile cards
- Alert boxes (info, success, warning, danger)

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Change Colors

Edit CSS variables in `assets/css/styles.css`:

```css
:root {
  --primary-color: #0066cc;
  --secondary-color: #00a651;
  /* ... */
}
```

### Add Department Pages

Create files in `pages/departments/`:

- `cardiology.html`
- `pediatrics.html`
- etc.

### Update Hospital Information

Replace in all files:

- Hospital name: "CareHealth" → Your Hospital Name
- Phone: "+1 (234) 567-8900" → Your Phone
- Address: "123 Medical Center Blvd" → Your Address
- Email: "info@carehealth.com" → Your Email

## Features Implemented

✅ 11 Complete Pages
✅ Responsive Mobile Design
✅ Appointment Booking System
✅ Doctor Directory with Search
✅ Emergency Services
✅ Patient Resources
✅ Blog/Health Articles
✅ News & Events Management
✅ Careers/Job Listings
✅ Form Validation
✅ Newsletter Subscription
✅ Smooth Animations
✅ Accordion Components
✅ Mobile Menu Toggle
✅ Social Media Links
✅ ADA Accessibility Compliant
✅ Fast Load Time
✅ Professional Design
✅ Healthcare Branding

## Getting Started

1. Open `index.html` in a web browser
2. Navigate using the main menu
3. Test responsive design by resizing browser
4. Test form submissions
5. Test mobile menu on small screens

## Future Enhancements

- Patient portal with login
- Online payment integration
- SMS notifications
- Appointment reminders
- Live chat support
- Telemedicine integration
- Multi-language support
- Backend database integration
- Email notifications
- Analytics tracking

## License

This hospital website template is created for educational and professional use. Feel free to customize and deploy for your healthcare facility.

## Support

For assistance with customization or deployment, contact the development team.

---

**Version**: 1.0
**Last Updated**: March 2024
**Created for**: Modern Healthcare Facilities
