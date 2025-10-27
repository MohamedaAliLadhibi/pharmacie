// header.js - Enhanced version with cart functionality
console.log("header.js is loading...");

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM is ready, loading header...");
    loadHeader();
});

function loadHeader() {
    console.log("Fetching header.html...");
    
    fetch('header.html')
        .then(response => {
            console.log("Response status:", response.status);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(html => {
            console.log("✅ Header loaded successfully!");
            document.getElementById('header-container').innerHTML = html;
            initializeHeader();
            initializeCart(); // Initialize cart after header loads
        })
        .catch(error => {
            console.error('Error loading header:', error);
            createFallbackHeader();
        });
}

function initializeHeader() {
    console.log("Initializing header functionality...");
    
    // Update active navigation link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Mobile search toggle
    const mobileSearchToggle = document.querySelector('.mobile-search-toggle');
    const searchContainer = document.querySelector('.search-container');
    
    if (mobileSearchToggle && searchContainer) {
        mobileSearchToggle.addEventListener('click', () => {
            searchContainer.classList.toggle('active');
        });
    }
    
    console.log("Header initialization complete");
}

function initializeCart() {
    console.log("Initializing cart functionality...");
    
    // Initialize cart if it doesn't exist
    if (!window.cart) {
        window.cart = new Cart();
    }
    
    // Setup cart event listeners
    setupCartEventListeners();
}

function setupCartEventListeners() {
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

function createFallbackHeader() {
    console.log("Creating fallback header...");
    const headerContainer = document.getElementById("header-container");
    headerContainer.innerHTML = `
        <header style="background: #2c5aa0; color: white; padding: 15px 0; position: sticky; top: 0; z-index: 1000;">
            <div style="max-width: 1200px; margin: 0 auto; padding: 0 20px; display: flex; justify-content: space-between; align-items: center;">
                <a href="index.html" style="color: white; text-decoration: none; font-weight: bold; font-size: 1.5rem; display: flex; align-items: center;">
                    <i class="fas fa-prescription-bottle-alt" style="margin-right: 10px;"></i>
                    Tunisia health shop
                </a>
                <nav>
                    <ul style="display: flex; list-style: none; gap: 20px; margin: 0; padding: 0;">
                        <li><a href="index.html" style="color: white; text-decoration: none; padding: 5px 10px;">Accueil</a></li>
                        <li><a href="products.html" style="color: white; text-decoration: none; padding: 5px 10px;">Produits</a></li>
                        <li><a href="about.html" style="color: white; text-decoration: none; padding: 5px 10px;">À Propos</a></li>
                        <li><a href="contact.html" style="color: white; text-decoration: none; padding: 5px 10px;">Contact</a></li>
                    </ul>
                </nav>
                <div class="header-actions">
                    <div class="cart-icon" style="position: relative; cursor: pointer; font-size: 1.5rem;">
                        <i class="fas fa-shopping-cart"></i>
                        <span class="cart-count" style="position: absolute; top: -8px; right: -8px; background: #e74c3c; color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 0.8rem;">0</span>
                    </div>
                </div>
            </div>
        </header>
    `;
}

// Cart class (should be in a separate cart.js file, but included here for simplicity)
class Cart {
    constructor() {
        this.items = [];
        this.loadFromStorage();
        this.updateCartDisplay();
    }

    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }
        
        this.saveToStorage();
        this.updateCartDisplay();
        this.showCartIndicator(`${product.name} ajouté au panier`);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToStorage();
        this.updateCartDisplay();
    }

    updateQuantity(productId, quantity) {
        if (quantity <= 0) {
            this.removeItem(productId);
            return;
        }
        
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
            this.saveToStorage();
            this.updateCartDisplay();
        }
    }

    clear() {
        this.items = [];
        this.saveToStorage();
        this.updateCartDisplay();
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    saveToStorage() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    loadFromStorage() {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) {
            this.items = JSON.parse(storedCart);
        }
    }

    updateCartDisplay() {
        // Mettre à jour le compteur du panier
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            cartCount.textContent = this.getTotalItems();
        }

        // Mettre à jour le modal du panier s'il est ouvert
        this.updateCartModal();
    }

    updateCartModal() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        if (cartItems && cartTotal) {
            if (this.items.length === 0) {
                cartItems.innerHTML = '<div class="cart-empty"><i class="fas fa-shopping-cart"></i><h3>Votre panier est vide</h3><p>Ajoutez des produits pour commencer vos achats</p></div>';
                cartTotal.textContent = '0.00 TND';
            } else {
                cartItems.innerHTML = this.items.map(item => `
                    <div class="cart-item">
                        <div class="cart-item-image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-details">
                            <h3 class="cart-item-title">${item.name}</h3>
                            <div class="cart-item-price">${item.price.toFixed(2)} TND</div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                                <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                                <button class="quantity-btn increase" data-id="${item.id}">+</button>
                                <button class="remove-item" data-id="${item.id}">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('');
                
                cartTotal.textContent = `${this.getTotal().toFixed(2)} TND`;
                
                // Add event listeners for cart items
                this.setupCartItemEventListeners();
            }
        }
    }

    setupCartItemEventListeners() {
        document.querySelectorAll('.quantity-btn.decrease').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                const item = this.items.find(item => item.id === id);
                if (item) {
                    this.updateQuantity(id, item.quantity - 1);
                }
            });
        });
        
        document.querySelectorAll('.quantity-btn.increase').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                const item = this.items.find(item => item.id === id);
                if (item) {
                    this.updateQuantity(id, item.quantity + 1);
                }
            });
        });
        
        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                const quantity = parseInt(e.target.value);
                if (!isNaN(quantity) && quantity > 0) {
                    this.updateQuantity(id, quantity);
                }
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.closest('.remove-item').getAttribute('data-id'));
                this.removeItem(id);
            });
        });
    }

    showCartIndicator(message) {
        const indicator = document.getElementById('cartIndicator');
        if (indicator) {
            indicator.textContent = message;
            indicator.style.display = 'block';
            
            setTimeout(() => {
                indicator.style.display = 'none';
            }, 3000);
        }
    }
}

// Make cart available globally
window.Cart = Cart;
window.updateHeaderCartCount = function(count) {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = count;
    }
};