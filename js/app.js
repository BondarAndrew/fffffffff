/**
 * Main application initialization
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme
    function initTheme() {
        const theme = Store.getTheme();
        document.documentElement.setAttribute('data-theme', theme);
        return theme;
    }

    function setActiveCategoryLink(activeId) {
        const links = Array.from(document.querySelectorAll('.shop-categories a'));
        if (!links.length) return;

        links.forEach(a => a.classList.remove('active'));
        if (!activeId) return;

        const target = links.find(a => (a.getAttribute('data-i18n') || '') === activeId);
        if (target) target.classList.add('active');
    }

    function persistActiveCategory(activeId) {
        try {
            if (activeId) localStorage.setItem(CATEGORY_STORAGE_KEY, activeId);
            else localStorage.removeItem(CATEGORY_STORAGE_KEY);
        } catch {
            // ignore
        }
    }

    // Toggle theme function
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        Store.setTheme(newTheme);
        
        // Dispatch event for other components
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: newTheme } }));
    }

    // Language switcher handler
    function handleLanguageSwitch(e) {
        const lang = e.target.dataset.lang;
        if (lang && I18n.getLang() !== lang) {
            I18n.setLang(lang);
            updateLanguageSwitcherActiveState();
        }
    }

    const NAV_STORAGE_KEY = 'activeNav';
    const CATEGORY_STORAGE_KEY = 'activeCategory';
    const KNOWN_SECTIONS = new Set(['home', 'shop', 'projects', 'about', 'cooperation']);

    function getNavKeyFromHash(hash) {
        const raw = (hash || '').replace(/^#/, '').trim();
        if (!raw) return null;
        return KNOWN_SECTIONS.has(raw) ? raw : null;
    }

    function setActiveNav(navKey) {
        if (!navKey || !KNOWN_SECTIONS.has(navKey)) return;

        document.querySelectorAll('.nav-link[data-nav]').forEach(a => {
            if (a.dataset.nav === navKey) a.classList.add('active');
            else a.classList.remove('active');
        });

        try {
            localStorage.setItem(NAV_STORAGE_KEY, navKey);
        } catch {
            // ignore
        }
    }

    function scrollToSection(navKey, behavior = 'smooth') {
        if (!navKey || !KNOWN_SECTIONS.has(navKey)) return;
        const target = document.getElementById(navKey);
        if (!target) return;
        target.scrollIntoView({ behavior, block: 'start' });
    }

    function handleNavClick(e) {
        const link = e.target.closest('a');
        if (!link) return;
        const href = link.getAttribute('href') || '';
        const navKey = link.dataset.nav || getNavKeyFromHash(href);
        if (!navKey || !KNOWN_SECTIONS.has(navKey)) return;

        e.preventDefault();
        setActiveNav(navKey);
        if (window.location.hash !== `#${navKey}`) {
            window.location.hash = navKey;
        }
        scrollToSection(navKey, 'smooth');
    }

    function getActiveSectionKeyFromViewport() {
        const viewportMid = window.innerHeight * 0.5;
        const orderedKeys = Array.from(KNOWN_SECTIONS);

        for (const key of orderedKeys) {
            const el = document.getElementById(key);
            if (!el) continue;
            const rect = el.getBoundingClientRect();
            if (rect.top <= viewportMid && rect.bottom >= viewportMid) return key;
        }

        // Fallback: pick the last section whose top is above the midpoint.
        let candidate = null;
        let bestTop = -Infinity;
        for (const key of orderedKeys) {
            const el = document.getElementById(key);
            if (!el) continue;
            const top = el.getBoundingClientRect().top;
            if (top <= viewportMid && top > bestTop) {
                bestTop = top;
                candidate = key;
            }
        }

        return candidate;
    }

    function initScrollSpy() {
        let rafId = 0;
        let lastActive = null;

        function update() {
            rafId = 0;
            const key = getActiveSectionKeyFromViewport();
            if (!key || key === lastActive) return;
            lastActive = key;
            setActiveNav(key);
        }

        function scheduleUpdate() {
            if (rafId) return;
            rafId = window.requestAnimationFrame(update);
        }

        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate);

        // Initial sync
        scheduleUpdate();
    }

    function handleCategoryClick(e) {
        const link = e.target.closest('a');
        if (!link) return;

        // Category active state is independent from header nav.
        const categoryKey = link.getAttribute('data-i18n') || null;
        document.querySelectorAll('.shop-categories a').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        persistActiveCategory(categoryKey);

        const hrefKey = getNavKeyFromHash(link.getAttribute('href') || '');
        if (hrefKey) {
            e.preventDefault();
            if (window.location.hash !== `#${hrefKey}`) {
                window.location.hash = hrefKey;
            }
            scrollToSection(hrefKey, 'smooth');
        }
    }

    function restoreNavState() {
        const fromHash = getNavKeyFromHash(window.location.hash);
        if (fromHash) {
            setActiveNav(fromHash);
            return;
        }

        let saved = null;
        try {
            saved = localStorage.getItem(NAV_STORAGE_KEY);
        } catch {
            saved = null;
        }

        const navKey = KNOWN_SECTIONS.has(saved) ? saved : 'home';
        setActiveNav(navKey);
    }

    function restoreCategoryState() {
        let saved = null;
        try {
            saved = localStorage.getItem(CATEGORY_STORAGE_KEY);
        } catch {
            saved = null;
        }
        setActiveCategoryLink(saved);
    }

    function updateLanguageSwitcherActiveState() {
        const currentLang = I18n.getLang();
        document.querySelectorAll('.lang-btn').forEach(btn => {
            if (btn.dataset.lang === currentLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // Initialize event listeners
    function initEventListeners() {
        // Language switcher
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', handleLanguageSwitch);
        });

        window.addEventListener('languageChanged', updateLanguageSwitcherActiveState);

        document.querySelectorAll('.nav-link[data-nav]').forEach(a => {
            a.addEventListener('click', handleNavClick);
        });

        document.querySelectorAll('.shop-categories a').forEach(a => {
            a.addEventListener('click', handleCategoryClick);
        });

        window.addEventListener('hashchange', () => {
            const navKey = getNavKeyFromHash(window.location.hash);
            if (!navKey) return;
            setActiveNav(navKey);
            scrollToSection(navKey, 'smooth');
        });

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }
    }

    // Initialize everything
    function init() {
        // Initialize theme
        initTheme();
        
        // Initialize i18n
        I18n.applyTranslations();
        updateLanguageSwitcherActiveState();
        restoreNavState();
        restoreCategoryState();

        const fromHash = getNavKeyFromHash(window.location.hash);
        if (fromHash) {
            scrollToSection(fromHash, 'auto');
            setActiveNav(fromHash);
        }
        
        // Set up event listeners
        initEventListeners();

        // Scroll-based active nav state
        initScrollSpy();
        
        // Log initialization
        console.log('App initialized');
        console.log('Current language:', I18n.getLang());
        console.log('Current theme:', document.documentElement.getAttribute('data-theme'));
    }

    // Start the app
    init();
});
