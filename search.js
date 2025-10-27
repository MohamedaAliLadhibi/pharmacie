// Fonctionnalités de Recherche Avancées
class ProductSearch {
    constructor() {
        this.products = [];
        this.filters = {
            category: 'all',
            price: 'all',
            sort: 'name'
        };
        this.init();
    }

    init() {
        this.products = window.products || [];
        this.bindEvents();
        this.applyURLFilters();
        this.initializeSearch();
    }

    bindEvents() {
        // Filtres
        document.addEventListener('change', (e) => {
            if (e.target.id === 'categoryFilter') {
                this.filters.category = e.target.value;
                this.applyFilters();
            }
            if (e.target.id === 'priceFilter') {
                this.filters.price = e.target.value;
                this.applyFilters();
            }
            if (e.target.id === 'sortFilter') {
                this.filters.sort = e.target.value;
                this.applyFilters();
            }
        });

        // Filtres par catégorie
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                const category = e.target.dataset.category;
                this.filters.category = category;
                this.applyFilters();
            }
        });
    }

    initializeSearch() {
        const searchContainer = document.querySelector('.search-container');
        if (!searchContainer) return;

        const searchInput = searchContainer.querySelector('.search-input');
        const searchButton = searchContainer.querySelector('.search-button');
        const searchResults = searchContainer.querySelector('.search-results');
        const mobileSearchToggle = document.querySelector('.mobile-search-toggle');

        let searchTimeout;

        // Recherche en temps réel
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            const query = e.target.value.trim();

            if (query.length < 2) {
                this.hideSearchResults();
                return;
            }

            searchTimeout = setTimeout(() => {
                this.performSearch(query);
            }, 300);
        });

        // Recherche au clic
        searchButton.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                this.navigateToSearch(query);
            }
        });

        // Recherche avec Enter
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const query = searchInput.value.trim();
                if (query) {
                    this.navigateToSearch(query);
                }
            }
        });

        // Recherche mobile
        if (mobileSearchToggle) {
            mobileSearchToggle.addEventListener('click', () => {
                searchContainer.classList.toggle('active');
                if (searchContainer.classList.contains('active')) {
                    searchInput.focus();
                }
            });
        }

        // Clic externe pour fermer les résultats
        document.addEventListener('click', (e) => {
            if (!searchContainer.contains(e.target)) {
                this.hideSearchResults();
            }
        });

        // Catégories rapides
        this.setupQuickSearch();
    }

    performSearch(query) {
        const results = this.searchProducts(query);
        this.displaySearchResults(results, query);
    }

    searchProducts(query) {
        const searchTerm = query.toLowerCase();
        
        return this.products.filter(product => {
            const nameMatch = product.name.toLowerCase().includes(searchTerm);
            const descMatch = product.description.toLowerCase().includes(searchTerm);
            const categoryMatch = this.getCategoryName(product.category).toLowerCase().includes(searchTerm);
            
            return nameMatch || descMatch || categoryMatch;
        });
    }

    displaySearchResults(results, query) {
        const searchResults = document.querySelector('.search-results');
        if (!searchResults) return;

        if (results.length === 0) {
            searchResults.innerHTML = this.getNoResultsHTML(query);
        } else {
            searchResults.innerHTML = results.slice(0, 5).map(product => `
                <div class="search-result-item" data-id="${product.id}">
                    <div class="search-result-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="search-result-info">
                        <div class="search-result-name">${product.name}</div>
                        <div class="search-result-category">${this.getCategoryName(product.category)}</div>
                    </div>
                    <div class="search-result-price">${product.price.toFixed(2)} TND</div>
                </div>
            `).join('');

            // Événements sur les résultats
            searchResults.querySelectorAll('.search-result-item').forEach(item => {
                item.addEventListener('click', () => {
                    const productId = parseInt(item.dataset.id);
                    this.navigateToProduct(productId);
                });
            });
        }

        searchResults.classList.add('active');
    }

    hideSearchResults() {
        const searchResults = document.querySelector('.search-results');
        if (searchResults) {
            searchResults.classList.remove('active');
        }
    }

    navigateToSearch(query) {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }

    navigateToProduct(productId) {
        window.location.href = `products.html?product=${productId}`;
    }

    applyURLFilters() {
        const urlParams = new URLSearchParams(window.location.search);
        const search = urlParams.get('search');
        const category = urlParams.get('category');
        const productId = urlParams.get('product');

        if (search) {
            document.querySelector('.search-input').value = search;
            this.performProductSearch(search);
        }

        if (category) {
            this.filters.category = category;
            const categoryFilter = document.getElementById('categoryFilter');
            if (categoryFilter) categoryFilter.value = category;
            this.applyFilters();
        }

        if (productId) {
            this.highlightProduct(parseInt(productId));
        }
    }

    performProductSearch(query) {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        const results = this.searchProducts(query);
        
        if (results.length === 0) {
            productsGrid.innerHTML = this.getNoResultsPageHTML(query);
        } else {
            productsGrid.innerHTML = results.map(product => 
                this.createProductCard(product)
            ).join('');
            
            this.showResultsCount(results.length, query);
            this.showSearchHeader();
        }
    }

    applyFilters() {
        let filteredProducts = [...this.products];

        // Filtre par catégorie
        if (this.filters.category !== 'all') {
            filteredProducts = filteredProducts.filter(
                product => product.category === this.filters.category
            );
        }

        // Filtre par prix
        if (this.filters.price !== 'all') {
            filteredProducts = filteredProducts.filter(product => {
                const price = product.price;
                switch (this.filters.price) {
                    case '0-25': return price < 25;
                    case '25-50': return price >= 25 && price < 50;
                    case '50-100': return price >= 50 && price < 100;
                    case '100+': return price >= 100;
                    default: return true;
                }
            });
        }

        // Tri
        filteredProducts = this.sortProducts(filteredProducts, this.filters.sort);

        this.displayFilteredResults(filteredProducts);
    }

    sortProducts(products, sortBy) {
        return products.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'name-desc':
                    return b.name.localeCompare(a.name);
                case 'price':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                default:
                    return 0;
            }
        });
    }

    displayFilteredResults(products) {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        productsGrid.innerHTML = products.map(product => 
            this.createProductCard(product)
        ).join('');
        
        this.showResultsCount(products.length);
    }

    createProductCard(product) {
        return `
            <div class="product-card animate-fade-in-up">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <span class="product-category">${this.getCategoryName(product.category)}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">${product.price.toFixed(2)} TND</div>
                    <div class="product-actions">
                        <button class="add-to-cart" data-id="${product.id}">
                            <i class="fas fa-cart-plus"></i>
                            Ajouter au Panier
                        </button>
                        <button class="view-details">
                            <i class="fas fa-eye"></i>
                            Détails
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    showResultsCount(count, query = '') {
        let resultsHeader = document.getElementById('searchResultsHeader');
        if (!resultsHeader) {
            this.createSearchHeader();
            resultsHeader = document.getElementById('searchResultsHeader');
        }

        const resultsCount = resultsHeader.querySelector('.search-results-count');
        if (query) {
            resultsCount.textContent = `${count} produit(s) trouvé(s) pour "${query}"`;
        } else {
            resultsCount.textContent = `${count} produit(s) trouvé(s)`;
        }

        this.showSearchHeader();
    }

    createSearchHeader() {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        const searchHeader = document.createElement('div');
        searchHeader.id = 'searchResultsHeader';
        searchHeader.className = 'search-results-header';
        searchHeader.innerHTML = `
            <div class="container">
                <div class="search-results-count"></div>
                <div class="search-filters">
                    <div class="filter-group">
                        <label class="filter-label">Catégorie</label>
                        <select class="filter-select" id="categoryFilter">
                            <option value="all">Toutes les catégories</option>
                            <option value="vitamins">Vitamines</option>
                            <option value="sports">Nutrition Sportive</option>
                            <option value="beauty">Beauté & Soins</option>
                            <option value="immune">Immunité</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label class="filter-label">Prix</label>
                        <select class="filter-select" id="priceFilter">
                            <option value="all">Tous les prix</option>
                            <option value="0-25">Moins de 25 TND</option>
                            <option value="25-50">25 TND - 50 TND</option>
                            <option value="50-100">50 TND - 100 TND</option>
                            <option value="100+">Plus de 100 TND</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label class="filter-label">Tri</label>
                        <select class="filter-select" id="sortFilter">
                            <option value="name">Nom A-Z</option>
                            <option value="name-desc">Nom Z-A</option>
                            <option value="price">Prix croissant</option>
                            <option value="price-desc">Prix décroissant</option>
                        </select>
                    </div>
                </div>
            </div>
        `;

        productsGrid.parentNode.insertBefore(searchHeader, productsGrid);
    }

    showSearchHeader() {
        const resultsHeader = document.getElementById('searchResultsHeader');
        if (resultsHeader) {
            resultsHeader.style.display = 'block';
        }
    }

    getNoResultsHTML(query) {
        return `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>Aucun produit trouvé pour "${query}"</p>
                <div class="quick-search-categories">
                    <span class="quick-search-category" data-category="vitamins">Vitamines</span>
                    <span class="quick-search-category" data-category="sports">Sport</span>
                    <span class="quick-search-category" data-category="beauty">Beauté</span>
                    <span class="quick-search-category" data-category="immune">Immunité</span>
                </div>
            </div>
        `;
    }

    getNoResultsPageHTML(query) {
        return `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>Aucun produit trouvé pour "${query}"</h3>
                <p>Essayez d'autres termes de recherche ou parcourez nos catégories.</p>
                <div class="quick-search-categories">
                    <span class="quick-search-category" data-category="vitamins">Vitamines</span>
                    <span class="quick-search-category" data-category="sports">Nutrition Sportive</span>
                    <span class="quick-search-category" data-category="beauty">Beauté & Soins</span>
                    <span class="quick-search-category" data-category="immune">Immunité</span>
                </div>
                <div style="margin-top: 2rem;">
                    <a href="products.html" class="btn btn-primary">Voir Tous les Produits</a>
                </div>
            </div>
        `;
    }

    setupQuickSearch() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quick-search-category')) {
                const category = e.target.dataset.category;
                window.location.href = `products.html?category=${category}`;
            }
        });
    }

    highlightProduct(productId) {
        const productCard = document.querySelector(`.product-card[data-id="${productId}"]`);
        if (productCard) {
            productCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            productCard.style.animation = 'pulse 2s infinite';
            
            setTimeout(() => {
                productCard.style.animation = '';
            }, 2000);
        }
    }

    getCategoryName(category) {
        const categories = {
            'vitamins': 'Vitamines',
            'sports': 'Nutrition Sportive',
            'beauty': 'Beauté & Soins',
            'immune': 'Système Immunitaire'
        };
        return categories[category] || category;
    }
}

// Initialiser la recherche
document.addEventListener('DOMContentLoaded', function() {
    window.productSearch = new ProductSearch();
});