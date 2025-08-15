// Premium Interactive Effects for Brew&View Website
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Brew&View Premium Website Loaded');
    
    // Initialize all premium features
    initScrollAnimations();
    initHeaderEffects();
    initSmoothScrolling();
    initPremiumButtonEffects();
    initParallaxEffects();
    initGlassCardEffects();
    initFormEffects();
    initAdvancedAnimations();
    initMouseTracker();
    initPreloaderEffect();
});

// Advanced Scroll Animations with Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = parseInt(element.dataset.delay) || 0;
                
                setTimeout(() => {
                    element.classList.add('animate-in');
                    element.style.animationDelay = delay + 'ms';
                }, delay);
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll([
        '.animate-fade-up',
        '.animate-slide-up', 
        '.animate-slide-left',
        '.animate-scale-up'
    ].join(','));
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Premium Header Effects
function initHeaderEffects() {
    const header = document.getElementById('header');
    const logo = document.querySelector('.diamond-icon');
    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateHeader() {
        const currentScrollY = window.scrollY;
        
        // Glassmorphism effect enhancement
        if (currentScrollY > 50) {
            header.style.background = 'rgba(10, 15, 28, 0.95)';
            header.style.backdropFilter = 'blur(25px)';
            header.style.borderBottom = '1px solid rgba(255, 10, 84, 0.2)';
            header.style.boxShadow = '0 4px 32px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.background = 'rgba(10, 15, 28, 0.9)';
            header.style.backdropFilter = 'blur(20px)';
            header.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
            header.style.boxShadow = 'none';
        }
        
        // Header hide/show with premium animation
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            header.style.transform = 'translateY(-100%)';
            header.style.opacity = '0.9';
        } else {
            header.style.transform = 'translateY(0)';
            header.style.opacity = '1';
        }
        
        // Logo rotation based on scroll
        if (logo) {
            const rotation = (currentScrollY * 0.2) % 360;
            logo.style.transform = `rotate(${45 + rotation}deg)`;
        }
        
        lastScrollY = currentScrollY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    });
}

// Enhanced Smooth Scrolling
function initSmoothScrolling() {
    // Add smooth scrolling to navigation links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Add visual feedback
                link.style.color = '#ff0a54';
                setTimeout(() => {
                    link.style.color = '';
                }, 1000);
            }
        });
    });
}

// Premium Button Effects
function initPremiumButtonEffects() {
    const buttons = document.querySelectorAll('.premium-btn, .contact-btn');
    
    buttons.forEach(button => {
        // Ripple effect
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.4);
                transform: scale(0);
                animation: rippleEffect 0.8s ease-out;
                pointer-events: none;
                z-index: 10;
            `;
            
            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 800);
        });
        
        // Premium hover effects
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
            this.style.filter = 'brightness(1.1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.filter = 'brightness(1)';
        });
    });
    
   // CTA Button Actions
    // Updated CTA Button Actions - scroll to contact form instead of WhatsApp
    document.querySelectorAll('.hero__cta').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            // Smooth scroll to contact form section
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                const headerOffset = 100; // Adjust to fixed header height if needed
                const elementPosition = contactSection.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

}

// Advanced Parallax Effects
function initParallaxEffects() {
    const hero = document.querySelector('.hero');
    const heroParticles = document.querySelector('.hero__particles');
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        const particleRate = scrolled * 0.2;
        
        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
        }
        
        if (heroParticles) {
            heroParticles.style.transform = `translateY(${particleRate}px) rotate(${scrolled * 0.05}deg)`;
        }
        
        // Dynamic color shifting based on scroll
        const scrollPercent = Math.min(scrolled / (document.body.scrollHeight - window.innerHeight), 1);
        const hue = 320 + (scrollPercent * 40); // Red to purple range
        document.documentElement.style.setProperty('--vibrant-red', `hsl(${hue}, 95%, 60%)`);
        
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
}

// Glass Card Interactive Effects
function initGlassCardEffects() {
    const glassCards = document.querySelectorAll('.glass-card');
    
    glassCards.forEach(card => {
        // 3D tilt effect on mouse move
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `
                translateY(-10px) 
                scale(1.02) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg)
                perspective(1000px)
            `;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'translateY(0) scale(1) rotateX(0) rotateY(0)';
        });
        
        // Enhanced glow effects
        card.addEventListener('mouseenter', function() {
            const cardGlow = card.querySelector('.card-glow');
            if (cardGlow) {
                cardGlow.style.opacity = '0.8';
                cardGlow.style.filter = 'blur(20px)';
            }
            
            // Icon animation
            const icon = card.querySelector('.feature-icon, .service-icon');
            if (icon) {
                icon.style.transform = 'scale(1.3) rotate(15deg)';
                icon.style.filter = 'drop-shadow(0 0 30px rgba(255, 10, 84, 0.6))';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const cardGlow = card.querySelector('.card-glow');
            if (cardGlow) {
                cardGlow.style.opacity = '0';
                cardGlow.style.filter = 'blur(10px)';
            }
            
            const icon = card.querySelector('.feature-icon, .service-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.filter = 'drop-shadow(0 0 15px rgba(255, 10, 84, 0.3))';
            }
        });
    });
}

// Premium Form Effects
function initFormEffects() {
    const form = document.querySelector('.contact__form');
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        // Enhanced focus effects
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
            this.style.borderColor = '#ff0a54';
            this.style.boxShadow = '0 0 30px rgba(255, 10, 84, 0.3)';
            
            const glow = this.parentElement.querySelector('.input-glow');
            if (glow) {
                glow.style.opacity = '0.5';
            }
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
            this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            this.style.boxShadow = 'none';
            
            const glow = this.parentElement.querySelector('.input-glow');
            if (glow) {
                glow.style.opacity = '0';
            }
        });
        
        // Typing effects
        input.addEventListener('input', function() {
            if (this.value.length > 0) {
                this.style.borderColor = 'rgba(0, 255, 136, 0.5)';
            } else {
                this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            }
        });
    });
    
    // Form submission with animation
   form.addEventListener('submit', function(e) {
    // Option 1: Remove preventDefault, allow normal submit:
    // (let Formspree handle submission, and redirect to thankyou or show confirmation)
    // e.preventDefault();  <-- REMOVE THIS LINE

    // Optionally, before submit, add a loading state:
    const submitBtn = form.querySelector('.premium-btn');
    const originalText = submitBtn.querySelector('span').textContent;
    submitBtn.querySelector('span').textContent = 'Sending...';
    submitBtn.style.background = 'linear-gradient(135deg, #ff0a54, #e63946)';
    submitBtn.disabled = true;

    // After this, the form will POST to Formspree and the browser will redirect accordingly.
});

}

// Advanced Animation Triggers
function initAdvancedAnimations() {
    // Testimonial stars animation
    document.querySelectorAll('.testimonial-stars').forEach(stars => {
        stars.addEventListener('mouseenter', function() {
            this.style.animation = 'starShine 1s ease-in-out';
            this.style.filter = 'drop-shadow(0 0 20px rgba(255, 10, 84, 0.8))';
        });
        
        stars.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });
    
    // Portfolio card hover effects
    document.querySelectorAll('.portfolio-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            const tags = card.querySelectorAll('.feature-tag');
            tags.forEach((tag, index) => {
                setTimeout(() => {
                    tag.style.transform = 'scale(1.1)';
                    tag.style.backgroundColor = 'rgba(255, 10, 84, 0.2)';
                    tag.style.borderColor = 'rgba(255, 10, 84, 0.5)';
                }, index * 100);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            const tags = card.querySelectorAll('.feature-tag');
            tags.forEach(tag => {
                tag.style.transform = 'scale(1)';
                tag.style.backgroundColor = 'rgba(255, 10, 84, 0.1)';
                tag.style.borderColor = 'rgba(255, 10, 84, 0.3)';
            });
        });
    });
}

// Mouse Tracker Effect
function initMouseTracker() {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-glow';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(255, 10, 84, 0.8) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: screen;
        transition: all 0.1s ease;
    `;
    document.body.appendChild(cursor);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Enhanced cursor on interactive elements
    document.querySelectorAll('button, a, .glass-card').forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.background = 'radial-gradient(circle, rgba(255, 10, 84, 1) 0%, transparent 70%)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'radial-gradient(circle, rgba(255, 10, 84, 0.8) 0%, transparent 70%)';
        });
    });
}

// Preloader Effect
function initPreloaderEffect() {
    document.body.style.overflow = 'hidden';
    document.body.style.opacity = '0';
    
    window.addEventListener('load', function() {
        setTimeout(() => {
            document.body.style.transition = 'opacity 1s ease';
            document.body.style.opacity = '1';
            document.body.style.overflow = 'visible';
            
            // Trigger hero animations
            const heroTitle = document.querySelector('.hero__title');
            const heroDescription = document.querySelector('.hero__description');
            const heroButton = document.querySelector('.hero__cta');
            
            if (heroTitle) heroTitle.style.animation = 'fadeUp 1s ease forwards';
            if (heroDescription) heroDescription.style.animation = 'fadeUp 1s 0.3s ease forwards';
            if (heroButton) heroButton.style.animation = 'fadeUp 1s 0.6s ease forwards';
        }, 500);
    });
}

// Performance Optimizations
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

// Keyboard Navigation Enhancement
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Add dynamic CSS for animations
const dynamicCSS = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes starShine {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
    
    .animate-in {
        opacity: 1 !important;
    }
    
    .keyboard-navigation *:focus {
        outline: 2px solid #ff0a54 !important;
        outline-offset: 2px;
    }
    
    .focused label {
        color: #ff0a54 !important;
    }
    
    @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
`;

// Inject dynamic styles
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicCSS;
document.head.appendChild(styleSheet);

// Error Handling
window.addEventListener('error', function(e) {
    console.error('Premium website error:', e.error);
});

// Performance monitoring
const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
        if (entry.entryType === 'navigation') {
            console.log('🚀 Page Load Performance:', entry.loadEventEnd - entry.loadEventStart, 'ms');
        }
    }
});

observer.observe({entryTypes: ['navigation']});

// Contact form phone integration
document.querySelector('a[href^="tel:"]').addEventListener('click', function(e) {
    // Analytics tracking could go here
    console.log('📞 Phone call initiated');
    
    // Visual feedback
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 200);
});

// Social sharing (for future use)
function shareWebsite() {
    if (navigator.share) {
        navigator.share({
            title: 'Brew&View - Premium Web Design',
            text: 'Transform your cafe\'s online presence with stunning, professional websites',
            url: window.location.href
        });
    }
}

// Intersection Observer for advanced animations
const advancedObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('section').forEach(section => {
    advancedObserver.observe(section);
});

console.log('✨ Brew&View Premium Website Fully Loaded with Advanced Features!');

// Export functions for potential future use
window.BrewViewEffects = {
    shareWebsite,
    initScrollAnimations,
    initPremiumButtonEffects
};