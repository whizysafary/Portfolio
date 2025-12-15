// ==========================================
// INICIALIZAÇÃO DO DOCUMENTO
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initScrollAnimations();
    initSmoothScroll();
    initSkillBars();
    initProjectCards();
    initContactForm();
    initScrollToTop();
});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================

function initNavbar() {
    const navbar = document.querySelector('.navbar-custom');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Fechar menu mobile ao clicar num link
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: false
            });
            bsCollapse.hide();
        });
    });
}

// ==========================================
// SCROLL ANIMATIONS (Intersection Observer)
// ==========================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = getAnimationForElement(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar elementos animáveis
    const animatableElements = document.querySelectorAll(
        '.project-card, .skill-item, .contact-item'
    );

    animatableElements.forEach(element => {
        observer.observe(element);
    });
}

function getAnimationForElement(element) {
    if (element.classList.contains('project-card')) {
        return 'slideInUp 0.8s ease-out forwards';
    }
    if (element.classList.contains('skill-item')) {
        return 'slideInUp 0.8s ease-out forwards';
    }
    if (element.classList.contains('contact-item')) {
        return 'slideInUp 0.8s ease-out forwards';
    }
    return 'none';
}

// ==========================================
// SMOOTH SCROLL
// ==========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// SKILL BARS ANIMATION
// ==========================================

function initSkillBars() {
    const skillBars = document.querySelectorAll('.progress-bar');
    let animated = false;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animateSkillBars();
                animated = true;
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const skillSection = document.querySelector('.skills-container');
    if (skillSection) {
        observer.observe(skillSection);
    }
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.progress-bar');
    
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
            bar.style.transition = 'width 1.5s ease-out';
            bar.style.width = width;
        }, 100);
    });
}

// ==========================================
// PROJECT CARDS HOVER EFFECTS
// ==========================================

function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach((card, index) => {
        // Adicionar delay de animação
        card.style.animationDelay = `${index * 0.1}s`;

        // Efeito hover adicional
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ==========================================
// CONTACT FORM (Simulado)
// ==========================================

function initContactForm() {
    // Adicionar validação e feedback aos links de contato
    const contactLinks = document.querySelectorAll('.contact-item a');

    contactLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Se for um link de email ou telefone, permitir ação padrão
            if (this.href.startsWith('mailto:') || this.href.startsWith('tel:')) {
                return;
            }
            
            // Adicionar feedback visual
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

function initScrollToTop() {
    // Criar botão de scroll to top
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: 0 10px 25px rgba(99, 102, 241, 0.3);
        transition: all 0.3s ease;
        z-index: 999;
    `;

    document.body.appendChild(scrollButton);

    // Mostrar/esconder botão
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollButton.style.display = 'flex';
        } else {
            scrollButton.style.display = 'none';
        }
    });

    // Scroll to top ao clicar
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Efeito hover
    scrollButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });

    scrollButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
}

// ==========================================
// ANIMAÇÕES ADICIONAIS
// ==========================================

// Adicionar animação de fade-in aos elementos ao carregar
window.addEventListener('load', function() {
    const elements = document.querySelectorAll('*');
    elements.forEach((element, index) => {
        if (element.classList.contains('hero-text') || 
            element.classList.contains('section-header')) {
            element.style.opacity = '1';
        }
    });
});

// ==========================================
// PARALLAX EFFECT (Opcional)
// ==========================================

function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    if (parallaxElements.length > 0) {
        window.addEventListener('scroll', function() {
            parallaxElements.forEach(element => {
                const scrollPosition = window.scrollY;
                const elementOffset = element.offsetTop;
                const distance = scrollPosition - elementOffset;
                
                element.style.transform = `translateY(${distance * 0.5}px)`;
            });
        });
    }
}

// Inicializar parallax se houver elementos
initParallax();

// ==========================================
// CONTADOR DE NÚMEROS (Para estatísticas)
// ==========================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ==========================================
// EFEITOS DE CURSOR CUSTOMIZADO (Opcional)
// ==========================================

function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid #6366f1;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        display: none;
    `;
    
    document.body.appendChild(cursor);

    // Mostrar cursor apenas em desktop
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.display = 'block';
            cursor.style.left = (e.clientX - 10) + 'px';
            cursor.style.top = (e.clientY - 10) + 'px';
        });

        document.addEventListener('mouseleave', () => {
            cursor.style.display = 'none';
        });
    }
}

// Inicializar cursor customizado
initCustomCursor();

// ==========================================
// OBSERVADOR DE PERFORMANCE
// ==========================================

// Lazy loading de imagens (se houver)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==========================================
// FUNÇÃO UTILITÁRIA: DEBOUNCE
// ==========================================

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

// ==========================================
// DETECTAR TEMA ESCURO DO SISTEMA
// ==========================================

function initDarkModeDetection() {
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    if (prefersDarkScheme.matches) {
        // Adicionar classe dark-mode se necessário
        // document.body.classList.add('dark-mode');
    }

    // Ouvir mudanças no tema do sistema
    prefersDarkScheme.addEventListener('change', (e) => {
        if (e.matches) {
            // Mudar para dark mode
        } else {
            // Mudar para light mode
        }
    });
}

initDarkModeDetection();

// ==========================================
// CONSOLE LOG PERSONALIZADO
// ==========================================

console.log('%c Portfólio de Whizy Safary', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cDesenvolvedor Web Frontend | HTML • CSS • JavaScript • React', 'color: #8b5cf6; font-size: 14px;');
console.log('%cObrigado por visitar! ', 'color: #ec4899; font-size: 12px;');

// ==========================================
// ANALYTICS (Opcional - Adicionar seu código)
// ==========================================

// Exemplo de rastreamento de cliques
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn-primary, .social-icon')) {
        // Aqui você pode adicionar código de analytics
        // console.log('Clique em:', e.target.textContent);
    }
});

// ==========================================
// VALIDAÇÃO DE EMAIL
// ==========================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ==========================================
// FUNÇÃO DE CÓPIA PARA CLIPBOARD
// ==========================================

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Mostrar notificação de sucesso
        showNotification('Copiado para a área de transferência!', 'success');
    }).catch(() => {
        showNotification('Erro ao copiar', 'error');
    });
}

// ==========================================
// NOTIFICAÇÕES TOAST
// ==========================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ==========================================
// PRELOAD DE IMAGENS
// ==========================================

function preloadImages(imageArray) {
    imageArray.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// ==========================================
// RESIZE LISTENER COM DEBOUNCE
// ==========================================

const handleResize = debounce(() => {
    // Executar ações ao redimensionar janela
    // console.log('Janela redimensionada');
}, 250);

window.addEventListener('resize', handleResize);

// ==========================================
// INICIALIZAÇÃO FINAL
// ==========================================

console.log('%c Portfólio carregado com sucesso!', 'color: #10b981; font-size: 12px;');
