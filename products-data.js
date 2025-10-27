// Données des produits
const productsData = [
    {
        id: 1,
        name: "Vitamine C 1000mg",
        category: "vitamins",
        description: "Vitamine C à libération prolongée pour une immunité renforcée. Format 60 comprimés.",
        price: 28.50,
        originalPrice: 32.00,
        image: "https://images.unsplash.com/photo-1585435557343-3b092031d5ad?auto=format&fit=crop&w=300&q=80",
        badge: "best-seller"
    },
    {
        id: 2,
        name: "Whey Protein Vanille",
        category: "sports",
        description: "Protéine de lactosérum de haute qualité pour la récupération musculaire. 2kg.",
        price: 189.00,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1598373182133-524ad6696135?auto=format&fit=crop&w=300&q=80",
        badge: null
    },
    {
        id: 3,
        name: "Sérum Vitamine C",
        category: "beauty",
        description: "Sérum antioxydant à la vitamine C pure pour un teint éclatant. 30ml.",
        price: 65.00,
        originalPrice: 75.00,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=300&q=80",
        badge: "nouveau"
    },
    {
        id: 4,
        name: "Complexe Immunité Forte",
        category: "immune",
        description: "Mélange puissant de vitamines et minéraux pour renforcer le système immunitaire.",
        price: 42.00,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1559058917765-660d3e6cb281?auto=format&fit=crop&w=300&q=80",
        badge: "promo"
    },
    {
        id: 5,
        name: "Oméga-3 Ultra Pur",
        category: "supplements",
        description: "Acides gras essentiels oméga-3 pour la santé cardiovasculaire et cognitive.",
        price: 55.00,
        originalPrice: 65.00,
        image: "https://images.unsplash.com/photo-1576671414121-aa0f06ad9ad5?auto=format&fit=crop&w=300&q=80",
        badge: null
    },
    {
        id: 6,
        name: "Tensiomètre Bras Digital",
        category: "medical-devices",
        description: "Tensiomètre automatique avec détection d'arythmie. Mémoire pour 2 utilisateurs.",
        price: 129.00,
        originalPrice: 149.00,
        image: "https://images.unsplash.com/photo-1576097449790-54f59c5d6b9a?auto=format&fit=crop&w=300&q=80",
        badge: null
    },
    {
        id: 7,
        name: "Magnésium Bisglycinate",
        category: "supplements",
        description: "Magnésium hautement biodisponible pour réduire la fatigue et le stress. 90 gélules.",
        price: 38.00,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1585435557343-3b092031d5ad?auto=format&fit=crop&w=300&q=80",
        badge: "best-seller"
    },
    {
        id: 8,
        name: "Crème Solaire SPF 50",
        category: "beauty",
        description: "Protection solaire très haute pour visage et corps, résistante à l'eau.",
        price: 38.50,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=300&q=80",
        badge: null
    },
    {
        id: 9,
        name: "BCAA 2:1:1",
        category: "sports",
        description: "Acides aminés branchés pour la récupération musculaire et la performance.",
        price: 75.00,
        originalPrice: 85.00,
        image: "https://images.unsplash.com/photo-1599058917765-660d3e6cb281?auto=format&fit=crop&w=300&q=80",
        badge: "promo"
    },
    {
        id: 10,
        name: "Multivitamines Complètes",
        category: "vitamins",
        description: "Formule complète de vitamines et minéraux essentiels pour adultes. 90 comprimés.",
        price: 45.00,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1585435557343-3b092031d5ad?auto=format&fit=crop&w=300&q=80",
        badge: null
    },
    {
        id: 11,
        name: "Nebuliseur Portable",
        category: "medical-devices",
        description: "Nebuliseur compact et silencieux pour traitements respiratoires à domicile.",
        price: 179.00,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=300&q=80",
        badge: null
    },
    {
        id: 12,
        name: "Probiotiques 10 Milliards",
        category: "supplements",
        description: "Probiotiques pour une flore intestinale équilibrée et une meilleure digestion.",
        price: 55.00,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80",
        badge: "nouveau"
    }
];

// Données des nouveaux produits
const newProductsData = [
    {
        id: 21,
        name: "Vitamine D3 5000UI",
        category: "vitamins",
        description: "Vitamine D3 haute concentration pour la santé osseuse et immunitaire. Format 120 gélules.",
        price: 35.90,
        originalPrice: 42.00,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=300&q=80",
        badge: "nouveau"
    },
    {
        id: 22,
        name: "Collagène Marin Pur",
        category: "beauty",
        description: "Collagène 100% marin pour une peau ferme et des articulations souples. Pot de 300g.",
        price: 89.00,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=300&q=80",
        badge: "best-seller"
    },
    {
        id: 23,
        name: "Tensiomètre Digital Bras",
        category: "medical-devices",
        description: "Tensiomètre automatique avec détection d'arythmie et mémoire pour 2 utilisateurs.",
        price: 129.00,
        originalPrice: 149.00,
        image: "https://images.unsplash.com/photo-1576097449790-54f59c5d6b9a?auto=format&fit=crop&w=300&q=80",
        badge: null
    },
    {
        id: 24,
        name: "Whey Protein Isolate",
        category: "sports",
        description: "Protéine de lactosérum isolée 90% pure. Saveur vanille, 2kg.",
        price: 185.00,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1598373182133-524ad6696135?auto=format&fit=crop&w=300&q=80",
        badge: "promo"
    },
    {
        id: 25,
        name: "Nebuliseur Portable",
        category: "medical-devices",
        description: "Nebuliseur compact et silencieux pour traitements respiratoires à domicile.",
        price: 179.00,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=300&q=80",
        badge: null
    }
];

// Make products available globally
window.productsData = productsData;
window.newProductsData = newProductsData;