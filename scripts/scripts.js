// Inicialización de AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });

    // Navegación suave para enlaces internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navegación del header
    const navbar = document.querySelector('.navbar');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    // Cambiar estilo del header al hacer scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Cerrar menú móvil al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth < 992) {
                navbarCollapse.classList.remove('show');
            }
        });
    });

    // Indicadores de navegación por scroll
    createScrollIndicators();

    // Navegación por teclado
    setupKeyboardNavigation();

    // Efectos de hover para las tarjetas
    setupCardHoverEffects();

    // Lazy loading para imágenes
    setupLazyLoading();

    // Smooth scroll para el contenedor principal
    setupSmoothScroll();
});

// Crear indicadores de navegación
function createScrollIndicators() {
    const sections = document.querySelectorAll('.scroll-container section');
    const indicatorsContainer = document.createElement('div');
    indicatorsContainer.className = 'scroll-indicators';
    
    sections.forEach((section, index) => {
        const indicator = document.createElement('div');
        indicator.className = 'scroll-indicator';
        indicator.setAttribute('data-section', index);
        
        indicator.addEventListener('click', () => {
            section.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
        
        indicatorsContainer.appendChild(indicator);
    });
    
    document.body.appendChild(indicatorsContainer);
    
    // Actualizar indicadores activos
    updateActiveIndicator();
}

// Actualizar indicador activo
function updateActiveIndicator() {
    const sections = document.querySelectorAll('.scroll-container section');
    const indicators = document.querySelectorAll('.scroll-indicator');
    
    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top <= 100 && rect.bottom >= 100;
        
        if (isVisible) {
            indicators.forEach(ind => ind.classList.remove('active'));
            if (indicators[index]) {
                indicators[index].classList.add('active');
            }
        }
    });
}

// Navegación por teclado
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        const sections = document.querySelectorAll('.scroll-container section');
        const currentSection = getCurrentSection();
        
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            e.preventDefault();
            if (currentSection < sections.length - 1) {
                sections[currentSection + 1].scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            if (currentSection > 0) {
                sections[currentSection - 1].scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        } else if (e.key === 'Home') {
            e.preventDefault();
            sections[0].scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        } else if (e.key === 'End') {
            e.preventDefault();
            sections[sections.length - 1].scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Obtener sección actual
function getCurrentSection() {
    const sections = document.querySelectorAll('.scroll-container section');
    let currentSection = 0;
    
    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100) {
            currentSection = index;
        }
    });
    
    return currentSection;
}

// Efectos de hover para tarjetas
function setupCardHoverEffects() {
    const cards = document.querySelectorAll('.service-card, .testimonial-card, .faq-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Lazy loading para imágenes
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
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
    
    images.forEach(img => imageObserver.observe(img));
}

// Scroll suave para el contenedor principal
function setupSmoothScroll() {
    const scrollContainer = document.querySelector('.scroll-container');
    
    if (scrollContainer) {
        let isScrolling = false;
        let scrollTimeout;
        
        scrollContainer.addEventListener('scroll', function() {
            if (!isScrolling) {
                isScrolling = true;
                updateActiveIndicator();
            }
            
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                isScrolling = false;
            }, 100);
        });
    }
}

// Efectos de parallax suave
function setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.hero-image, .portfolio-image');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Animaciones de entrada para elementos
function setupEntranceAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));
}

// Efectos de hover para botones
function setupButtonHoverEffects() {
    const buttons = document.querySelectorAll('.btn-cta, .btn-outline-primary');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Navegación por gestos táctiles (para dispositivos móviles)
function setupTouchNavigation() {
    let startY = 0;
    let endY = 0;
    const minSwipeDistance = 50;
    
    document.addEventListener('touchstart', function(e) {
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        endY = e.changedTouches[0].clientY;
        const swipeDistance = startY - endY;
        
        if (Math.abs(swipeDistance) > minSwipeDistance) {
            const sections = document.querySelectorAll('.scroll-container section');
            const currentSection = getCurrentSection();
            
            if (swipeDistance > 0 && currentSection < sections.length - 1) {
                // Swipe hacia arriba - siguiente sección
                sections[currentSection + 1].scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else if (swipeDistance < 0 && currentSection > 0) {
                // Swipe hacia abajo - sección anterior
                sections[currentSection - 1].scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
}

// Inicializar todas las funcionalidades cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    setupParallaxEffects();
    setupEntranceAnimations();
    setupButtonHoverEffects();
    setupTouchNavigation();
    
    // Actualizar indicadores cada 100ms durante el scroll
    setInterval(updateActiveIndicator, 100);
});

// Función para ir a una sección específica
function goToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Función para ir a la siguiente sección
function nextSection() {
    const sections = document.querySelectorAll('.scroll-container section');
    const currentSection = getCurrentSection();
    
    if (currentSection < sections.length - 1) {
        sections[currentSection + 1].scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Función para ir a la sección anterior
function previousSection() {
    const sections = document.querySelectorAll('.scroll-container section');
    const currentSection = getCurrentSection();
    
    if (currentSection > 0) {
        sections[currentSection - 1].scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Exportar funciones para uso global
window.goToSection = goToSection;
window.nextSection = nextSection;
window.previousSection = previousSection;
