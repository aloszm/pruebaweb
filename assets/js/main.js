// Victory Digital Agency - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Inicializar componentes
    initMobileMenu();
    initActiveNavigation();
    initSmoothScrolling();
    initParticleBackground();
    initTypingAnimation();
    initCounterAnimation();
    
    // Cargar componentes HTML
    loadComponents();
    
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }
    
    // Initialize Swiper for portfolio
    initPortfolioSwiper();
    
    // Load services for index page
    if (document.getElementById('services-grid') && !document.getElementById('services-container')) {
        loadServicesForIndex();
    }
    
    // Load services for services page
    if (document.getElementById('services-container')) {
        loadServicesForServicesPage();
    }
    
    // Initialize FAQ toggles
    initFAQToggles();
    
    // Initialize Cleave formatting
    initCleaveFormatting();
    
    // Initialize dynamic typing for H1
    initDynamicTyping();
});

// Menú móvil
function initMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            const isOpen = !mobileMenu.classList.contains('hidden');
            
            if (isOpen) {
                mobileMenu.classList.add('hidden');
                mobileMenuButton.querySelector('.inline-flex').classList.remove('hidden');
                mobileMenuButton.querySelector('.hidden').classList.add('hidden');
            } else {
                mobileMenu.classList.remove('hidden');
                mobileMenuButton.querySelector('.inline-flex').classList.add('hidden');
                mobileMenuButton.querySelector('.hidden').classList.remove('hidden');
            }
        });
    }
}

// Navegación activa
function initActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
            link.classList.remove('text-gray-300');
            link.classList.add('text-white');
        }
    });
}

// Scroll suave
function initSmoothScrolling() {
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
}

// Fondo de partículas
function initParticleBackground() {
    const hero = document.querySelector('.hero-section');
    if (!hero) return;
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-bg';
    hero.appendChild(particlesContainer);
    
    // Crear partículas
    for (let i = 0; i < 50; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Posición aleatoria
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    // Tamaño aleatorio
    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    // Duración de animación aleatoria
    particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    
    container.appendChild(particle);
}

// Animación de escritura
function initTypingAnimation() {
    const typingElement = document.querySelector('.typing-animation');
    if (!typingElement) return;
    
    const texts = [
        'Paquetes Emprendedor',
        'Paquetes Profesional',
        'Paquetes Empresarial',
        'Soluciones Digitales'
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeText() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }
        
        setTimeout(typeText, typeSpeed);
    }
    
    typeText();
}

// Animación de contadores
function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-counter]');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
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
    const target = parseInt(element.getAttribute('data-counter'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '') + (element.textContent.includes('%') ? '%' : '');
    }, 16);
}

// Cargar componentes HTML
async function loadComponents() {
    const components = [
        { selector: '[data-component="navbar"]', file: 'components/navbar.html' },
        { selector: '[data-component="footer"]', file: 'components/footer.html' },
        { selector: '[data-component="cta"]', file: 'components/cta.html' }
    ];
    
    for (const component of components) {
        const elements = document.querySelectorAll(component.selector);
        if (elements.length > 0) {
            try {
                const response = await fetch(component.file);
                const html = await response.text();
                elements.forEach(element => {
                    element.innerHTML = html;
                });
            } catch (error) {
                console.error(`Error loading component ${component.file}:`, error);
            }
        }
    }
    
    // Reinicializar eventos después de cargar componentes
    setTimeout(() => {
        initMobileMenu();
        initActiveNavigation();
    }, 100);
}

// Utilidades
const Utils = {
    // Debounce function
    debounce: function(func, wait, immediate) {
        let timeout;
        return function executedFunction() {
            const context = this;
            const args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    },
    
    // Throttle function
    throttle: function(func, limit) {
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
    },
    
    // Scroll to top
    scrollToTop: function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    },
    
    // Format number with commas
    formatNumber: function(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
};

// Eventos globales
window.addEventListener('scroll', Utils.throttle(function() {
    const navbar = document.querySelector('nav');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('bg-[#0F0F1A]/95');
            navbar.classList.remove('bg-[#0F0F1A]/90');
        } else {
            navbar.classList.add('bg-[#0F0F1A]/90');
            navbar.classList.remove('bg-[#0F0F1A]/95');
        }
    }
}, 100));

// Manejo de errores global
window.addEventListener('error', function(e) {
    console.error('Error global:', e.error);
});

// Exportar utilidades para uso global
window.VictoryUtils = Utils;

// Initialize Swiper for portfolio
function initPortfolioSwiper() {
    if (typeof Swiper !== 'undefined' && document.querySelector('.portfolio-swiper')) {
        const swiper = new Swiper('.portfolio-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            },
        });
    }
}

// Load services for index page
async function loadServicesForIndex() {
    try {
        const response = await fetch('data/servicios.json');
        const data = await response.json();
        const servicesGrid = document.getElementById('services-grid');
        
        if (!servicesGrid) return;
        
        // Limpiar contenedor para evitar duplicados
        servicesGrid.innerHTML = '';
        
        // Show all available services (now 3 packages)
        const services = data.servicios;
        
        services.forEach((service, index) => {
            const serviceCard = document.createElement('div');
            serviceCard.className = 'card hover-lift flex flex-col';
            serviceCard.setAttribute('data-aos', 'fade-up');
            serviceCard.setAttribute('data-aos-delay', (index * 100).toString());
            
            serviceCard.innerHTML = `
                <div class="text-4xl mb-4">${service.icono}</div>
                <h3 class="text-xl font-semibold mb-3">${service.titulo}</h3>
                <p class="text-gray-400 mb-4">${service.descripcion}</p>
                <div class="mb-4">
                    <span class="text-2xl font-bold bg-gradient-to-r ${service.gradiente} bg-clip-text text-transparent">
                        ${service.precio}
                    </span>
                </div>
                <ul class="space-y-2 mb-6 flex-grow">
                    ${service.caracteristicas.slice(0, 3).map(caracteristica => 
                        `<li class="flex items-center text-sm text-gray-300">
                            <svg class="w-4 h-4 text-[#00F0FF] mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                            </svg>
                            ${caracteristica}
                        </li>`
                    ).join('')}
                </ul>
                <div class="mt-auto">
                    <a href="contact.html" class="block w-full text-center bg-gradient-to-r ${service.gradiente} text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                        Solicitar Cotización
                    </a>
                </div>
            `;
            
            servicesGrid.appendChild(serviceCard);
        });
        
        // Reinitialize AOS for new elements
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
        
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

// Load services for services page
async function loadServicesForServicesPage() {
    try {
        const response = await fetch('data/servicios.json');
        const data = await response.json();
        const servicesContainer = document.getElementById('services-container');
        
        if (!servicesContainer) return;
        
        // Limpiar contenedor para evitar duplicados
        servicesContainer.innerHTML = '';
        
        data.servicios.forEach((service, index) => {
            const serviceCard = document.createElement('div');
            serviceCard.className = 'card hover-lift relative flex flex-col';
            serviceCard.setAttribute('data-aos', 'fade-up');
            serviceCard.setAttribute('data-aos-delay', (index * 100).toString());
            
            // Determinar el texto del botón según el paquete
            let buttonText = 'Solicitar Cotización';
            if (service.titulo === 'PAQUETE EMPRENDEDOR') {
                buttonText = 'Elegir Plan Emprendedor';
            } else if (service.titulo === 'PAQUETE PROFESIONAL') {
                buttonText = 'Elegir Plan Profesional';
            }
            
            // Agregar etiqueta "EL MÁS POPULAR" si es el paquete profesional
            const popularBadge = service.popular ? `
                <div class="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                    <span class="bg-gradient-to-r from-[#FFE500] to-[#F7971E] text-[#0F0F1A] px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                        EL MÁS POPULAR
                    </span>
                </div>
            ` : '';
            
            serviceCard.innerHTML = `
                ${popularBadge}
                <div class="flex items-start space-x-4 mb-6">
                    <div class="text-5xl">${service.icono}</div>
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold mb-2">${service.titulo}</h3>
                        <p class="text-gray-400">${service.descripcion}</p>
                    </div>
                </div>
                
                <div class="mb-6">
                    <span class="text-3xl font-bold bg-gradient-to-r ${service.gradiente} bg-clip-text text-transparent">
                        ${service.precio}
                    </span>
                </div>
                
                <div class="mb-6 flex-grow">
                    <h4 class="text-lg font-semibold mb-3 text-[#00F0FF]">Características incluidas:</h4>
                    <ul class="space-y-2">
                        ${service.caracteristicas.map(caracteristica => 
                            `<li class="flex items-center text-gray-300">
                                <svg class="w-5 h-5 text-[#00F0FF] mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                                </svg>
                                ${caracteristica}
                            </li>`
                        ).join('')}
                    </ul>
                </div>
                
                <div class="mt-auto">
                    <a href="contact.html" class="block w-full text-center bg-gradient-to-r ${service.gradiente} text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                        ${buttonText}
                    </a>
                </div>
            `;
            
            servicesContainer.appendChild(serviceCard);
        });
        
        // Reinitialize AOS for new elements
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
        
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

// FAQ Toggle Function
function initFAQToggles() {
    // Make toggleFAQ function global
    window.toggleFAQ = function(button) {
        const content = button.nextElementSibling;
        const icon = button.querySelector('svg');
        
        if (content.classList.contains('hidden')) {
            content.classList.remove('hidden');
            icon.style.transform = 'rotate(180deg)';
        } else {
            content.classList.add('hidden');
            icon.style.transform = 'rotate(0deg)';
        }
    };
}

// Show service details (placeholder function)
window.showServiceDetails = function(serviceName) {
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            title: serviceName,
            text: 'Contáctanos para obtener detalles específicos sobre este servicio.',
            icon: 'info',
            background: '#1A1A2E',
            color: '#FFFFFF',
            confirmButtonColor: '#00F0FF'
        });
    } else {
        alert(`Más información sobre: ${serviceName}\n\nContáctanos para obtener detalles específicos sobre este servicio.`);
    }
};

// Initialize Cleave.js for phone formatting
function initCleaveFormatting() {
    if (typeof Cleave !== 'undefined') {
        const phoneInput = document.getElementById('telefono');
        if (phoneInput) {
            new Cleave(phoneInput, {
                phone: true,
                phoneRegionCode: 'US'
            });
        }
    }
}

// --- INICIO: Script de Texto Dinámico para el H1 ---
function initDynamicTyping() {
    const targetElement = document.getElementById('typed-target');
    if (targetElement) {
        const words = [
            "Emprendimiento",
            "Consultorio",
            "Despacho",
            "Restaurante",
            "Inmobiliaria",
            "Consultoría",
            "Barbería",
            "Marca Personal",
            "Evento"
        ];
        let wordIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < words[wordIndex].length) {
                targetElement.textContent += words[wordIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, 120); // Velocidad de escritura
            } else {
                setTimeout(erase, 2000); // Pausa antes de borrar
            }
        }

        function erase() {
            if (charIndex > 0) {
                targetElement.textContent = words[wordIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, 80); // Velocidad de borrado
            } else {
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(type, 500); // Pausa antes de escribir la siguiente palabra
            }
        }

        // Iniciar la animación
        setTimeout(type, 500);
    }
}
// --- FIN: Script de Texto Dinámico ---