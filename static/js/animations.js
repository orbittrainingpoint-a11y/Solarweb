// Enhanced Animation System
class AnimationController {
    constructor() {
        this.initializeAnimations();
        this.setupScrollAnimations();
        this.setupCounterAnimations();
    }

    initializeAnimations() {
        // Initialize AOS (Animate On Scroll)
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-in-out-cubic',
                once: true,
                offset: 100
            });
        }

        // Custom fade-in animations
        this.observeFadeElements();
    }

    observeFadeElements() {
        const fadeElements = document.querySelectorAll('.fade-in-up');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            fadeElements.forEach(element => {
                observer.observe(element);
            });
        } else {
            // Fallback for browsers without IntersectionObserver
            fadeElements.forEach(element => {
                element.classList.add('animate');
            });
        }
    }

    setupScrollAnimations() {
        // Parallax effect for hero section
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroSection = document.querySelector('.hero-section');
            
            if (heroSection) {
                const rate = scrolled * -0.5;
                heroSection.style.transform = `translateY(${rate}px)`;
            }
        });

        // Navbar background on scroll
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar-enhanced');
            if (navbar) {
                if (window.scrollY > 50) {
                    navbar.style.background = 'rgba(240, 244, 247, 0.95)';
                    navbar.style.backdropFilter = 'blur(10px)';
                } else {
                    navbar.style.background = 'var(--neumorphism-bg)';
                    navbar.style.backdropFilter = 'none';
                }
            }
        });
    }

    setupCounterAnimations() {
        const counters = document.querySelectorAll('[data-target]');
        
        if ('IntersectionObserver' in window) {
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateCounter(entry.target);
                        counterObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            counters.forEach(counter => {
                counterObserver.observe(counter);
            });
        }
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60 FPS
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (element.textContent.includes('+')) {
                element.textContent = Math.floor(current) + '+';
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // Smooth scroll functionality
    smoothScrollTo(target) {
        const element = document.querySelector(target);
        if (element) {
            const offsetTop = element.offsetTop - 100; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    // Button hover effects
    setupButtonEffects() {
        const buttons = document.querySelectorAll('.btn-enhanced, .neumorphic-btn');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px) scale(1.02)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
            
            button.addEventListener('mousedown', function() {
                this.style.transform = 'translateY(1px) scale(0.98)';
            });
            
            button.addEventListener('mouseup', function() {
                this.style.transform = 'translateY(-2px) scale(1.02)';
            });
        });
    }

    // Card hover effects
    setupCardEffects() {
        const cards = document.querySelectorAll('.card-enhanced, .scale-on-hover');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) scale(1.02)';
                this.style.boxShadow = 'var(--shadow-hover)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = 'var(--shadow-card)';
            });
        });
    }

    // Form input focus effects
    setupFormEffects() {
        const inputs = document.querySelectorAll('.form-control-enhanced');
        
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'scale(1.02)';
                this.style.boxShadow = 'var(--shadow-inset), 0 0 0 3px rgba(0, 188, 212, 0.3)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = 'scale(1)';
                this.style.boxShadow = 'var(--shadow-inset)';
            });
        });
    }

    // Initialize all effects
    init() {
        this.setupButtonEffects();
        this.setupCardEffects();
        this.setupFormEffects();
    }
}

// Mobile optimization
class MobileOptimizer {
    constructor() {
        this.setupTouchFeedback();
        this.optimizeForMobile();
    }

    setupTouchFeedback() {
        if ('ontouchstart' in window) {
            const touchElements = document.querySelectorAll('.btn-enhanced, .card-enhanced, .neumorphic-btn');
            
            touchElements.forEach(element => {
                element.addEventListener('touchstart', function() {
                    this.classList.add('touch-active');
                });
                
                element.addEventListener('touchend', function() {
                    setTimeout(() => {
                        this.classList.remove('touch-active');
                    }, 150);
                });
            });
        }
    }

    optimizeForMobile() {
        // Disable hover effects on mobile
        if (window.innerWidth <= 768) {
            const style = document.createElement('style');
            style.innerHTML = `
                .scale-on-hover:hover {
                    transform: none !important;
                }
                .card-enhanced:hover {
                    transform: none !important;
                    box-shadow: var(--shadow-card) !important;
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Performance optimizations
class PerformanceOptimizer {
    constructor() {
        this.setupLazyLoading();
        this.optimizeImages();
    }

    setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const images = document.querySelectorAll('img[data-src]');
            
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        }
    }

    optimizeImages() {
        // Add responsive image handling
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.addEventListener('load', function() {
                this.style.opacity = '1';
            });
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const animationController = new AnimationController();
    const mobileOptimizer = new MobileOptimizer();
    const performanceOptimizer = new PerformanceOptimizer();
    
    animationController.init();
    
    // Setup smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            animationController.smoothScrollTo(target);
        });
    });
});

// Export for use in other scripts
window.AnimationController = AnimationController;