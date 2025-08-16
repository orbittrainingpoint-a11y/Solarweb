// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize components
    initializeScrollAnimations();
    initializeFormSteps();
    initializeNewsletterSubscription();
    initializeServiceCards();
    initializeTestimonialCarousel();
    initializeStatsCounters();
    initializeBackToTop();
});

// Scroll animations
function initializeScrollAnimations() {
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
    document.querySelectorAll('.fade-in, .scale-in').forEach(el => {
        observer.observe(el);
    });
}

// Multi-step form functionality
function initializeFormSteps() {
    let currentStep = 0;
    const steps = document.querySelectorAll('.form-step');
    const stepIndicators = document.querySelectorAll('.step-circle');
    const nextBtns = document.querySelectorAll('.next-step');
    const prevBtns = document.querySelectorAll('.prev-step');

    function showStep(step) {
        steps.forEach((el, index) => {
            el.classList.toggle('active', index === step);
        });

        stepIndicators.forEach((el, index) => {
            el.classList.toggle('active', index === step);
            el.classList.toggle('completed', index < step);
        });
    }

    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                currentStep++;
                if (currentStep < steps.length) {
                    showStep(currentStep);
                }
            }
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentStep--;
            if (currentStep >= 0) {
                showStep(currentStep);
            }
        });
    });

    function validateStep(step) {
        const currentStepEl = steps[step];
        const requiredFields = currentStepEl.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                isValid = false;
            } else {
                field.classList.remove('is-invalid');
            }
        });

        return isValid;
    }

    // Initialize first step
    if (steps.length > 0) {
        showStep(0);
    }
}

// Newsletter subscription
function initializeNewsletterSubscription() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = e.target.email.value;
            const submitBtn = e.target.querySelector('button[type="submit"]');
            
            // Show loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            
            try {
                const response = await fetch('/subscribe', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: `email=${encodeURIComponent(email)}`
                });
                
                const data = await response.json();
                
                if (data.success) {
                    showAlert('Successfully subscribed to newsletter!', 'success');
                    e.target.reset();
                } else {
                    showAlert(data.error || 'Subscription failed', 'error');
                }
            } catch (error) {
                showAlert('Network error. Please try again.', 'error');
            } finally {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        });
    }
}

// Service cards hover effects
function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// Testimonial carousel
function initializeTestimonialCarousel() {
    const carousel = document.querySelector('#testimonialCarousel');
    if (carousel) {
        // Auto-advance carousel
        setInterval(() => {
            const nextBtn = carousel.querySelector('.carousel-control-next');
            if (nextBtn) {
                nextBtn.click();
            }
        }, 5000);
    }
}

// Stats counters animation
function initializeStatsCounters() {
    const counters = document.querySelectorAll('.stats-number[data-target]');
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.ceil(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    };

    updateCounter();
}

// Back to top functionality
function initializeBackToTop() {
    const backToTopBtn = document.querySelector('.floating-btn[href="#top"]');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.display = 'flex';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Alert system
function showAlert(message, type) {
    const alertHtml = `
        <div class="alert alert-neumorphic alert-${type} alert-dismissible fade show position-fixed" 
             style="top: 20px; right: 20px; z-index: 9999; max-width: 400px;" role="alert">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', alertHtml);

    // Auto remove after 5 seconds
    setTimeout(() => {
        const alert = document.querySelector('.alert.position-fixed');
        if (alert) {
            alert.remove();
        }
    }, 5000);
}

// Map initialization (if Leaflet is available)
function initializeMap() {
    const mapContainer = document.getElementById('contact-map');
    if (mapContainer && typeof L !== 'undefined') {
        // Dubai coordinates
        const dubaiCoords = [25.2048, 55.2708];
        
        const map = L.map('contact-map').setView(dubaiCoords, 13);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        
        L.marker(dubaiCoords).addTo(map)
            .bindPopup('Solar Solutions Dubai Office')
            .openPopup();
    }
}

// Product comparison functionality
function initializeProductComparison() {
    const compareButtons = document.querySelectorAll('.compare-product');
    const comparisonTable = document.getElementById('comparison-table');
    let comparedProducts = [];

    compareButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.target.getAttribute('data-product-id');
            const productName = e.target.getAttribute('data-product-name');
            
            if (comparedProducts.find(p => p.id === productId)) {
                // Remove from comparison
                comparedProducts = comparedProducts.filter(p => p.id !== productId);
                btn.classList.remove('active');
            } else if (comparedProducts.length < 3) {
                // Add to comparison
                comparedProducts.push({ id: productId, name: productName });
                btn.classList.add('active');
            } else {
                showAlert('You can compare up to 3 products at a time.', 'warning');
            }
            
            updateComparisonTable();
        });
    });

    function updateComparisonTable() {
        if (comparisonTable) {
            if (comparedProducts.length > 0) {
                comparisonTable.style.display = 'block';
                // Update table content here
            } else {
                comparisonTable.style.display = 'none';
            }
        }
    }
}

// Training program enrollment
function initializeTrainingEnrollment() {
    const enrollButtons = document.querySelectorAll('.enroll-program');
    
    enrollButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const programId = e.target.getAttribute('data-program-id');
            const programName = e.target.getAttribute('data-program-name');
            
            showEnrollmentModal(programId, programName);
        });
    });
}

function showEnrollmentModal(programId, programName) {
    const modalHtml = `
        <div class="modal fade" id="enrollmentModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content neumorphic-card">
                    <div class="modal-header border-0">
                        <h5 class="modal-title">Enroll in ${programName}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="enrollment-form">
                            <div class="mb-3">
                                <label class="form-label">Full Name *</label>
                                <input type="text" class="neumorphic-input" name="name" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Email *</label>
                                <input type="email" class="neumorphic-input" name="email" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Phone *</label>
                                <input type="tel" class="neumorphic-input" name="phone" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Company</label>
                                <input type="text" class="neumorphic-input" name="company">
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Experience Level</label>
                                <select class="neumorphic-select" name="experience">
                                    <option value="beginner">Beginner</option>
                                    <option value="intermediate">Intermediate</option>
                                    <option value="advanced">Advanced</option>
                                </select>
                            </div>
                            <input type="hidden" name="program_id" value="${programId}">
                        </form>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="neumorphic-btn" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="neumorphic-btn neumorphic-btn-primary" onclick="submitEnrollment()">
                            Submit Enrollment
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Remove existing modal
    const existingModal = document.getElementById('enrollmentModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('enrollmentModal'));
    modal.show();
}

function submitEnrollment() {
    const form = document.getElementById('enrollment-form');
    const formData = new FormData(form);

    // Here you would typically send the enrollment data to the server
    showAlert('Enrollment submitted successfully! We will contact you soon.', 'success');
    bootstrap.Modal.getInstance(document.getElementById('enrollmentModal')).hide();
}

// Initialize additional components when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    initializeProductComparison();
    initializeTrainingEnrollment();
});

// Utility functions
function formatNumber(number, decimals = 0) {
    return number.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    });
}

function formatCurrency(amount, currency = 'AED') {
    return `${currency} ${formatNumber(amount, 2)}`;
}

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

// Export functions for global use
window.showAlert = showAlert;
window.showEnrollmentModal = showEnrollmentModal;
window.submitEnrollment = submitEnrollment;
