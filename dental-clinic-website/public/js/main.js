/**
 * LUMINA DENTAL SPA - Main JavaScript
 * Version: 1.0.0
 * 
 * This file contains all interactive functionality:
 * - Mobile Menu
 * - Scroll Animations (Reveal)
 * - Counter Animation
 * - FAQ Accordion
 * - Form Handling
 * - Smooth Scrolling
 * - Active Navigation
 * - Navbar Shadow on Scroll
 * - Gallery Scroll
 */

// ============================================
// Configuration
// ============================================
const CONFIG = {
    animationDuration: 800,
    counterDuration: 2000,
    scrollOffset: 100,
    revealThreshold: 0.1,
    revealRootMargin: '0px 0px -50px 0px'
};

// ============================================
// Utility Functions
// ============================================
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/**
 * Debounce function for performance optimization
 */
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

/**
 * Throttle function for scroll events
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// Mobile Menu
// ============================================
class MobileMenu {
    constructor() {
        this.menuBtn = $('#mobile-menu-btn');
        this.closeBtn = $('#mobile-menu-close');
        this.menu = $('#mobile-menu');
        this.overlay = $('#mobile-menu-overlay');
        this.navLinks = $$('.mobile-nav-link');
        
        this.init();
    }
    
    init() {
        // Open menu
        this.menuBtn?.addEventListener('click', () => this.open());
        
        // Close menu
        this.closeBtn?.addEventListener('click', () => this.close());
        this.overlay?.addEventListener('click', () => this.close());
        
        // Close on nav link click
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.close());
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.menu?.classList.contains('open')) {
                this.close();
            }
        });
    }
    
    open() {
        this.menu?.classList.add('open');
        this.overlay?.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    
    close() {
        this.menu?.classList.remove('open');
        this.overlay?.classList.remove('open');
        document.body.style.overflow = '';
    }
}

// ============================================
// Scroll Reveal Animation
// ============================================
class ScrollReveal {
    constructor() {
        this.elements = $$('.reveal, .reveal-left, .reveal-right');
        this.init();
    }
    
    init() {
        if ('IntersectionObserver' in window) {
            const options = {
                threshold: CONFIG.revealThreshold,
                rootMargin: CONFIG.revealRootMargin
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        // Optionally unobserve after animation
                        // observer.unobserve(entry.target);
                    }
                });
            }, options);
            
            this.elements.forEach(el => observer.observe(el));
        } else {
            // Fallback for browsers without IntersectionObserver
            this.elements.forEach(el => el.classList.add('active'));
        }
    }
}

// ============================================
// Counter Animation
// ============================================
class CounterAnimation {
    constructor() {
        this.counters = $$('.counter');
        this.animated = false;
        
        if (this.counters.length > 0) {
            this.init();
        }
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animated) {
                    this.animated = true;
                    this.animateAll();
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(this.counters[0].closest('.stats-section') || this.counters[0]);
    }
    
    animateAll() {
        this.counters.forEach(counter => this.animateCounter(counter));
    }
    
    animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = CONFIG.counterDuration;
        const startTime = performance.now();
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeOut * target);
            
            counter.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        requestAnimationFrame(updateCounter);
    }
}

// ============================================
// FAQ Accordion
// ============================================
class FAQAccordion {
    constructor() {
        this.items = $$('.faq-item');
        this.init();
    }
    
    init() {
        this.items.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question?.addEventListener('click', () => {
                const isOpen = item.classList.contains('open');
                
                // Close all other items (optional - for single open)
                // this.closeAll();
                
                // Toggle current item
                if (isOpen) {
                    this.close(item);
                } else {
                    this.open(item);
                }
            });
        });
    }
    
    open(item) {
        item.classList.add('open');
    }
    
    close(item) {
        item.classList.remove('open');
    }
    
    closeAll() {
        this.items.forEach(item => this.close(item));
    }
}

// ============================================
// Form Handling
// ============================================
class FormHandler {
    constructor() {
        this.form = $('#contact-form');
        this.appointmentForm = $('#appointment-form');
        
        if (this.form) this.initForm(this.form);
        if (this.appointmentForm) this.initForm(this.appointmentForm);
    }
    
    initForm(form) {
        form.addEventListener('submit', (e) => this.handleSubmit(e, form));
        
        // Add focus effects
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('focus', () => this.handleFocus(input, true));
            input.addEventListener('blur', () => this.handleFocus(input, false));
        });
    }
    
    handleFocus(input, isFocused) {
        const label = input.parentElement.querySelector('.form-label');
        if (label) {
            label.style.color = isFocused ? 'var(--color-primary)' : '';
        }
    }
    
    async handleSubmit(e, form) {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        if (!submitBtn) return;
        
        // Get button content
        const originalHTML = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<span class="loading-spinner"></span> Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual API call)
        try {
            await this.simulateSubmission();
            
            // Show success
            submitBtn.innerHTML = '<span class="material-symbols-outlined">check_circle</span> Request Sent!';
            submitBtn.classList.add('form-success');
            
            // Reset form
            form.reset();
            
            // Reset button after delay
            setTimeout(() => {
                submitBtn.innerHTML = originalHTML;
                submitBtn.classList.remove('form-success');
                submitBtn.disabled = false;
            }, 3000);
            
        } catch (error) {
            // Show error
            submitBtn.innerHTML = '<span class="material-symbols-outlined">error</span> Try Again';
            submitBtn.classList.add('form-error');
            
            setTimeout(() => {
                submitBtn.innerHTML = originalHTML;
                submitBtn.classList.remove('form-error');
                submitBtn.disabled = false;
            }, 3000);
        }
    }
    
    simulateSubmission() {
        return new Promise(resolve => setTimeout(resolve, 1500));
    }
}

// ============================================
// Smooth Scrolling
// ============================================
class SmoothScroll {
    constructor() {
        this.links = $$('a[href^="#"]');
        this.init();
    }
    
    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;
                
                const target = $(href);
                if (target) {
                    e.preventDefault();
                    this.scrollTo(target);
                }
            });
        });
    }
    
    scrollTo(target) {
        const offset = CONFIG.scrollOffset;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// ============================================
// Active Navigation
// ============================================
class ActiveNavigation {
    constructor() {
        this.sections = $$('section[id]');
        this.navLinks = $$('.nav-link');
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', throttle(() => this.update(), 100));
        this.update();
    }
    
    update() {
        let current = '';
        
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
}

// ============================================
// Navbar Shadow on Scroll
// ============================================
class NavbarScroll {
    constructor() {
        this.navbar = $('.navbar');
        this.init();
    }
    
    init() {
        if (!this.navbar) return;
        
        window.addEventListener('scroll', throttle(() => {
            if (window.scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        }, 100));
    }
}

// ============================================
// Gallery Scroll (for services page)
// ============================================
class GalleryScroll {
    constructor() {
        this.container = $('#gallery-container');
        this.prevBtn = $('#gallery-prev');
        this.nextBtn = $('#gallery-next');
        
        if (this.container) {
            this.init();
        }
    }
    
    init() {
        this.prevBtn?.addEventListener('click', () => this.scroll(-1));
        this.nextBtn?.addEventListener('click', () => this.scroll(1));
        
        // Mouse drag support
        this.initDrag();
    }
    
    scroll(direction) {
        const scrollAmount = 624; // Card width + gap
        this.container.scrollBy({
            left: direction * scrollAmount,
            behavior: 'smooth'
        });
    }
    
    initDrag() {
        let isDown = false;
        let startX;
        let scrollLeft;
        
        this.container.addEventListener('mousedown', (e) => {
            isDown = true;
            this.container.classList.add('active');
            startX = e.pageX - this.container.offsetLeft;
            scrollLeft = this.container.scrollLeft;
        });
        
        this.container.addEventListener('mouseleave', () => {
            isDown = false;
            this.container.classList.remove('active');
        });
        
        this.container.addEventListener('mouseup', () => {
            isDown = false;
            this.container.classList.remove('active');
        });
        
        this.container.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - this.container.offsetLeft;
            const walk = (x - startX) * 2;
            this.container.scrollLeft = scrollLeft - walk;
        });
    }
}

// ============================================
// Parallax Effect
// ============================================
class ParallaxEffect {
    constructor() {
        this.elements = $$('.parallax-bg');
        this.init();
    }
    
    init() {
        if (this.elements.length === 0) return;
        
        window.addEventListener('scroll', throttle(() => this.update(), 16));
    }
    
    update() {
        this.elements.forEach(el => {
            const rect = el.parentElement.getBoundingClientRect();
            const scrollPercent = rect.top / window.innerHeight;
            const translateY = scrollPercent * 50;
            el.style.transform = `translateY(${translateY}px)`;
        });
    }
}

// ============================================
// Animate on Load
// ============================================
class AnimateOnLoad {
    constructor() {
        this.init();
    }
    
    init() {
        // Add loaded class to body after DOM is ready
        document.body.classList.add('loaded');
        
        // Trigger animations for elements with animation classes
        const animatedElements = $$('.animate-on-scroll');
        animatedElements.forEach((el, index) => {
            el.style.animationDelay = `${index * 0.1}s`;
            el.classList.add('animate-fade-in-up');
        });
    }
}

// ============================================
// Image Lazy Loading
// ============================================
class LazyLoadImages {
    constructor() {
        this.images = $$('img[data-src]');
        this.init();
    }
    
    init() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.loadImage(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            this.images.forEach(img => observer.observe(img));
        } else {
            // Fallback
            this.images.forEach(img => this.loadImage(img));
        }
    }
    
    loadImage(img) {
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
        img.classList.add('loaded');
    }
}

// ============================================
// Back to Top Button
// ============================================
class BackToTop {
    constructor() {
        this.btn = $('#back-to-top');
        if (this.btn) {
            this.init();
        }
    }
    
    init() {
        window.addEventListener('scroll', throttle(() => {
            if (window.scrollY > 500) {
                this.btn?.classList.remove('hidden');
            } else {
                this.btn?.classList.add('hidden');
            }
        }, 100));
        
        this.btn?.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ============================================
// Testimonial Slider
// ============================================
class TestimonialSlider {
    constructor() {
        this.container = $('#testimonial-slider');
        this.dots = $$('.testimonial-dot');
        this.init();
    }
    
    init() {
        if (!this.container || this.dots.length === 0) return;
        
        let currentSlide = 0;
        const totalSlides = this.dots.length;
        
        const goToSlide = (index) => {
            currentSlide = index;
            const translateX = -index * 100;
            this.container.style.transform = `translateX(${translateX}%)`;
            
            this.dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        };
        
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => goToSlide(index));
        });
        
        // Auto-play
        setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            goToSlide(currentSlide);
        }, 5000);
    }
}

// ============================================
// Tab Component
// ============================================
class Tabs {
    constructor() {
        this.tabHeaders = $$('.tab-header');
        this.tabContents = $$('.tab-content');
        this.init();
    }
    
    init() {
        this.tabHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const tabId = header.getAttribute('data-tab');
                this.activateTab(tabId);
            });
        });
    }
    
    activateTab(tabId) {
        // Remove active from all
        this.tabHeaders.forEach(h => h.classList.remove('active'));
        this.tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active to selected
        $(`.tab-header[data-tab="${tabId}"]`)?.classList.add('active');
        $(`#${tabId}`)?.classList.add('active');
    }
}

// ============================================
// Initialize All Components
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize components
    new MobileMenu();
    new ScrollReveal();
    new CounterAnimation();
    new FAQAccordion();
    new FormHandler();
    new SmoothScroll();
    new ActiveNavigation();
    new NavbarScroll();
    new GalleryScroll();
    new ParallaxEffect();
    new AnimateOnLoad();
    new BackToTop();
    
    // Lazy load images
    new LazyLoadImages();
    
    // Console log for debugging
    console.log('Lumina Dental Spa website loaded successfully!');
});

// ============================================
// Export for potential module use
// ============================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        MobileMenu,
        ScrollReveal,
        CounterAnimation,
        FAQAccordion,
        FormHandler,
        SmoothScroll,
        ActiveNavigation,
        NavbarScroll,
        GalleryScroll,
        ParallaxEffect,
        AnimateOnLoad,
        LazyLoadImages,
        BackToTop
    };
}
