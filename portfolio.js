// Portfolio Main JavaScript File
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initPreloader();
    initNavbar();
    initSmoothScroll();
    initBackToTop();
    initCounters();
    initAOS();
    initParticles();
    initLightGallery();
    initContactForm();
    initCursorFollower();
    initScrollAnimations();
    initCurrentYear();
    initSkillsAnimation();
    initCharacterCounter();
    initializeEmailJS();
});

// Preloader
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    window.addEventListener('load', function() {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';

        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);

        showResumeModal();
    });
}

// Show Resume Modal
function showResumeModal() {
    const resumeModalEl = document.getElementById('resumeModal');
    if (resumeModalEl) {
        const resumeModal = new bootstrap.Modal(resumeModalEl);
        setTimeout(() => {
            resumeModal.show();
        }, 2000);
    }
}

// Navbar Functionality
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const offcanvas = document.getElementById('mobileMenu');

    if (!navbar) return;

    let ticking = false;
    const updateNavbar = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        ticking = false;
    };

    const requestTick = () => {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    };

    window.addEventListener('scroll', requestTick, {
        passive: true
    });

    if (mobileMenuOverlay && offcanvas) {
        offcanvas.addEventListener('show.bs.offcanvas', () => {
            mobileMenuOverlay.classList.add('show');
        });

        offcanvas.addEventListener('hidden.bs.offcanvas', () => {
            mobileMenuOverlay.classList.remove('show');
        });

        mobileMenuOverlay.addEventListener('click', () => {
            const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
            bsOffcanvas.hide();
        });
    }

    updateActiveNavLink();
    window.addEventListener('scroll', updateActiveNavLink, {
        passive: true
    });
}

// Update Active Nav Link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const navbar = document.querySelector('.navbar');

    if (!sections.length || !navLinks.length || !navbar) return;

    let current = '';
    const navbarHeight = navbar.offsetHeight;
    const offset = 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbarHeight - offset;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.includes(current)) {
            link.classList.add('active');
        }
    });
}

// Smooth Scroll
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    const navbar = document.querySelector('.navbar');

    if (!links.length || !navbar) return;

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                const mobileMenu = document.getElementById('mobileMenu');
                if (mobileMenu) {
                    const bsOffcanvas = bootstrap.Offcanvas.getInstance(mobileMenu);
                    if (bsOffcanvas) {
                        bsOffcanvas.hide();
                    }
                }
            }
        });
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTopButton = document.querySelector('.back-to-top');
    if (!backToTopButton) return;

    let ticking = false;

    const updateBackToTop = () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('active');
        } else {
            backToTopButton.classList.remove('active');
        }
        ticking = false;
    };

    const requestTick = () => {
        if (!ticking) {
            requestAnimationFrame(updateBackToTop);
            ticking = true;
        }
    };

    window.addEventListener('scroll', requestTick, {
        passive: true
    });

    backToTopButton.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Counter Animation
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    if (!counters.length) return;

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// AOS Initialization
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false,
            offset: 100
        });
    }
}

// Particles.js Initialization
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 85,
                    "density": {
                        "enable": true,
                        "value_area": 1400
                    }
                },
                "color": {
                    "value": ["#00aaff", "#33cfff", "#66e0ff"]
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    },
                    "polygon": {
                        "nb_sides": 5
                    }
                },
                "opacity": {
                    "value": 1,
                    "random": {
                        "enable": true,
                        "minimumValue": 0.8
                    },
                    "anim": {
                        "enable": true,
                        "speed": 1.2,
                        "opacity_min": 0.6,
                        "sync": false
                    }
                },
                "size": {
                    "value": 5,
                    "random": {
                        "enable": true,
                        "minimumValue": 3
                    },
                    "anim": {
                        "enable": true,
                        "speed": 3,
                        "size_min": 2,
                        "sync": true,
                        "startValue": "min"
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": {
                        "value": ["#00aaff", "#33cfff", "#66e0ff"]
                    },
                    "opacity": 1,
                    "width": 3,
                    "shadow": {
                        "enable": true,
                        "color": "rgba(0, 170, 255, 0.8)",
                        "blur": 12,
                        "offset": {
                            "x": 0,
                            "y": 0
                        }
                    },
                    "triangles": {
                        "enable": true,
                        "color": "#00aaff",
                        "opacity": 0.3
                    }
                },
                "move": {
                    "enable": true,
                    "speed": 2.2,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": true,
                        "rotateX": 1200,
                        "rotateY": 1200
                    },
                    "warp": true
                },
                "twinkle": {
                    "lines": {
                        "enable": true,
                        "color": "#66e0ff",
                        "frequency": 0.8,
                        "opacity": 1
                    },
                    "particles": {
                        "enable": true,
                        "color": "#00aaff",
                        "frequency": 0.5,
                        "opacity": 1
                    }
                },
                "array": {
                    "enable": true,
                    "length": 200,
                    "ids": []
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": ["grab", "bubble", "repulse"],
                        "parallax": {
                            "enable": true,
                            "force": 60,
                            "smooth": 30
                        }
                    },
                    "onclick": {
                        "enable": true,
                        "mode": ["push", "remove", "repulse"],
                        "cursor": "pointer"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 220,
                        "line_linked": {
                            "opacity": 1.5,
                            "width": 4.5,
                            "shadow": {
                                "enable": true,
                                "color": "rgba(51, 207, 255, 0.9)",
                                "blur": 15
                            }
                        }
                    },
                    "bubble": {
                        "distance": 180,
                        "size": 9,
                        "duration": 1.5,
                        "opacity": 0.9,
                        "speed": 4,
                        "color": "#00aaff"
                    },
                    "repulse": {
                        "distance": 130,
                        "duration": 0.8,
                        "factor": 100,
                        "speed": 1,
                        "easing": "ease-out-cubic"
                    },
                    "push": {
                        "particles_nb": 6,
                        "quantity": 4
                    },
                    "remove": {
                        "particles_nb": 3,
                        "quantity": 2
                    }
                }
            },
            "retina_detect": true,
            "fps_limit": 60,
            "background": {
                "color": {
                    "value": "transparent"
                },
                "image": "",
                "position": "50% 50%",
                "repeat": "no-repeat",
                "size": "cover"
            },
            "backgroundMask": {
                "enable": true,
                "cover": {
                    "color": {
                        "value": "#000"
                    }
                }
            },
            "motion": {
                "disable": false,
                "reduce": {
                    "factor": 4,
                    "value": true
                }
            },
            "key": "particles",
            "config_demo": {
                "hide_card": true
            }
        });

        addParticlesCustomStyles();
    }
}

// Add custom CSS styles for enhanced particles
function addParticlesCustomStyles() {
    const style = document.createElement('style');
    style.textContent = `
        #particles-js canvas {
            filter: drop-shadow(0 0 15px rgba(110, 69, 226, 0.4));
        }
        
        .particles-js-canvas-el {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }
        
        .particles-js-canvas-el {
            animation: canvasGlow 4s ease-in-out infinite alternate;
        }
        
        @keyframes canvasGlow {
            0% {
                filter: drop-shadow(0 0 15px rgba(110, 69, 226, 0.4));
            }
            100% {
                filter: drop-shadow(0 0 25px rgba(157, 105, 255, 0.6));
            }
        }
    `;
    document.head.appendChild(style);
}

// Light Gallery Initialization
function initLightGallery() {
    const certificationsEl = document.getElementById('certifications');
    if (certificationsEl && typeof lightGallery !== 'undefined') {
        lightGallery(certificationsEl, {
            plugins: [lgThumbnail, lgZoom],
            licenseKey: '0000-0000-000-0000',
            speed: 500,
            thumbnail: true,
            animateThumb: true,
            showThumbByDefault: false,
            selector: '.certification-img-container a'
        });
    }
}

// Skills Animation
function initSkillsAnimation() {
    const skillTags = document.querySelectorAll('.skill-tag');
    if (!skillTags.length) return;

    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    skillTags.forEach((tag, index) => {
        tag.style.opacity = '0';
        tag.style.transform = 'translateY(20px)';
        tag.style.animationDelay = `${index * 0.1}s`;
        observer.observe(tag);
    });
}

// Add fadeInUp animation for skills
const skillsAnimationStyle = document.createElement('style');
skillsAnimationStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(skillsAnimationStyle);

// Character Counter for Message Field
function initCharacterCounter() {
    const messageField = document.getElementById('message');
    const charCount = document.getElementById('charCount');

    if (messageField && charCount) {
        messageField.addEventListener('input', function() {
            const length = this.value.length;
            charCount.textContent = length;

            if (length > 1000) {
                charCount.style.color = '#ff4757';
                messageField.style.borderColor = '#ff4757';
            } else if (length > 900) {
                charCount.style.color = '#ffa502';
                messageField.style.borderColor = '#ffa502';
            } else {
                charCount.style.color = '#2ed573';
                messageField.style.borderColor = '#ddd';
            }
        });
    }
}

// Initialize EmailJS
function initializeEmailJS() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init("aG0681gVNUZSmwOsZ");
        console.log('✅ EmailJS initialized successfully');
        console.log('📧 EmailJS Configuration:');
        console.log('- Service ID: service_iqapsu6');
        console.log('- Template ID: template_8rzbdy9');
        console.log('- Public Key: aG0681gVNUZSmwOsZ');
    } else {
        console.warn('⚠️ EmailJS is not loaded. Contact form will use fallback method.');
    }
}

// Contact Form Initialization
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');

    if (!contactForm || !submitBtn) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate form
        if (!validateForm()) {
            return;
        }

        // Check honeypot field
        const honeypot = contactForm.querySelector('[name="honeypot"]');
        if (honeypot && honeypot.value.trim() !== '') {
            console.log('🚫 Spam detected - honeypot field filled');
            showAlert('Sorry, there was an error. Please try again.', 'error');
            return;
        }

        if (typeof emailjs !== 'undefined') {
            handleEmailJSSubmission(this, submitBtn);
        } else {
            handleFallbackSubmission(this, submitBtn);
        }
    });
}

// Form Validation
function validateForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    if (!name.value.trim()) {
        showAlert('Please enter your name', 'error');
        name.focus();
        return false;
    }

    if (!email.value.trim()) {
        showAlert('Please enter your email', 'error');
        email.focus();
        return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        showAlert('Please enter a valid email address', 'error');
        email.focus();
        return false;
    }

    if (!subject.value.trim()) {
        showAlert('Please enter a subject', 'error');
        subject.focus();
        return false;
    }

    if (!message.value.trim()) {
        showAlert('Please enter your message', 'error');
        message.focus();
        return false;
    }

    if (message.value.length > 1000) {
        showAlert('Message must be less than 1000 characters', 'error');
        message.focus();
        return false;
    }

    return true;
}

// ============================================
// EMAILJS SUBMISSION FUNCTION (FIXED VERSION)
// ============================================
function handleEmailJSSubmission(form, submitBtn) {
    const originalText = submitBtn.querySelector('.btn-text').textContent;

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Get current date and time
    const now = new Date();
    const date = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const time = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
    const year = now.getFullYear();

    // Collect ALL form data for EmailJS template
    const templateParams = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        subject: form.subject.value.trim(),
        message: form.message.value.trim(),
        date: date,
        time: time,
        year: year
    };

    console.log('📧 Sending email with data:', templateParams);

    // Send email using YOUR CREDENTIALS
    emailjs.send(
            'service_iqapsu6', // Your service ID
            'template_8rzbdy9', // Your template ID
            templateParams
        )
        .then((response) => {
            console.log('✅ Email sent successfully:', response);
            showAlert('🎉 Message sent successfully! I\'ll respond within 24 hours.', 'success');
            form.reset();
            // Reset character counter
            const charCount = document.getElementById('charCount');
            if (charCount) charCount.textContent = '0';
        })
        .catch((error) => {
            console.error('❌ EmailJS Error:', error);
            showAlert('❌ Failed to send message. Please try again or email me directly at c.yenugu.tech@gmail.com', 'error');
        })
        .finally(() => {
            // Reset button state
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                submitBtn.querySelector('.btn-text').textContent = originalText;
            }, 2000);
        });
}

// Fallback Submission
function handleFallbackSubmission(form, submitBtn) {
    const originalText = submitBtn.querySelector('.btn-text').textContent;

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        showAlert('⚠️ Email service not configured. Please email me directly at c.yenugu.tech@gmail.com', 'warning');
        form.reset();

        // Reset character counter
        const charCount = document.getElementById('charCount');
        if (charCount) charCount.textContent = '0';

        // Reset button state
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            submitBtn.querySelector('.btn-text').textContent = originalText;
        }, 2000);
    }, 1500);
}

// Show Alert Function
function showAlert(message, type) {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.custom-alert');
    existingAlerts.forEach(alert => alert.remove());

    // Create new alert
    const alertDiv = document.createElement('div');
    alertDiv.className = `custom-alert alert-${type}`;
    alertDiv.innerHTML = message;

    // Add styles
    alertDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        color: white;
        font-weight: 500;
        font-size: 14px;
        z-index: 9999;
        max-width: 350px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        animation: slideInRight 0.3s ease;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.2);
    `;

    if (type === 'success') {
        alertDiv.style.background = 'linear-gradient(135deg, rgba(76, 175, 80, 0.95), rgba(69, 160, 73, 0.95))';
    } else if (type === 'error') {
        alertDiv.style.background = 'linear-gradient(135deg, rgba(244, 67, 54, 0.95), rgba(211, 47, 47, 0.95))';
    } else if (type === 'warning') {
        alertDiv.style.background = 'linear-gradient(135deg, rgba(255, 152, 0, 0.95), rgba(245, 124, 0, 0.95))';
    } else {
        alertDiv.style.background = 'linear-gradient(135deg, rgba(33, 150, 243, 0.95), rgba(30, 136, 229, 0.95))';
    }

    document.body.appendChild(alertDiv);

    // Remove alert after 5 seconds
    setTimeout(() => {
        alertDiv.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.parentNode.removeChild(alertDiv);
            }
        }, 300);
    }, 5000);
}

// Add CSS for alert animations
const alertStyles = `
@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideOutRight {
    from {
        transform: translateX(0);
        opacity: 1;
    }
    to {
        transform: translateX(100%);
        opacity: 0;
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = alertStyles;
document.head.appendChild(styleSheet);

// Cursor Follower
function initCursorFollower() {
    const cursor = document.querySelector('.cursor-follower');
    if (!cursor) return;

    let mouseX = 0,
        mouseY = 0;
    let cursorX = 0,
        cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    const interactiveElements = document.querySelectorAll('a, button, .btn, .project-card, .certification-card, .skill-category-card, .skill-tag');

    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.background = 'var(--secondary)';
        });

        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.background = 'var(--primary)';
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Set Current Year
function initCurrentYear() {
    const currentYearEl = document.getElementById('currentYear');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }
}

// Performance optimization
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Error handling
window.addEventListener('error', function(e) {
    console.warn('Resource loading error:', e);
}, true);

// Image loading states
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });

        img.addEventListener('error', function() {
            this.classList.add('error');
            console.warn('Failed to load image:', this.src);
        });
    });
});

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('Service Worker registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('Service Worker registration failed: ', registrationError);
            });
    });
}

// For testing: Check if EmailJS is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (typeof emailjs !== 'undefined') {
        console.log('✅ EmailJS is loaded and ready');
        console.log('📧 Your EmailJS Setup:');
        console.log('- Service ID: service_iqapsu6');
        console.log('- Template ID: template_8rzbdy9');
        console.log('- Public Key: aG0681gVNUZSmwOsZ');
    } else {
        console.warn('⚠️ EmailJS is not loaded. Contact form will not work.');
    }
});

// Test EmailJS Connection
function testEmailJSConnection() {
    if (typeof emailjs !== 'undefined') {
        console.log('Testing EmailJS connection...');
        emailjs.send('service_iqapsu6', 'template_8rzbdy9', {
                name: 'Test User',
                email: 'test@example.com',
                subject: 'Test Subject',
                message: 'This is a test message from EmailJS',
                date: 'Test Date',
                time: 'Test Time',
                year: '2024'
            })
            .then(response => console.log('✅ EmailJS test successful:', response))
            .catch(error => console.error('❌ EmailJS test failed:', error));
    }
}