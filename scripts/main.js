// Professional scroll progress indicator
function initScrollProgress() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPercent = scrollTop / docHeight;
            scrollIndicator.style.transform = `scaleX(${scrollPercent})`;
        });
    }
}

// Enhanced smooth scrolling with easing
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Professional parallax effect
function initParallax() {
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Enhanced intersection observer for animations
function initAdvancedAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Add staggered animation for grid items
                if (entry.target.closest('.services-grid') || entry.target.closest('.testimonials-grid')) {
                    const siblings = Array.from(entry.target.parentNode.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    document.querySelectorAll('.card, .testimonial-card, .portfolio-item, .hero h1, .hero-subtitle, .hero-cta').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Mobile Navigation
const hamburger = document.createElement('div');
hamburger.classList.add('hamburger');
hamburger.innerHTML = `
    <span></span>
    <span></span>
    <span></span>
`;

const navbar = document.querySelector('.navbar .container');
navbar.appendChild(hamburger);

hamburger.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Don't observe portfolio images to avoid conflicts with lazy loading
document.querySelectorAll('.card, .hero h1, .hero-subtitle, .hero-cta').forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Contact Form Validation
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        const submitButton = this.querySelector('button[type="submit"]');
        const buttonText = submitButton.querySelector('.button-text');
        const buttonLoader = submitButton.querySelector('.button-loader');
        
        let isValid = true;
        
        // Reset errors
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        
        // Validate fields
        if (!name.value.trim()) {
            showError(name, 'Name is required');
            isValid = false;
        }
        
        if (!isValidEmail(email.value)) {
            showError(email, 'Please enter a valid email');
            isValid = false;
        }
        
        if (!message.value.trim()) {
            showError(message, 'Message is required');
            isValid = false;
        }
        
        if (isValid) {
            try {
                // Show loading state
                buttonText.classList.add('hidden');
                buttonLoader.classList.remove('hidden');
                submitButton.disabled = true;

                const response = await fetch('http://localhost:3000/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        name: name.value.trim(),
                        email: email.value.trim(),
                        message: message.value.trim()
                    })
                });

                if (!response.ok) {
                    throw new Error('Failed to send message');
                }

                showSuccessMessage();
            } catch (error) {
                console.error('Error:', error);
                showError(submitButton, 'Failed to send message. Please try again later.');
            } finally {
                // Reset loading state
                buttonText.classList.remove('hidden');
                buttonLoader.classList.add('hidden');
                submitButton.disabled = false;
            }
        }
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    input.parentNode.insertBefore(errorDiv, input.nextSibling);
    input.classList.add('error');
}

function showSuccessMessage() {
    const form = document.getElementById('contact-form');
    form.innerHTML = `
        <div class="success-message">
            <h3>Thank you for your message!</h3>
            <p>We'll get back to you shortly.</p>
        </div>
    `;
}

// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelector('.loading-screen').classList.add('hidden');
    }, 2000);
});

// Testimonials Slider
const testimonials = document.querySelectorAll('.testimonial-slide');
let currentSlide = 0;

function showSlide(index) {
    testimonials.forEach(slide => slide.classList.remove('active'));
    
    if (index >= testimonials.length) currentSlide = 0;
    if (index < 0) currentSlide = testimonials.length - 1;
    
    testimonials[currentSlide].classList.add('active');
}

document.querySelector('.next-slide').addEventListener('click', () => {
    currentSlide++;
    showSlide(currentSlide);
});

document.querySelector('.prev-slide').addEventListener('click', () => {
    currentSlide--;
    showSlide(currentSlide);
});

// Initialize first slide
showSlide(0);

// Auto-advance slides
setInterval(() => {
    currentSlide++;
    showSlide(currentSlide);
}, 5000);

// Interactive Hover Effects
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

function initTestimonialCarousel() {
    const track = document.querySelector('.testimonials-track');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.querySelector('.carousel-dots');
    const prevButton = document.querySelector('.prev-slide');
    const nextButton = document.querySelector('.next-slide');
    let currentIndex = 0;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    // Update dots
    function updateDots() {
        document.querySelectorAll('.dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    // Go to specific slide
    function goToSlide(index) {
        currentIndex = index;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        updateDots();
    }

    // Next slide
    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        goToSlide(currentIndex);
    }

    // Previous slide
    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        goToSlide(currentIndex);
    }

    // Event listeners
    prevButton.addEventListener('click', prevSlide);
    nextButton.addEventListener('click', nextSlide);

    // Auto advance slides
    let autoplayInterval = setInterval(nextSlide, 5000);

    // Pause autoplay on hover
    track.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    track.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(nextSlide, 5000);
    });

    // Touch support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', e => {
        touchStartX = e.touches[0].clientX;
    });

    track.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].clientX;
        if (touchStartX - touchEndX > 50) {
            nextSlide();
        } else if (touchEndX - touchStartX > 50) {
            prevSlide();
        }
    });
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', initTestimonialCarousel);

function handlePageTransitions() {
    const links = document.querySelectorAll('a[href]:not([target="_blank"])');
    const overlay = document.querySelector('.transition-overlay');
    const body = document.body;

    // Immediately remove transition class on page load
    overlay.classList.remove('page-transition');
    body.classList.remove('loading-active');

    links.forEach(link => {
        link.addEventListener('click', e => {
            if (link.hostname === window.location.hostname && !link.href.endsWith('#')) {
                e.preventDefault();
                const destination = link.href;

                // Start wave animation
                overlay.classList.add('page-transition');
                body.classList.add('loading-active');

                // Navigate after wave animation
                setTimeout(() => {
                    window.location.href = destination;
                }, 800);
            }
        });
    });

    // Handle back/forward navigation
    window.addEventListener('pageshow', (event) => {
        overlay.classList.remove('page-transition');
        body.classList.remove('loading-active');
    });

    // Mobile menu improvements
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                body.style.overflow = '';
            }
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                body.style.overflow = '';
            });
        });
    }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', handlePageTransitions);

// Enhanced Mobile Form Validation
function initMobileFormValidation() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const fields = {
        name: {
            regex: /^[a-zA-Z\s]{2,}$/,
            message: 'Please enter a valid name (at least 2 characters)'
        },
        email: {
            regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address'
        },
        phone: {
            regex: /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/,
            message: 'Please enter a valid phone number',
            optional: true
        },
        message: {
            regex: /^.{10,}$/,
            message: 'Message must be at least 10 characters long'
        }
    };

    // Real-time validation
    Object.keys(fields).forEach(fieldName => {
        const input = form.querySelector(`#${fieldName}`);
        if (!input) return;

        // Add touch feedback
        input.addEventListener('touchstart', () => {
            input.style.backgroundColor = 'rgba(186, 226, 241, 0.1)';
        });

        input.addEventListener('touchend', () => {
            input.style.backgroundColor = '';
        });

        // Validate on input
        input.addEventListener('input', debounce(() => {
            validateField(input, fields[fieldName]);
        }, 300));

        // Validate on blur
        input.addEventListener('blur', () => {
            validateField(input, fields[fieldName]);
        });
    });

    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        let isValid = true;
        const formData = {};

        // Validate all fields
        Object.keys(fields).forEach(fieldName => {
            const input = form.querySelector(`#${fieldName}`);
            if (!input) return;

            const isFieldValid = validateField(input, fields[fieldName]);
            if (!isFieldValid && !fields[fieldName].optional) {
                isValid = false;
            }
            formData[fieldName] = input.value.trim();
        });

        if (isValid) {
            const submitButton = form.querySelector('button[type="submit"]');
            const buttonText = submitButton.querySelector('.button-text');
            const buttonLoader = submitButton.querySelector('.button-loader');

            try {
                // Show loading state
                submitButton.disabled = true;
                buttonText.classList.add('hidden');
                buttonLoader.classList.remove('hidden');

                // Vibrate on submit (mobile feedback)
                if (navigator.vibrate) {
                    navigator.vibrate(100);
                }

                // Submit form
                const response = await submitForm(formData);
                
                if (response.ok) {
                    showSuccessMessage(form);
                } else {
                    throw new Error('Submission failed');
                }
            } catch (error) {
                showError(submitButton, 'Failed to send message. Please try again.');
            } finally {
                submitButton.disabled = false;
                buttonText.classList.remove('hidden');
                buttonLoader.classList.add('hidden');
            }
        }
    });
}

// Helper functions
function validateField(input, rules) {
    const value = input.value.trim();
    
    // Skip validation if field is optional and empty
    if (rules.optional && !value) {
        clearError(input);
        return true;
    }

    const isValid = rules.regex.test(value);
    
    if (!isValid) {
        showError(input, rules.message);
    } else {
        clearError(input);
        input.classList.add('valid');
    }

    return isValid;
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

// Initialize mobile form validation
if (window.innerWidth <= 768) {
    document.addEventListener('DOMContentLoaded', initMobileFormValidation);
}

// Add this to your existing form handling code
function initMobileFormEnhancements() {
    const messageInput = document.getElementById('message');
    const charCount = document.querySelector('.character-count span');
    const maxLength = 500;

    if (messageInput && charCount) {
        messageInput.maxLength = maxLength;

        messageInput.addEventListener('input', () => {
            const length = messageInput.value.length;
            charCount.textContent = length;
            
            if (length >= maxLength - 50) {
                charCount.style.color = '#ff4444';
            } else {
                charCount.style.color = '';
            }
        });
    }

    // Add touch feedback
    document.querySelectorAll('.mobile-form .form-input').forEach(input => {
        input.addEventListener('touchstart', () => {
            input.style.backgroundColor = 'rgba(186, 226, 241, 0.1)';
        });

        input.addEventListener('touchend', () => {
            input.style.backgroundColor = '';
        });
    });
}

// Initialize mobile enhancements
if (window.innerWidth <= 768) {
    document.addEventListener('DOMContentLoaded', initMobileFormEnhancements);
}

// Portfolio Grid Functionality
function initPortfolioGrid() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Filter items with animation
            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === itemCategory) {
                    item.classList.remove('portfolio-hidden');
                    // Use CSS transitions instead of direct style manipulation
                    setTimeout(() => {
                        item.style.transform = '';
                        item.style.opacity = '';
                    }, 10);
                } else {
                    item.classList.add('portfolio-hidden');
                }
            });
        });
    });

    // Add lazy loading for images
    const images = document.querySelectorAll('.portfolio-item img');
    const imageOptions = {
        threshold: 0.1,
        rootMargin: '50px'
    };

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // Only use data-src if it exists, otherwise the image is already loaded
                if (img.dataset.src && img.dataset.src !== img.src) {
                    img.src = img.dataset.src;
                }
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, imageOptions);

    // Only observe images that have data-src attributes
    images.forEach(img => {
        if (img.dataset.src) {
            imageObserver.observe(img);
        } else {
            // If no data-src, just add the loaded class
            img.classList.add('loaded');
        }
    });
}

// Initialize portfolio grid when DOM is loaded
document.addEventListener('DOMContentLoaded', initPortfolioGrid);

// Add this to your existing code
document.addEventListener('DOMContentLoaded', () => {
    const logoImg = document.querySelector('.logo img');
    
    logoImg.addEventListener('load', () => {
        console.log('Logo loaded successfully');
    });

    logoImg.addEventListener('error', () => {
        console.error('Logo failed to load:', logoImg.src);
        // Fallback to text if image fails
        logoImg.insertAdjacentHTML('afterend', '<span class="logo-text">Blue Tide Builders</span>');
    });
});

// Process Steps Animation
function initProcessSteps() {
    const steps = document.querySelectorAll('.step');
    let delay = 0;

    const processObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation with incremental delay
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, delay);
                delay += 200; // Increment delay for next step

                // Reset delay if all steps are animated
                if (entry.target === steps[steps.length - 1]) {
                    delay = 0;
                }

                processObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    // Observe each step
    steps.forEach(step => {
        processObserver.observe(step);
    });

    // Add hover effect
    steps.forEach(step => {
        step.addEventListener('mouseenter', () => {
            step.style.transform = 'translateY(-10px)';
            step.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.15)';
        });

        step.addEventListener('mouseleave', () => {
            step.style.transform = 'translateY(0)';
            step.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        });
    });
}

// Initialize process steps animation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.process-steps')) {
        initProcessSteps();
    }
});

// Professional scroll progress indicator
function initScrollProgress() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPercent = scrollTop / docHeight;
            scrollIndicator.style.transform = `scaleX(${scrollPercent})`;
        });
    }
}

// Enhanced smooth scrolling with easing
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Professional parallax effect
function initParallax() {
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Enhanced intersection observer for animations
function initAdvancedAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Add staggered animation for grid items
                if (entry.target.closest('.services-grid') || entry.target.closest('.testimonials-grid')) {
                    const siblings = Array.from(entry.target.parentNode.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    document.querySelectorAll('.card, .testimonial-card, .portfolio-item, .hero h1, .hero-subtitle, .hero-cta').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Initialize all professional enhancements
document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initSmoothScrolling();
    initParallax();
    initAdvancedAnimations();
});