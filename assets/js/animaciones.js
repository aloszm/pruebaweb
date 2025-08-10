// Victory Digital Agency - Custom Animations
class VictoryAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupLoadingAnimations();
        this.setupParallaxEffects();
        this.setupCounterAnimations();
        this.setupTextAnimations();
    }
    
    // Scroll-based animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Trigger specific animations based on data attributes
                    const animationType = entry.target.dataset.animate;
                    if (animationType) {
                        this.triggerAnimation(entry.target, animationType);
                    }
                }
            });
        }, observerOptions);
        
        // Observe elements with animation classes
        const animatedElements = document.querySelectorAll('[data-animate]');
        animatedElements.forEach(el => observer.observe(el));
    }
    
    // Hover effects
    setupHoverEffects() {
        // Card hover effects
        const cards = document.querySelectorAll('.card, .hover-lift');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.animateCardHover(card, true);
            });
            
            card.addEventListener('mouseleave', () => {
                this.animateCardHover(card, false);
            });
        });
        
        // Button hover effects
        const buttons = document.querySelectorAll('button, .btn, a[class*="bg-gradient"]');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                this.animateButtonHover(button, true);
            });
            
            button.addEventListener('mouseleave', () => {
                this.animateButtonHover(button, false);
            });
        });
    }
    
    // Loading animations
    setupLoadingAnimations() {
        // Animate elements on page load
        window.addEventListener('load', () => {
            this.animatePageLoad();
        });
        
        // Animate new content
        const contentObserver = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === 1) { // Element node
                        this.animateNewContent(node);
                    }
                });
            });
        });
        
        contentObserver.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
    
    // Parallax effects
    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        if (parallaxElements.length > 0) {
            window.addEventListener('scroll', this.throttle(() => {
                this.updateParallax(parallaxElements);
            }, 16));
        }
    }
    
    // Counter animations
    setupCounterAnimations() {
        const counters = document.querySelectorAll('[data-counter]');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => counterObserver.observe(counter));
    }
    
    // Text animations
    setupTextAnimations() {
        // Typing animation
        const typingElements = document.querySelectorAll('[data-typing]');
        typingElements.forEach(element => {
            this.setupTypingAnimation(element);
        });
        
        // Text reveal animation
        const textRevealElements = document.querySelectorAll('[data-text-reveal]');
        textRevealElements.forEach(element => {
            this.setupTextReveal(element);
        });
    }
    
    // Animation methods
    triggerAnimation(element, type) {
        switch (type) {
            case 'fadeIn':
                this.fadeIn(element);
                break;
            case 'slideUp':
                this.slideUp(element);
                break;
            case 'slideDown':
                this.slideDown(element);
                break;
            case 'slideLeft':
                this.slideLeft(element);
                break;
            case 'slideRight':
                this.slideRight(element);
                break;
            case 'scale':
                this.scaleIn(element);
                break;
            case 'rotate':
                this.rotateIn(element);
                break;
            case 'bounce':
                this.bounceIn(element);
                break;
            case 'pulse':
                this.pulse(element);
                break;
            default:
                this.fadeIn(element);
        }
    }
    
    // Individual animation functions
    fadeIn(element) {
        element.style.opacity = '0';
        element.style.transition = 'opacity 0.6s ease-out';
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
        });
    }
    
    slideUp(element) {
        element.style.transform = 'translateY(50px)';
        element.style.opacity = '0';
        element.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
        
        requestAnimationFrame(() => {
            element.style.transform = 'translateY(0)';
            element.style.opacity = '1';
        });
    }
    
    slideDown(element) {
        element.style.transform = 'translateY(-50px)';
        element.style.opacity = '0';
        element.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
        
        requestAnimationFrame(() => {
            element.style.transform = 'translateY(0)';
            element.style.opacity = '1';
        });
    }
    
    slideLeft(element) {
        element.style.transform = 'translateX(50px)';
        element.style.opacity = '0';
        element.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
        
        requestAnimationFrame(() => {
            element.style.transform = 'translateX(0)';
            element.style.opacity = '1';
        });
    }
    
    slideRight(element) {
        element.style.transform = 'translateX(-50px)';
        element.style.opacity = '0';
        element.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
        
        requestAnimationFrame(() => {
            element.style.transform = 'translateX(0)';
            element.style.opacity = '1';
        });
    }
    
    scaleIn(element) {
        element.style.transform = 'scale(0.8)';
        element.style.opacity = '0';
        element.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
        
        requestAnimationFrame(() => {
            element.style.transform = 'scale(1)';
            element.style.opacity = '1';
        });
    }
    
    rotateIn(element) {
        element.style.transform = 'rotate(-10deg) scale(0.8)';
        element.style.opacity = '0';
        element.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
        
        requestAnimationFrame(() => {
            element.style.transform = 'rotate(0deg) scale(1)';
            element.style.opacity = '1';
        });
    }
    
    bounceIn(element) {
        element.style.transform = 'scale(0.3)';
        element.style.opacity = '0';
        element.style.transition = 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55), opacity 0.6s ease-out';
        
        requestAnimationFrame(() => {
            element.style.transform = 'scale(1)';
            element.style.opacity = '1';
        });
    }
    
    pulse(element) {
        element.style.animation = 'pulse 2s infinite';
    }
    
    // Card hover animation
    animateCardHover(card, isHovering) {
        if (isHovering) {
            card.style.transform = 'translateY(-8px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0, 240, 255, 0.15)';
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '';
        }
    }
    
    // Button hover animation
    animateButtonHover(button, isHovering) {
        if (isHovering) {
            button.style.transform = 'translateY(-2px) scale(1.05)';
            button.style.filter = 'brightness(1.1)';
        } else {
            button.style.transform = 'translateY(0) scale(1)';
            button.style.filter = 'brightness(1)';
        }
    }
    
    // Page load animation
    animatePageLoad() {
        const hero = document.querySelector('.hero-section');
        if (hero) {
            hero.style.opacity = '0';
            hero.style.transform = 'translateY(30px)';
            hero.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            
            setTimeout(() => {
                hero.style.opacity = '1';
                hero.style.transform = 'translateY(0)';
            }, 100);
        }
        
        // Animate navigation
        const nav = document.querySelector('nav');
        if (nav) {
            nav.style.transform = 'translateY(-100%)';
            nav.style.transition = 'transform 0.6s ease-out';
            
            setTimeout(() => {
                nav.style.transform = 'translateY(0)';
            }, 200);
        }
    }
    
    // Animate new content
    animateNewContent(element) {
        if (element.classList && element.classList.contains('card')) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.4s ease-out, transform 0.4s ease-out';
            
            requestAnimationFrame(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            });
        }
    }
    
    // Parallax update
    updateParallax(elements) {
        const scrollTop = window.pageYOffset;
        
        elements.forEach(element => {
            const speed = parseFloat(element.dataset.parallax) || 0.5;
            const yPos = -(scrollTop * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }
    
    // Counter animation
    animateCounter(element) {
        const target = parseInt(element.dataset.counter);
        const duration = parseInt(element.dataset.duration) || 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            const suffix = element.textContent.match(/[+%]/) ? element.textContent.match(/[+%]/)[0] : '';
            element.textContent = Math.floor(current) + suffix;
        }, 16);
    }
    
    // Typing animation
    setupTypingAnimation(element) {
        const text = element.textContent;
        const speed = parseInt(element.dataset.typingSpeed) || 100;
        
        element.textContent = '';
        let i = 0;
        
        const typeWriter = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            }
        };
        
        // Start typing when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeWriter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(element);
    }
    
    // Text reveal animation
    setupTextReveal(element) {
        const text = element.textContent;
        const words = text.split(' ');
        
        element.innerHTML = words.map(word => 
            `<span class="word" style="opacity: 0; transform: translateY(20px); display: inline-block; transition: opacity 0.6s ease-out, transform 0.6s ease-out;">${word}</span>`
        ).join(' ');
        
        const wordElements = element.querySelectorAll('.word');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    wordElements.forEach((word, index) => {
                        setTimeout(() => {
                            word.style.opacity = '1';
                            word.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(element);
    }
    
    // Utility functions
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // Public methods for manual animation triggers
    animateElement(element, animationType, options = {}) {
        const delay = options.delay || 0;
        const duration = options.duration || 600;
        
        setTimeout(() => {
            this.triggerAnimation(element, animationType);
        }, delay);
    }
    
    // Batch animate elements
    animateElements(elements, animationType, stagger = 100) {
        elements.forEach((element, index) => {
            setTimeout(() => {
                this.triggerAnimation(element, animationType);
            }, index * stagger);
        });
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.victoryAnimations = new VictoryAnimations();
});

// Export for global use
window.VictoryAnimations = VictoryAnimations;