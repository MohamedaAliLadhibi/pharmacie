// navigation.js - Gestion de la navigation entre les pages
class NavigationSystem {
    constructor() {
        this.setupNavigation();
        this.setupCartIntegration();
    }

    setupNavigation() {
        // Navigation active
        const currentPage = this.getCurrentPage();
        this.setActiveNavigation(currentPage);
        
        // Gestion des liens
        this.setupInternalLinks();
    }

    setupCartIntegration() {
        // Intégration du panier sur toutes les pages
        this.updateCartOnAllPages();
        
        // Synchronisation des données
        this.setupDataSync();
    }

    getCurrentPage() {
        const path = window.location.pathname;
        if (path.includes('products.html')) return 'products';
        if (path.includes('cart.html')) return 'cart';
        if (path.includes('payment.html')) return 'payment';
        if (path.includes('about.html')) return 'about';
        if (path.includes('contact.html')) return 'contact';
        if (path.includes('shipment.html')) return 'shipment';
        return 'index';
    }

    setActiveNavigation(currentPage) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentPage)) {
                link.classList.add('active');
            }
        });
    }

    setupInternalLinks() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && link.href && this.isInternalLink(link.href)) {
                e.preventDefault();
                this.navigateTo(link.href);
            }
        });
    }

    isInternalLink(href) {
        return href.includes(window.location.origin) && 
               !href.includes('#') && 
               !href.includes('mailto:') && 
               !href.includes('tel:');
    }

    navigateTo(url) {
        // Animation de transition
        document.body.style.opacity = '0.7';
        document.body.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            window.location.href = url;
        }, 300);
    }

    updateCartOnAllPages() {
        // Le panier se met à jour automatiquement via cart.js
        // Cette méthode assure la cohérence visuelle
        if (window.cart) {
            window.cart.updateCartDisplay();
        }
    }

    setupDataSync() {
        // Synchroniser les données entre les pages
        window.addEventListener('storage', (e) => {
            if (e.key === 'pharmacare_cart' && window.cart) {
                window.cart.cart = JSON.parse(e.newValue || '[]');
                window.cart.updateCartDisplay();
            }
        });

        // Synchroniser au chargement
        window.addEventListener('load', () => {
            if (window.cart) {
                window.cart.updateCartDisplay();
            }
        });
    }
}

// Initialiser la navigation
new NavigationSystem();