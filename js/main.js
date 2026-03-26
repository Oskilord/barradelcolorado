/**
 * ================================
 * BARRA DEL COLORADO - MAIN JS
 * Modern Ecotourism Website
 * ================================
 */

(function() {
    'use strict';

    // --------------------------------
    // CONFIGURATION
    // --------------------------------
    const CONFIG = {
        defaultLanguage: 'es',
        scrollThreshold: 100,
        animationOffset: 100
    };

    // --------------------------------
    // LANGUAGE DATA
    // --------------------------------
    // All translatable content is stored in data-es and data-en attributes
    // in the HTML for easier maintenance

    // --------------------------------
    // DOM ELEMENTS
    // --------------------------------
    const elements = {
        navbar: document.getElementById('navbar'),
        navMenu: document.getElementById('nav-menu'),
        navToggle: document.getElementById('nav-toggle'),
        backToTop: document.getElementById('back-to-top'),
        contactForm: document.getElementById('contact-form'),
        langButtons: document.querySelectorAll('.lang-btn'),
        navLinks: document.querySelectorAll('.nav-link'),
        animatedElements: document.querySelectorAll('.animate-on-scroll')
    };

    // --------------------------------
    // STATE
    // --------------------------------
    let state = {
        currentLanguage: localStorage.getItem('language') || CONFIG.defaultLanguage,
        isMenuOpen: false
    };

    // --------------------------------
    // LANGUAGE SWITCHER
    // --------------------------------
    function setLanguage(lang) {
        state.currentLanguage = lang;
        localStorage.setItem('language', lang);
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
        
        // Update all elements with translation data
        const translatableElements = document.querySelectorAll('[data-es], [data-en]');
        
        translatableElements.forEach(element => {
            const translation = element.getAttribute(`data-${lang}`);
            if (translation) {
                // Check if element is an input with placeholder
                if (element.placeholder !== undefined) {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });
        
        // Update active state on language buttons
        elements.langButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    }

    function initLanguage() {
        // Set initial language
        setLanguage(state.currentLanguage);
        
        // Add click handlers to language buttons
        elements.langButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.dataset.lang;
                if (lang !== state.currentLanguage) {
                    setLanguage(lang);
                }
            });
        });
    }

    // --------------------------------
    // NAVIGATION
    // --------------------------------
    function handleNavbarScroll() {
        const scrolled = window.scrollY > CONFIG.scrollThreshold;
        elements.navbar.classList.toggle('scrolled', scrolled);
    }

    function toggleMobileMenu() {
        state.isMenuOpen = !state.isMenuOpen;
        elements.navMenu.classList.toggle('active', state.isMenuOpen);
        elements.navToggle.classList.toggle('active', state.isMenuOpen);
        document.body.style.overflow = state.isMenuOpen ? 'hidden' : '';
    }

    function closeMobileMenu() {
        state.isMenuOpen = false;
        elements.navMenu.classList.remove('active');
        elements.navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }

    function initNavigation() {
        // Scroll handler for navbar
        window.addEventListener('scroll', handleNavbarScroll, { passive: true });
        handleNavbarScroll(); // Initial check
        
        // Mobile menu toggle
        if (elements.navToggle) {
            elements.navToggle.addEventListener('click', toggleMobileMenu);
        }
        
        // Close mobile menu when clicking nav links
        elements.navLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const navbarHeight = elements.navbar.offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // --------------------------------
    // BACK TO TOP BUTTON
    // --------------------------------
    function handleBackToTop() {
        const visible = window.scrollY > 500;
        elements.backToTop.classList.toggle('visible', visible);
    }

    function initBackToTop() {
        if (!elements.backToTop) return;
        
        window.addEventListener('scroll', handleBackToTop, { passive: true });
        
        elements.backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --------------------------------
    // SCROLL ANIMATIONS
    // --------------------------------
    function checkAnimation() {
        elements.animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - CONFIG.animationOffset) {
                element.classList.add('animated');
            }
        });
    }

    function initScrollAnimations() {
        // Check on scroll
        window.addEventListener('scroll', checkAnimation, { passive: true });
        
        // Initial check
        checkAnimation();
    }

    // --------------------------------
    // CONTACT FORM
    // --------------------------------
    function initContactForm() {
        if (!elements.contactForm) return;
        
        elements.contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                message: formData.get('message')
            };
            
            // Validate
            if (!data.name || !data.email || !data.message) {
                showNotification(
                    state.currentLanguage === 'es' 
                        ? 'Por favor complete todos los campos' 
                        : 'Please fill in all fields',
                    'error'
                );
                return;
            }
            
            if (!isValidEmail(data.email)) {
                showNotification(
                    state.currentLanguage === 'es' 
                        ? 'Por favor ingrese un correo válido' 
                        : 'Please enter a valid email',
                    'error'
                );
                return;
            }
            
            // Simulate form submission
            // In a real implementation, replace this with actual form handling
            // e.g., send to a backend API, Formspree, Netlify Forms, etc.
            
            const submitBtn = this.querySelector('.btn-submit');
            const originalContent = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                submitBtn.innerHTML = originalContent;
                submitBtn.disabled = false;
                
                showNotification(
                    state.currentLanguage === 'es' 
                        ? '¡Mensaje enviado! Nos pondremos en contacto pronto.' 
                        : 'Message sent! We will contact you soon.',
                    'success'
                );
                
                this.reset();
            }, 1500);
            
            // Log data for development
            console.log('Form submission data:', data);
        });
    }

    // --------------------------------
    // UTILITIES
    // --------------------------------
    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelector('.notification');
        if (existing) {
            existing.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close" aria-label="Close">&times;</button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            bottom: 2rem;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
            color: white;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            gap: 1rem;
            z-index: 10000;
            opacity: 0;
            transition: all 0.3s ease;
            max-width: 90%;
        `;
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            line-height: 1;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(-50%) translateY(0)';
            notification.style.opacity = '1';
        });
        
        // Close button
        closeBtn.addEventListener('click', () => {
            closeNotification(notification);
        });
        
        // Auto close after 5 seconds
        setTimeout(() => closeNotification(notification), 5000);
    }

    function closeNotification(notification) {
        notification.style.transform = 'translateX(-50%) translateY(100px)';
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }

    // --------------------------------
    // INTERSECTION OBSERVER (Alternative Animation Method)
    // --------------------------------
    function initIntersectionObserver() {
        if (!('IntersectionObserver' in window)) {
            // Fallback for older browsers
            elements.animatedElements.forEach(el => el.classList.add('animated'));
            return;
        }
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    // Optional: unobserve after animation
                    // observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '-50px'
        });
        
        elements.animatedElements.forEach(el => observer.observe(el));
    }

    // --------------------------------
    // LAZY LOADING IMAGES
    // --------------------------------
    function initLazyLoading() {
        if ('loading' in HTMLImageElement.prototype) {
            // Native lazy loading supported
            const images = document.querySelectorAll('img[loading="lazy"]');
            images.forEach(img => {
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
            });
        } else {
            // Fallback with Intersection Observer
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            
            if (!('IntersectionObserver' in window)) {
                lazyImages.forEach(img => {
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                    }
                });
                return;
            }
            
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                        }
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }

    // --------------------------------
    // ACTIVE NAVIGATION LINK HIGHLIGHT
    // --------------------------------
    function initActiveNavHighlight() {
        const sections = document.querySelectorAll('section[id]');
        
        function highlightNav() {
            const scrollY = window.scrollY;
            const navHeight = elements.navbar.offsetHeight;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - navHeight - 100;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    elements.navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }
        
        window.addEventListener('scroll', highlightNav, { passive: true });
    }

    // --------------------------------
    // PRELOADER (Optional)
    // --------------------------------
    function initPreloader() {
        const preloader = document.getElementById('preloader');
        if (!preloader) return;
        
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        });
    }

    // --------------------------------
    // KEYBOARD NAVIGATION
    // --------------------------------
    function initKeyboardNavigation() {
        // Close mobile menu with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && state.isMenuOpen) {
                closeMobileMenu();
            }
        });
    }

    // --------------------------------
    // INITIALIZE
    // --------------------------------
    function init() {
        // Wait for DOM to be fully loaded
        document.addEventListener('DOMContentLoaded', () => {
            initLanguage();
            initNavigation();
            initBackToTop();
            initIntersectionObserver();
            initContactForm();
            initLazyLoading();
            initActiveNavHighlight();
            initPreloader();
            initKeyboardNavigation();
            
            console.log('🌿 Barra del Colorado Website Initialized');
            console.log(`📍 Current Language: ${state.currentLanguage.toUpperCase()}`);
        });
    }

    // Start the application
    init();

})();

// --------------------------------
// SERVICE WORKER (Optional - for offline support)
// --------------------------------
// Uncomment this section if you want to add offline support
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker registered:', registration.scope);
            })
            .catch(error => {
                console.log('ServiceWorker registration failed:', error);
            });
    });
}
*/
