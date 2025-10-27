// Products Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Wait for header to load
    setTimeout(() => {
        // Remplir la grille des produits
        renderProducts(window.productsData, 'productsGrid');
        
        // Remplir la grille des nouveaux produits
        renderProducts(window.newProductsData, 'newProductsGrid');
        
        // Gestion des filtres
        setupFilters();
        
        // Gestion du panier
        setupCart();
        
        // Gestion de la recherche mobile
        setupMobileSearch();
        
        // Animation au scroll
        setupScrollAnimations();
        
        // Check URL parameters for category filter
        checkUrlParameters();
    }, 100);
});

// Fonction pour afficher les produits
function renderProducts(products, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = products.map(product => `
        <div class="product-card animate-fade-in-up" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<div class="product-badge ${product.badge}">${getBadgeText(product.badge)}</div>` : ''}
            </div>
            <div class="product-info">
                <span class="product-category ${product.category}">${getCategoryText(product.category)}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    ${product.originalPrice ? 
                        `<span class="price-discounted">${product.price.toFixed(2)} TND</span>
                        <span class="product-price-original">${product.originalPrice.toFixed(2)} TND</span>` :
                        `${product.price.toFixed(2)} TND`
                    }
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i>
                        Ajouter au Panier
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Ajouter les écouteurs d'événements pour les boutons "Ajouter au panier"
    container.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            const productId = parseInt(this.getAttribute('data-id'));
            const allProducts = [...window.productsData, ...window.newProductsData];
            const product = allProducts.find(p => p.id === productId);
            
            if (product && window.cart) {
                window.cart.addItem(product, 1);
                
                // Animation d'ajout
                this.innerHTML = '<i class="fas fa-check"></i> Ajouté!';
                this.classList.add('added');
                
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-cart-plus"></i> Ajouter au Panier';
                    this.classList.remove('added');
                }, 2000);
            }
        });
    });
}

// Fonction pour obtenir le texte de la catégorie
function getCategoryText(category) {
    const categories = {
        'vitamins': 'Vitamines',
        'sports': 'Nutrition Sportive',
        'beauty': 'Beauté & Soins',
        'immune': 'Système Immunitaire',
        'supplements': 'Compléments',
        'medical-devices': 'Dispositifs Médicaux'
    };
    return categories[category] || category;
}

// Fonction pour obtenir le texte du badge
function getBadgeText(badge) {
    const badges = {
        'nouveau': 'Nouveau',
        'best-seller': 'Best Seller',
        'promo': 'Promo'
    };
    return badges[badge] || badge;
}

// Configuration des filtres
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const allProductCards = document.querySelectorAll('#productsGrid .product-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Mettre à jour les boutons actifs
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrer les produits affichés
            if (category === 'all') {
                allProductCards.forEach(card => {
                    card.style.display = 'block';
                });
            } else {
                allProductCards.forEach(card => {
                    if (card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            }
        });
    });
}

// Configuration du panier
function setupCart() {
    const cartIcon = document.getElementById('cartIcon');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    const continueShopping = document.getElementById('continueShopping');
    
    // Ouvrir le panier
    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            cartOverlay.style.display = 'block';
            cartModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Fermer le panier
    function closeCartModal() {
        cartOverlay.style.display = 'none';
        cartModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', closeCartModal);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartModal);
    }
    
    if (continueShopping) {
        continueShopping.addEventListener('click', closeCartModal);
    }
}

// Configuration de la recherche mobile
function setupMobileSearch() {
    const mobileSearchToggle = document.querySelector('.mobile-search-toggle');
    const searchContainer = document.querySelector('.search-container');
    
    if (mobileSearchToggle && searchContainer) {
        mobileSearchToggle.addEventListener('click', () => {
            searchContainer.classList.toggle('active');
        });
    }
}

// Configuration des animations au scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observer les produits
    document.querySelectorAll('.animate-fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

// Check URL parameters for category filter
function checkUrlParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category) {
        const filterButton = document.querySelector(`.filter-btn[data-category="${category}"]`);
        if (filterButton) {
            filterButton.click();
        }
    }
}