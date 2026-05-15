// ============================================
// INITIALISATION & CONFIGURATIONS
// ============================================

// Élément du DOM
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');

// État du thème
let isDarkMode = true;

// ============================================
// ANIMATION TYPING - SECTION HERO
// ============================================

function initTypingAnimation() {
    const typingElement = document.querySelector('.typing');
    const words = [
        'Étudiant L2 à l\'UPC',
        'Développeur Web',
        'Producteur Musical'
    ];
    
    let wordIndex = 0;
    let letterIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            letterIndex--;
        } else {
            letterIndex++;
        }
        
        // Afficher le mot avec les lettres actuelles
        typingElement.textContent = currentWord.substring(0, letterIndex);
        
        // Vitesse de frappe
        let speed = isDeleting ? 50 : 100;
        
        // Si le mot est complet, attendre puis commencer à effacer
        if (letterIndex === currentWord.length) {
            isDeleting = true;
            speed = 1500; // Pause avant suppression
        }
        
        // Si le mot est effacé, passer au mot suivant
        if (letterIndex === 0 && isDeleting) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 500;
        }
        
        setTimeout(type, speed);
    }
    
    type();
}

// ============================================
// ANIMATION BARRE DE COMPÉTENCES
// ============================================

function animateSkillBars() {
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressValue = entry.target.getAttribute('data-progress');
                entry.target.style.width = progressValue + '%';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    skillProgressBars.forEach(bar => {
        observer.observe(bar);
    });
}

// ============================================
// NAVIGATION - EFFET ACTIVE AU SCROLL
// ============================================

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// NAVIGATION MOBILE - HAMBURGER MENU
// ============================================

function initHamburgerMenu() {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Fermer le menu quand on clique sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ============================================
// SCROLL SMOOTH & NAVBAR STICKY
// ============================================

function handleScrollEffects() {
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Ajouter ombre à la navbar au scroll
        if (scrollTop > 50) {
            navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// ============================================
// DARK MODE / LIGHT MODE
// ============================================

function initThemeToggle() {
    const themeIcon = themeToggle.querySelector('i');
    
    // Vérifier la préférence sauvegardée
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        isDarkMode = savedTheme === 'dark';
        applyTheme();
    } else {
        // Vérifier la préférence système
        isDarkMode = !window.matchMedia('(prefers-color-scheme: light)').matches;
        applyTheme();
    }
    
    themeToggle.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        applyTheme();
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    });
}

function applyTheme() {
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');
    
    if (isDarkMode) {
        body.classList.remove('light-mode');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    } else {
        body.classList.add('light-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
}

// ============================================
// FORMULAIRE DE CONTACT
// ============================================

function initContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les valeurs
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Validation simple
            if (!name || !email || !message) {
                showNotification('Veuillez remplir tous les champs', 'error');
                return;
            }
            
            // Validation email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Veuillez entrer une adresse email valide', 'error');
                return;
            }
            
            // Simulation d'envoi
            const button = contactForm.querySelector('button[type="submit"]');
            const originalText = button.innerHTML;
            button.disabled = true;
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
            
            setTimeout(() => {
                // Réinitialiser le formulaire
                contactForm.reset();
                button.disabled = false;
                button.innerHTML = originalText;
                
                // Afficher le message de succès
                showNotification('Message envoyé avec succès! Je vous recontacterai bientôt.', 'success');
            }, 1500);
        });
    }
}

// Fonction pour afficher les notifications
function showNotification(message, type) {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Styles pour la notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// ANIMATION AU SCROLL - INTERSECTION OBSERVER
// ============================================

function initIntersectionObserver() {
    // Observer pour les éléments
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observer les cartes de projets
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        observer.observe(card);
    });
    
    // Observer les cartes de services
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        observer.observe(card);
    });
    
    // Observer les éléments de compétences
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        observer.observe(item);
    });
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

function initScrollToTop() {
    // Créer le bouton scroll to top
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #7c3aed, #533483);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.2rem;
        cursor: pointer;
        display: none;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollTopBtn);
    
    // Afficher/cacher le bouton au scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'flex';
            scrollTopBtn.style.alignItems = 'center';
            scrollTopBtn.style.justifyContent = 'center';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });
    
    // Scroll to top quand on clique
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    scrollTopBtn.addEventListener('mouseover', () => {
        scrollTopBtn.style.transform = 'translateY(-5px)';
        scrollTopBtn.style.boxShadow = '0 8px 20px rgba(124, 58, 237, 0.5)';
    });
    
    scrollTopBtn.addEventListener('mouseout', () => {
        scrollTopBtn.style.transform = 'translateY(0)';
        scrollTopBtn.style.boxShadow = '0 4px 12px rgba(124, 58, 237, 0.3)';
    });
}

// ============================================
// ANIMATION PARALLAX
// ============================================

function initParallaxEffect() {
    const parallaxElements = document.querySelectorAll('.shape');
    
    window.addEventListener('scroll', () => {
        parallaxElements.forEach((element, index) => {
            const speed = (index + 1) * 0.1;
            element.style.transform = `translateY(${window.pageYOffset * speed}px)`;
        });
    });
}

// ============================================
// INITIALISATION GÉNÉRALE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('✨ Portfolio Aaron chargé avec succès!');
    
    // Initialiser toutes les fonctionnalités
    initTypingAnimation();
    initHamburgerMenu();
    updateActiveNavLink();
    handleScrollEffects();
    initThemeToggle();
    initContactForm();
    animateSkillBars();
    initIntersectionObserver();
    initScrollToTop();
    initParallaxEffect();
    
    // Animation des barres de compétences quand la section est visible
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.classList.contains('about')) {
                animateSkillBars();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        observer.observe(aboutSection);
    }
});

// ============================================
// GESTION DES ÉVÉNEMENTS SUPPLÉMENTAIRES
// ============================================

// Boutons des projets
document.querySelectorAll('.project-buttons .btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Les liens s'ouvrent naturellement
        if (this.href === '#') {
            e.preventDefault();
            showNotification('Lien non disponible pour cette démo', 'error');
        }
    });
});

// Liens des méthodes de contact
document.querySelectorAll('.contact-method').forEach(method => {
    method.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(15px)';
    });
    
    method.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});

// ============================================
// OPTIMISATIONS & CLEANUP
// ============================================

// Nettoyer les event listeners quand la page se décharge
window.addEventListener('beforeunload', () => {
    window.removeEventListener('scroll', updateActiveNavLink);
    window.removeEventListener('scroll', handleScrollEffects);
});

// Log pour vérifier que tout est chargé
console.log('📱 Portfolio responsive et dynamique');
console.log('🎨 Dark mode disponible');
console.log('⚡ Animations fluides activées');
