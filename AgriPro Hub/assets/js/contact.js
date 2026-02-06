/* ==================== CONTACT FORM VALIDATION ==================== */

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const messageField = document.getElementById('message');
    const charCount = document.getElementById('charCount');

    // Character counter for message field
    if (messageField) {
        messageField.addEventListener('input', function() {
            charCount.textContent = this.value.length;
            if (this.value.length > 1000) {
                this.value = this.value.substring(0, 1000);
                charCount.textContent = '1000';
            }
        });
    }

    // Form submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                submitForm();
            }
        });
    }

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            
            // Close other items
            document.querySelectorAll('.faq-item.active').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });
            
            // Toggle current item
            faqItem.classList.toggle('active');
        });
    });
});

/* ==================== VALIDATION FUNCTIONS ==================== */

function validateForm() {
    const form = document.getElementById('contactForm');
    const fields = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;

    // Clear all previous errors
    form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });
    form.querySelectorAll('.error-message').forEach(msg => {
        msg.classList.remove('show');
    });

    // Validate each field
    fields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    // Validate checkbox
    const consentCheckbox = document.getElementById('consent');
    if (!consentCheckbox.checked) {
        showError('consent', 'You must agree to the privacy policy');
        isValid = false;
    }

    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const errorElement = document.getElementById(field.id + 'Error');
    const formGroup = field.closest('.form-group');

    if (!value) {
        showError(field.id, 'This field is required');
        return false;
    }

    // Email validation
    if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError(field.id, 'Please enter a valid email address');
            return false;
        }
    }

    // Phone validation (optional but if provided, must be valid)
    if (field.id === 'phone' && value) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(value) || value.replace(/\D/g, '').length < 10) {
            showError(field.id, 'Please enter a valid phone number');
            return false;
        }
    }

    // Message validation
    if (field.id === 'message' && value.length < 10) {
        showError(field.id, 'Message must be at least 10 characters long');
        return false;
    }

    return true;
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    const formGroup = field.closest('.form-group');

    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    if (formGroup) {
        formGroup.classList.add('error');
    }
}

/* ==================== FORM SUBMISSION ==================== */

function submitForm() {
    const form = document.getElementById('contactForm');
    const statusDiv = document.getElementById('formStatus');
    const submitButton = form.querySelector('.btn-submit');

    // Collect form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString()
    };

    // Disable submit button
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';

    // Simulate form submission (in real app, this would send to a server)
    setTimeout(() => {
        // Show success message
        statusDiv.textContent = '✓ Thank you! Your message has been sent successfully. We\'ll get back to you soon.';
        statusDiv.classList.remove('error');
        statusDiv.classList.add('success');

        // Log data (in real app, send to server)
        console.log('Form submitted with data:', formData);

        // Store in localStorage for demo purposes
        const submissions = JSON.parse(localStorage.getItem('agriProSubmissions') || '[]');
        submissions.push(formData);
        localStorage.setItem('agriProSubmissions', JSON.stringify(submissions));

        // Reset form
        form.reset();
        document.getElementById('charCount').textContent = '0';

        // Re-enable button
        setTimeout(() => {
            submitButton.disabled = false;
            submitButton.textContent = '✓ Message Sent!';
            
            // Reset button text after 3 seconds
            setTimeout(() => {
                submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            }, 3000);
        }, 500);

        // Hide status message after 5 seconds
        setTimeout(() => {
            statusDiv.classList.remove('success', 'error');
        }, 5000);
    }, 1000);
}

/* ==================== REAL-TIME VALIDATION ==================== */

document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('focus', function() {
            const formGroup = this.closest('.form-group');
            if (formGroup) {
                formGroup.classList.remove('error');
            }
            const errorElement = document.getElementById(this.id + 'Error');
            if (errorElement) {
                errorElement.classList.remove('show');
            }
        });
    });
});
