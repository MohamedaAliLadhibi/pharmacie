// Ajouter cette fonction pour gérer les notifications
window.pharmaCareApp = {
    showNotification: function(message, type = 'info') {
        // Créer la notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Styles pour les notifications
        if (!document.querySelector('.notification-styles')) {
            const styles = document.createElement('style');
            styles.className = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    background: white;
                    padding: 1rem 1.5rem;
                    border-radius: var(--radius);
                    box-shadow: var(--shadow-lg);
                    border-left: 4px solid var(--primary);
                    z-index: 10000;
                    transform: translateX(400px);
                    transition: transform 0.3s ease;
                    max-width: 400px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                }
                .notification.active {
                    transform: translateX(0);
                }
                .notification-success {
                    border-left-color: var(--secondary);
                }
                .notification-error {
                    border-left-color: var(--accent);
                }
                .notification-warning {
                    border-left-color: orange;
                }
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    flex: 1;
                }
                .notification-close {
                    background: none;
                    border: none;
                    color: var(--gray);
                    cursor: pointer;
                    padding: 0.25rem;
                }
                .notification-close:hover {
                    color: var(--dark);
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(notification);

        // Afficher la notification
        setTimeout(() => notification.classList.add('active'), 100);

        // Fermer la notification
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('active');
            setTimeout(() => notification.remove(), 300);
        });

        // Fermer automatiquement après 5 secondes
        setTimeout(() => {
            if (notification.parentNode) {
                notification.classList.remove('active');
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    },

    getNotificationIcon: function(type) {
        const icons = {
            'success': 'check-circle',
            'error': 'exclamation-circle',
            'warning': 'exclamation-triangle',
            'info': 'info-circle'
        };
        return icons[type] || 'info-circle';
    }
};

// Gestionnaire d'événements pour le panier
document.addEventListener('DOMContentLoaded', function() {
    // Ouvrir le panier
    const cartIcon = document.getElementById('cartIcon');
    if (cartIcon) {
        cartIcon.addEventListener('click', () => cart.openCart());
    }

    // Fermer le panier
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');
    const continueShopping = document.getElementById('continueShopping');

    if (cartClose) {
        cartClose.addEventListener('click', () => cart.closeCart());
    }
    if (cartOverlay) {
        cartOverlay.addEventListener('click', () => cart.closeCart());
    }
    if (continueShopping) {
        continueShopping.addEventListener('click', () => cart.closeCart());
    }

    // Ajouter au panier depuis les pages produits
    document.addEventListener('click', function(e) {
        if (e.target.closest('.add-to-cart')) {
            const button = e.target.closest('.add-to-cart');
            const productId = button.dataset.id;
            cart.addToCart(productId);
        }
    });
});