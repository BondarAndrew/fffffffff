/**
 * Store Module - Handles localStorage operations
 */
const Store = (() => {
    // Private methods
    const getItem = (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error(`Error getting item ${key} from localStorage`, error);
            return null;
        }
    };

    const setItem = (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Error setting item ${key} in localStorage`, error);
            return false;
        }
    };

    const removeItem = (key) => {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Error removing item ${key} from localStorage`, error);
            return false;
        }
    };

    // Public API
    return {
        // Theme
        getTheme: () => getItem('theme') || 'light',
        setTheme: (theme) => setItem('theme', theme),

        // Language
        getLanguage: () => getItem('language') || 'ua',
        setLanguage: (lang) => setItem('language', lang),

        // Cart
        getCart: () => getItem('cart') || [],
        setCart: (cart) => setItem('cart', cart),
        clearCart: () => removeItem('cart'),
        addToCart: (product, quantity = 1) => {
            const cart = Store.getCart();
            const existingItem = cart.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: quantity,
                    image: product.image,
                    sku: product.sku
                });
            }
            
            Store.setCart(cart);
            return cart;
        },
        removeFromCart: (productId) => {
            const cart = Store.getCart().filter(item => item.id !== productId);
            Store.setCart(cart);
            return cart;
        },
        updateCartItemQuantity: (productId, quantity) => {
            const cart = Store.getCart();
            const item = cart.find(item => item.id === productId);
            
            if (item) {
                if (quantity <= 0) {
                    return Store.removeFromCart(productId);
                }
                item.quantity = quantity;
                Store.setCart(cart);
            }
            
            return cart;
        },
        getCartTotal: () => {
            const cart = Store.getCart();
            return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        },

        // Search History
        getSearchHistory: () => getItem('searchHistory') || [],
        addToSearchHistory: (query) => {
            if (!query.trim()) return;
            
            let history = Store.getSearchHistory();
            // Remove if already exists
            history = history.filter(item => item.query.toLowerCase() !== query.toLowerCase());
            // Add to the beginning
            history.unshift({
                query,
                timestamp: new Date().toISOString()
            });
            // Keep only last 10 searches
            history = history.slice(0, 10);
            setItem('searchHistory', history);
            return history;
        },
        clearSearchHistory: () => {
            removeItem('searchHistory');
            return [];
        }
    };
})();
