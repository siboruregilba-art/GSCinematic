// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const bookingForm = document.getElementById('bookingForm');

// Handle Contact Form Submission
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        
        // Basic validation
        if (!validateForm(name, email, message)) {
            showError('Please fill in all fields correctly');
            return;
        }
        
        // Simulate form submission
        submitContactForm({
            name: name,
            email: email,
            message: message,
            type: 'contact'
        });
    });
}

// Handle Booking Form Submission
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const inputs = this.querySelectorAll('input, select, textarea');
        const formData = {
            type: 'booking'
        };
        
        let isValid = true;
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            showError('Please fill in all fields');
            return;
        }
        
        submitContactForm(formData);
    });
}

// Validate Email Format
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate Form
function validateForm(name, email, message) {
    if (!name || name.length < 2) {
        return false;
    }
    if (!validateEmail(email)) {
        return false;
    }
    if (!message || message.length < 10) {
        return false;
    }
    return true;
}

// Submit Contact Form (Simulated)
function submitContactForm(data) {
    // Disable submit button to prevent multiple submissions
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    // Simulate API call
    setTimeout(function() {
        // Show success message
        showSuccess('Thank you for your message! We will get back to you soon.');
        
        // Reset form
        event.target.reset();
        
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }, 1500);
}

// Show Success Message
function showSuccess(message) {
    // Create success message container if it doesn't exist
    let successDiv = document.querySelector('.success-message');
    if (!successDiv) {
        successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        const form = event.target;
        form.parentElement.insertBefore(successDiv, form);
    }
    
    successDiv.textContent = message;
    successDiv.classList.add('show');
    
    // Auto-hide after 5 seconds
    setTimeout(function() {
        successDiv.classList.remove('show');
    }, 5000);
}

// Show Error Message
function showError(message) {
    // Create error message container if it doesn't exist
    let errorDiv = document.querySelector('.error-message');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        const form = event.target;
        form.parentElement.insertBefore(errorDiv, form);
    }
    
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
    
    // Auto-hide after 5 seconds
    setTimeout(function() {
        errorDiv.classList.remove('show');
    }, 5000);
}

// Smooth Scroll for Navigation Links
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        // Add active class to clicked link
        this.classList.add('active');
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Book Now Button Functionality
const bookButtons = document.querySelectorAll('.book-btn');
bookButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Scroll to booking section
        const bookingSection = document.getElementById('booking');
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    });
});

// Mobile Menu Toggle (if you add a hamburger menu later)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Form Field Focus Effects
const formInputs = document.querySelectorAll('input, textarea, select');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('GSCinematic website loaded successfully!');
    
    // Set active nav link on page load
    const sections = document.querySelectorAll('section');
    if (sections.length > 0) {
        navLinks.forEach(link => {
            if (link.getAttribute('href') === '#' + sections[0].getAttribute('id')) {
                link.classList.add('active');
            }
        });
    }
});
