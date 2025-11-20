// Main JavaScript file for Derick Kuria's Portfolio Website
// Handles animations, interactions, and dynamic content

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initTypewriter();
    initSkillMeters();
    initAchievementCarousel();
    initMobileMenu();
    initScrollAnimations();
    initP5Background();
    
    console.log('Portfolio website initialized successfully');
});

// Typewriter effect for hero section
function initTypewriter() {
    const typedElement = document.getElementById('typed-text');
    if (typedElement) {
        const typed = new Typed('#typed-text', {
            strings: [
                'IT & Education Professional',
                'Agriculture Innovation Enthusiast',
                'Community Development Advocate',
                'Problem Solver & Educator'
            ],
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Skill meters animation
function initSkillMeters() {
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const targetWidth = progressBar.getAttribute('data-width');
                
                anime({
                    targets: progressBar,
                    width: targetWidth + '%',
                    duration: 1500,
                    easing: 'easeOutExpo',
                    delay: anime.stagger(100)
                });
                
                observer.unobserve(progressBar);
            }
        });
    }, observerOptions);
    
    skillProgressBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Achievement carousel initialization
function initAchievementCarousel() {
    const carousel = document.getElementById('achievement-carousel');
    if (carousel) {
        new Splide('#achievement-carousel', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            pauseOnHover: true,
            breakpoints: {
                1024: {
                    perPage: 2,
                    gap: '1rem'
                },
                640: {
                    perPage: 1,
                    gap: '1rem'
                }
            }
        }).mount();
    }
}

// Mobile menu functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
    }
}

// Scroll animations for various elements
function initScrollAnimations() {
    // Animate skill cards on about page
    const skillCards = document.querySelectorAll('.skill-card');
    if (skillCards.length > 0) {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    anime({
                        targets: entry.target,
                        translateY: [30, 0],
                        opacity: [0, 1],
                        duration: 800,
                        easing: 'easeOutExpo',
                        delay: anime.stagger(100)
                    });
                    skillObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        skillCards.forEach(card => {
            skillObserver.observe(card);
        });
    }
    
    // Animate project cards
    const projectCards = document.querySelectorAll('.project-card');
    if (projectCards.length > 0) {
        const projectObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    anime({
                        targets: entry.target,
                        scale: [0.95, 1],
                        opacity: [0, 1],
                        duration: 1000,
                        easing: 'easeOutExpo',
                        delay: 200
                    });
                    projectObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        projectCards.forEach(card => {
            projectObserver.observe(card);
        });
    }
    
    // Animate contact cards
    const contactCards = document.querySelectorAll('.contact-card');
    if (contactCards.length > 0) {
        const contactObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    anime({
                        targets: entry.target,
                        translateY: [40, 0],
                        opacity: [0, 1],
                        duration: 800,
                        easing: 'easeOutExpo',
                        delay: anime.stagger(150)
                    });
                    contactObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        contactCards.forEach(card => {
            contactObserver.observe(card);
        });
    }
    
    // Animate timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineItems.length > 0) {
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    anime({
                        targets: entry.target.querySelector('.timeline-content'),
                        translateX: [entry.target.classList.contains('timeline-left') ? -50 : 50, 0],
                        opacity: [0, 1],
                        duration: 1000,
                        easing: 'easeOutExpo',
                        delay: 200
                    });
                    
                    anime({
                        targets: entry.target.querySelector('.timeline-dot'),
                        scale: [0, 1],
                        duration: 600,
                        easing: 'easeOutBack',
                        delay: 400
                    });
                    
                    timelineObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        timelineItems.forEach(item => {
            timelineObserver.observe(item);
        });
    }
}

// P5.js background particles
function initP5Background() {
    const backgroundContainer = document.getElementById('p5-background');
    if (!backgroundContainer) return;
    
    new p5((sketch) => {
        let particles = [];
        let numParticles = 50;
        
        sketch.setup = function() {
            const canvas = sketch.createCanvas(sketch.windowWidth, sketch.windowHeight);
            canvas.parent('p5-background');
            
            // Create particles
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: sketch.random(sketch.width),
                    y: sketch.random(sketch.height),
                    vx: sketch.random(-0.5, 0.5),
                    vy: sketch.random(-0.5, 0.5),
                    size: sketch.random(2, 6),
                    opacity: sketch.random(0.1, 0.3)
                });
            }
        };
        
        sketch.draw = function() {
            sketch.clear();
            
            // Update and draw particles
            particles.forEach(particle => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = sketch.width;
                if (particle.x > sketch.width) particle.x = 0;
                if (particle.y < 0) particle.y = sketch.height;
                if (particle.y > sketch.height) particle.y = 0;
                
                // Draw particle
                sketch.fill(59, 130, 246, particle.opacity * 255);
                sketch.noStroke();
                sketch.circle(particle.x, particle.y, particle.size);
            });
            
            // Draw connections between nearby particles
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dist = sketch.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (dist < 100) {
                        const opacity = sketch.map(dist, 0, 100, 0.1, 0);
                        sketch.stroke(59, 130, 246, opacity * 255);
                        sketch.strokeWeight(1);
                        sketch.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };
        
        sketch.windowResized = function() {
            sketch.resizeCanvas(sketch.windowWidth, sketch.windowHeight);
        };
    });
}

// Utility functions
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
        this.style.opacity = '1';
    });
    
    img.addEventListener('error', function() {
        console.warn('Failed to load image:', this.src);
        this.style.opacity = '1';
    });
});

// Performance optimization: Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add CSS custom properties for dynamic theming
function updateThemeColors() {
    const root = document.documentElement;
    const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (isDarkMode) {
        root.style.setProperty('--bg-primary', '#1f2937');
        root.style.setProperty('--text-primary', '#f9fafb');
        root.style.setProperty('--text-secondary', '#d1d5db');
    } else {
        root.style.setProperty('--bg-primary', '#ffffff');
        root.style.setProperty('--text-primary', '#1f2937');
        root.style.setProperty('--text-secondary', '#6b7280');
    }
}

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateThemeColors);

// Initialize theme on load
updateThemeColors();

// Console welcome message
console.log('%c👋 Hello! Welcome to Derick Kuria\'s Portfolio', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
console.log('%c💻 Built with modern web technologies', 'color: #10b981; font-size: 14px;');
console.log('%c🐝 Featuring an interactive beekeeping project showcase', 'color: #f59e0b; font-size: 14px;');
console.log('%c📧 Contact: derickkuria9@gmail.com', 'color: #8b5cf6; font-size: 12px;');

// Error handling for missing elements
window.addEventListener('error', function(e) {
    console.warn('JavaScript error:', e.error);
});

// Export functions for potential external use
window.PortfolioUtils = {
    debounce,
    throttle,
    initTypewriter,
    initSkillMeters,
    initAchievementCarousel
};