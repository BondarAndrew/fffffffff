const I18n = (function() {
    const translations = {
        ua: {
            // Header
            'header.home': 'Головна',
            'header.catalog': 'Каталог',
            'header.about': 'Про нас',
            'header.contacts': 'Контакти',
            'header.cart': 'Кошик',
            'header.search': 'Пошук',
            'header.searchPlaceholder': 'Пошук...',
            'header.brand': 'ZGRAYA',
            'brand.name': 'ZGRAYA',
            'nav.home': 'Головна',
            'nav.catalog': 'Каталог',
            'nav.cart': 'Кошик',
            'nav.shop': 'Магазин',
            'nav.projects': 'Проекти',
            'nav.about': 'Про нас',
            'nav.cooperation': 'Співпраця',

            'language.ua': 'UA',
            'language.en': 'EN',

            'categories.all': 'переглянути все',
            'categories.furniture': 'меблі',
            'categories.lighting': 'освітлення',
            'categories.accessories': 'аксесуари',
            'categories.tables': 'столи',
            'categories.mirrors': 'дзеркала',
            'categories.decor': 'декор',

            // Home
            'home.heroTitle': 'Якісні металеві вироби',
            'home.heroSubtitle': 'Широкий вибір продукції з металу для вашого дому та бізнесу',
            'home.viewCatalog': 'Перейти до каталогу',
            'home.categories': 'Категорії',

            // Catalog
            'catalog.title': 'Каталог',
            'allCategories': 'Всі категорії',
            'nameAsc': 'За назвою (А-Я)',
            'nameDesc': 'За назвою (Я-А)',
            'priceAsc': 'За зростанням ціни',
            'priceDesc': 'За спаданням ціни',

            // Cart / checkout
            'shoppingCart': 'Кошик',
            'emptyCart': 'Ваш кошик порожній',
            'orderSummary': 'Підсумок замовлення',
            'subtotal': 'Проміжний підсумок:',
            'proceedToCheckout': 'Оформити замовлення',

            // Search
            'searchResults': 'Результати пошуку',
            'recentSearches': 'Нещодавні пошуки:',

            // About
            'about.heading': 'Засновано\nБурко Володимиром та Бондарь Ольгою\nОдеса, 2025',
            'about.p1': 'Ми - майстер і дизайнер, об’єднані ідеєю створювати унікальні предмети з характером.',
            'about.p2': 'ZGRAYA - це бренд меблів і предметів інтер’єру, в якому цінують форму, функцію та автентичність.\nМи віримо, що предмет має відображати ідею, історію та силу матеріалу.',
            'about.p3': 'Ми створюємо авторські вироби у колаборації з архітекторами та дизайнерами, а також реалізовуємо проєкти меблів та декору для приватних і комерційних просторів.',
            'about.p4': 'Наш досвід в архітектурі, дизайні та виробництві дозволяє не тільки виготовляти якісні вироби, а й робити увесь процес співпраці комфортним, прозорим і творчим.',

            // Product names
            'product.ramka304': 'РАМКА 304',
            'product.tumbaGrid': 'TUMBA GRID',
            
            // FAB Widget
            'fabContact': 'Зв\'язатися',
            'fabCatalog': 'Каталог',
            'fabCart': 'Кошик',
            'fabSupport': 'Підтримка',
            
            // Product
            'product.addToCart': 'Додати в кошик',
            'product.inStock': 'В наявності',
            'product.outOfStock': 'Немає в наявності',
            'product.price': 'Ціна',
            'product.description': 'Опис',
            'product.characteristics': 'Характеристики',
            'product.reviews': 'Відгуки',
            
            // Cart
            'cart.title': 'Кошик',
            'cart.empty': 'Ваш кошик порожній',
            'cart.total': 'Всього',
            'cart.checkout': 'Оформити замовлення',
            'cart.remove': 'Видалити',
            'cart.continueShopping': 'Продовжити покупки',
            
            // Buttons
            'button.save': 'Зберегти',
            'button.cancel': 'Скасувати',
            'button.submit': 'Відправити',
            'button.back': 'Назад',
            'button.next': 'Далі',
            
            // Common
            'common.loading': 'Завантаження...',
            'common.error': 'Сталася помилка',
            'common.success': 'Успішно',
            'common.yes': 'Так',
            'common.no': 'Ні',
            'common.or': 'або',
            'copyright': '© 2024 ZGRAYA. Всі права захищені.'
        },
        en: {
            // Header
            'header.home': 'Home',
            'header.catalog': 'Catalog',
            'header.about': 'About Us',
            'header.contacts': 'Contacts',
            'header.cart': 'Cart',
            'header.search': 'Search',
            'header.searchPlaceholder': 'Search...',
            'header.brand': 'ZGRAYA',
            'brand.name': 'ZGRAYA',
            'nav.home': 'Home',
            'nav.catalog': 'Catalog',
            'nav.cart': 'Cart',
            'nav.shop': 'Shop',
            'nav.projects': 'Projects',
            'nav.about': 'About',
            'nav.cooperation': 'Cooperation',

            'language.ua': 'UA',
            'language.en': 'EN',

            'categories.all': 'view all',
            'categories.furniture': 'furniture',
            'categories.lighting': 'lighting',
            'categories.accessories': 'accessories',
            'categories.tables': 'tables',
            'categories.mirrors': 'mirrors',
            'categories.decor': 'decor',

            // Home
            'home.heroTitle': 'Quality metal products',
            'home.heroSubtitle': 'A wide range of metal products for your home and business',
            'home.viewCatalog': 'Go to catalog',
            'home.categories': 'Categories',

            // Catalog
            'catalog.title': 'Catalog',
            'allCategories': 'All categories',
            'nameAsc': 'Name (A–Z)',
            'nameDesc': 'Name (Z–A)',
            'priceAsc': 'Price (low to high)',
            'priceDesc': 'Price (high to low)',

            // Cart / checkout
            'shoppingCart': 'Shopping Cart',
            'emptyCart': 'Your cart is empty',
            'orderSummary': 'Order Summary',
            'subtotal': 'Subtotal:',
            'proceedToCheckout': 'Proceed to checkout',

            // Search
            'searchResults': 'Search results',
            'recentSearches': 'Recent searches:',

            // About
            'about.heading': 'Founded by Burko Volodymyr and Bondar Olha\nOdesa, 2025',
            'about.p1': 'We are a maker and a designer united by the idea of creating unique objects with character.',
            'about.p2': 'ZGRAYA is a brand of furniture and interior objects that values form, function, and authenticity.\nWe believe that an object should express an idea, a story, and the strength of its material.',
            'about.p3': 'We create original pieces in collaboration with architects and designers, and we also develop\nfurniture and décor projects for private and commercial spaces.',
            'about.p4': 'Our experience in architecture, design, and production allows us not only to craft high-quality\nobjects, but also to make the entire collaboration process comfortable, transparent, and creative.',

            // Product names
            'product.ramka304': 'RAMKA 304',
            'product.tumbaGrid': 'TUMBA GRID',
            
            // FAB Widget
            'fabContact': 'Contact',
            'fabCatalog': 'Catalog',
            'fabCart': 'Cart',
            'fabSupport': 'Support',
            
            // Product
            'product.addToCart': 'Add to Cart',
            'product.inStock': 'In Stock',
            'product.outOfStock': 'Out of Stock',
            'product.price': 'Price',
            'product.description': 'Description',
            'product.characteristics': 'Specifications',
            'product.reviews': 'Reviews',
            
            // Cart
            'cart.title': 'Shopping Cart',
            'cart.empty': 'Your cart is empty',
            'cart.total': 'Total',
            'cart.checkout': 'Checkout',
            'cart.remove': 'Remove',
            'cart.continueShopping': 'Continue Shopping',
            
            // Buttons
            'button.save': 'Save',
            'button.cancel': 'Cancel',
            'button.submit': 'Submit',
            'button.back': 'Back',
            'button.next': 'Next',
            
            // Common
            'common.loading': 'Loading...',
            'common.error': 'An error occurred',
            'common.success': 'Success',
            'common.yes': 'Yes',
            'common.no': 'No',
            'common.or': 'or',
            'copyright': '© 2024 ZGRAYA. All rights reserved.'
        }
    };

    function getLang() {
        return Store.getLanguage();
    }

    function setLang(lang) {
        if (translations[lang]) {
            Store.setLanguage(lang);
            applyTranslations();
            // Dispatch event to notify other components about language change
            window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
            return true;
        }
        return false;
    }

    function getFallbackLang(lang) {
        return lang === 'ua' ? 'en' : 'ua';
    }

    function getValueByKey(lang, key) {
        const dict = translations[lang];
        if (!dict) return undefined;
        return dict[key];
    }

    function humanizeKey(key) {
        const last = key.split('.').pop() || '';
        return last
            .replace(/[_-]+/g, ' ')
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/^./, (c) => c.toUpperCase());
    }

    function t(key) {
        if (!key) return '';

        const current = getLang();
        const fallback = getFallbackLang(current);

        const direct = getValueByKey(current, key);
        if (direct !== undefined && direct !== null && String(direct).trim() !== '') return direct;

        const fb = getValueByKey(fallback, key);
        if (fb !== undefined && fb !== null && String(fb).trim() !== '') return fb;

        if (key === 'header.brand' || key === 'brand.name') return 'ZGRAYA';
        return '';
    }

    function applyTranslations(root = document) {
        const currentLang = getLang();
        document.documentElement.lang = currentLang;

        // Update html content (for controlled cases like line breaks)
        root.querySelectorAll('[data-i18n-html]').forEach(element => {
            const key = element.getAttribute('data-i18n-html');
            if (!key) return;
            const value = t(key);
            element.innerHTML = String(value || '').replace(/\n/g, '<br>');
        });

        // Update text content
        root.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (key) {
                element.textContent = t(key);
            }
        });
        
        // Update placeholders
        root.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (key) {
                element.setAttribute('placeholder', t(key));
            }
        });

        // Update language switcher active state
        const langButtons = root.querySelectorAll('.lang-btn');
        if (langButtons.length) {
            langButtons.forEach(btn => {
                if (btn.dataset.lang === currentLang) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', () => {
        applyTranslations();
    });

    // Expose public API
    return {
        t,
        setLang,
        getLang,
        applyTranslations
    };
})();
