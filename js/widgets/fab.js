/**
 * Floating Action Button (FAB) Widget
 * Handles draggable FAB with action panel
 */

const FabWidget = (() => {
    // DOM Elements
    let fab;
    let panel;
    let isDragging = false;
    let startX, startY, initialX, initialY;
    let posX = 0, posY = 0;
    const DRAG_THRESHOLD = 6; // pixels to move before considering it a drag
    let dragDistance = 0;

    // Initialize the FAB widget
    function init() {
        // Create elements if they don't exist
        createElements();
        
        // Load saved position or set default
        loadPosition();
        
        // Set up event listeners
        setupEventListeners();
        
        // Apply translations
        updateTranslations();
        
        // Listen for language changes
        window.addEventListener('languageChanged', updateTranslations);
        
        console.log('FAB Widget initialized');
    }

    // Create required DOM elements
    function createElements() {
        fab = document.getElementById('zgraya-fab');
        panel = document.getElementById('zgraya-fab-panel');
        
        if (!fab || !panel) {
            console.error('FAB elements not found in the DOM');
            return;
        }
        
        // Add role and aria-label for accessibility
        fab.setAttribute('role', 'button');
        fab.setAttribute('aria-label', 'Open menu');
        fab.setAttribute('aria-expanded', 'false');
        fab.setAttribute('aria-haspopup', 'true');
    }

    // Set up event listeners
    function setupEventListeners() {
        // Mouse/Touch events for dragging
        fab.addEventListener('mousedown', startDrag);
        fab.addEventListener('touchstart', startDrag, { passive: false });
        
        // Click/tap to toggle panel
        fab.addEventListener('click', handleFabClick);
        
        // Close panel when clicking outside
        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('touchstart', handleOutsideClick, { passive: true });
        
        // Handle keyboard navigation
        fab.addEventListener('keydown', handleKeyDown);
        
        // Handle window resize to keep FAB in bounds
        window.addEventListener('resize', debounce(keepInBounds, 100));
        
        // Handle panel actions
        panel.querySelectorAll('.fab-action').forEach(button => {
            button.addEventListener('click', handleActionClick);
            button.addEventListener('keydown', handleActionKeyDown);
        });
    }

    // Handle FAB click/tap
    function handleFabClick(e) {
        // Only toggle panel if it wasn't a drag
        if (dragDistance < DRAG_THRESHOLD) {
            togglePanel();
        }
        e.stopPropagation();
    }

    // Toggle panel visibility
    function togglePanel() {
        const isOpen = panel.classList.toggle('open');
        fab.setAttribute('aria-expanded', isOpen.toString());
        
        if (isOpen) {
            // Focus first button when opening
            const firstButton = panel.querySelector('.fab-action');
            if (firstButton) firstButton.focus();
        }
    }

    // Close panel
    function closePanel() {
        panel.classList.remove('open');
        fab.setAttribute('aria-expanded', 'false');
        fab.focus();
    }

    // Handle action button clicks
    function handleActionClick(e) {
        const action = this.dataset.action;
        handleAction(action);
        closePanel();
        e.stopPropagation();
    }

    // Handle action based on button clicked
    function handleAction(action) {
        switch(action) {
            case 'catalog':
                window.location.hash = '/catalog';
                break;
            case 'cart':
                window.location.hash = '/cart';
                break;
            case 'contact':
                // Handle contact action
                console.log('Contact action triggered');
                break;
            case 'support':
                // Handle support action
                console.log('Support action triggered');
                break;
        }
    }

    // Start drag operation
    function startDrag(e) {
        e.preventDefault();
        e.stopPropagation();
        
        isDragging = true;
        dragDistance = 0;
        
        // Get initial position
        const rect = fab.getBoundingClientRect();
        initialX = rect.left;
        initialY = rect.top;
        
        // Get the initial mouse/touch position
        const clientX = e.clientX || e.touches[0].clientX;
        const clientY = e.clientY || e.touches[0].clientY;
        
        startX = clientX;
        startY = clientY;
        
        // Add move and end listeners
        document.addEventListener('mousemove', drag);
        document.addEventListener('touchmove', drag, { passive: false });
        document.addEventListener('mouseup', endDrag);
        document.addEventListener('touchend', endDrag);
        
        // Add class for visual feedback
        fab.classList.add('dragging');
        
        // Prevent text selection during drag
        document.body.style.userSelect = 'none';
    }

    // Handle drag movement
    function drag(e) {
        if (!isDragging) return;
        
        e.preventDefault();
        
        // Get current mouse/touch position
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        
        if (clientX === undefined || clientY === undefined) return;
        
        // Calculate distance moved
        const dx = clientX - startX;
        const dy = clientY - startY;
        
        // Update drag distance (for click vs drag detection)
        dragDistance = Math.sqrt(dx * dx + dy * dy);
        
        // Calculate new position
        posX = initialX + dx;
        posY = initialY + dy;
        
        // Apply the new position
        updateFabPosition();
    }

    // End drag operation
    function endDrag() {
        if (!isDragging) return;
        
        isDragging = false;
        
        // Remove event listeners
        document.removeEventListener('mousemove', drag);
        document.removeEventListener('touchmove', drag);
        document.removeEventListener('mouseup', endDrag);
        document.removeEventListener('touchend', endDrag);
        
        // Remove dragging class
        fab.classList.remove('dragging');
        
        // Re-enable text selection
        document.body.style.userSelect = '';
        
        // Save the new position
        savePosition();
        
        // Ensure FAB stays within bounds
        keepInBounds();
    }

    // Update FAB position
    function updateFabPosition() {
        // Apply the new position with constraints
        const maxX = window.innerWidth - fab.offsetWidth - 10;
        const maxY = window.innerHeight - fab.offsetHeight - 10;
        
        // Constrain position to viewport
        posX = Math.max(10, Math.min(posX, maxX));
        posY = Math.max(10, Math.min(posY, maxY));
        
        // Apply the position
        fab.style.left = `${posX}px`;
        fab.style.top = `${posY}px`;
        
        // Position the panel based on FAB position
        positionPanel();
    }

    // Position the panel relative to the FAB
    function positionPanel() {
        if (!panel) return;
        
        const fabRect = fab.getBoundingClientRect();
        const panelRect = panel.getBoundingClientRect();
        
        // Default position: above the FAB, centered horizontally
        let top = fabRect.top - panelRect.height - 10;
        let left = fabRect.left + (fabRect.width / 2) - (panelRect.width / 2);
        
        // Adjust if panel would go off-screen
        if (top < 10) {
            // If not enough space above, show below
            top = fabRect.bottom + 10;
        }
        
        if (left < 10) {
            left = 10;
        } else if (left + panelRect.width > window.innerWidth - 10) {
            left = window.innerWidth - panelRect.width - 10;
        }
        
        panel.style.top = `${top}px`;
        panel.style.left = `${left}px`;
    }

    // Keep FAB within viewport bounds
    function keepInBounds() {
        if (!fab) return;
        
        const rect = fab.getBoundingClientRect();
        const maxX = window.innerWidth - rect.width - 10;
        const maxY = window.innerHeight - rect.height - 10;
        
        let needsUpdate = false;
        
        if (rect.left < 10) {
            posX = 10;
            needsUpdate = true;
        } else if (rect.right > window.innerWidth - 10) {
            posX = maxX;
            needsUpdate = true;
        }
        
        if (rect.top < 10) {
            posY = 10;
            needsUpdate = true;
        } else if (rect.bottom > window.innerHeight - 10) {
            posY = maxY;
            needsUpdate = true;
        }
        
        if (needsUpdate) {
            updateFabPosition();
            savePosition();
        }
    }

    // Save FAB position to localStorage
    function savePosition() {
        if (!fab) return;
        
        const position = {
            x: parseInt(fab.style.left) || window.innerWidth - 80, // Default to bottom right
            y: parseInt(fab.style.top) || window.innerHeight - 80
        };
        
        try {
            localStorage.setItem('zgraya_fab_pos', JSON.stringify(position));
        } catch (e) {
            console.error('Failed to save FAB position:', e);
        }
    }

    // Load FAB position from localStorage
    function loadPosition() {
        if (!fab) return;
        
        try {
            const savedPos = localStorage.getItem('zgraya_fab_pos');
            if (savedPos) {
                const { x, y } = JSON.parse(savedPos);
                posX = x;
                posY = y;
                updateFabPosition();
            } else {
                // Default position (bottom right)
                posX = window.innerWidth - 80;
                posY = window.innerHeight - 80;
                updateFabPosition();
            }
        } catch (e) {
            console.error('Failed to load FAB position:', e);
            // Set default position on error
            posX = window.innerWidth - 80;
            posY = window.innerHeight - 80;
            updateFabPosition();
        }
    }

    // Handle clicks outside the FAB/panel
    function handleOutsideClick(e) {
        if (!fab || !panel) return;
        
        const isFabClick = fab.contains(e.target) || fab === e.target;
        const isPanelClick = panel.contains(e.target) || panel === e.target;
        
        if (!isFabClick && !isPanelClick && panel.classList.contains('open')) {
            closePanel();
        }
    }

    // Handle keyboard navigation
    function handleKeyDown(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            togglePanel();
        } else if (e.key === 'Escape' && panel.classList.contains('open')) {
            e.preventDefault();
            closePanel();
        }
    }

    // Handle keyboard navigation for action buttons
    function handleActionKeyDown(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            closePanel();
        } else if (e.key === 'Tab' && !e.shiftKey) {
            // Handle tab navigation within panel
            const actions = Array.from(panel.querySelectorAll('.fab-action'));
            const currentIndex = actions.indexOf(this);
            
            if (currentIndex === actions.length - 1) {
                e.preventDefault();
                closePanel();
            }
        }
    }

    // Update translations
    function updateTranslations() {
        if (!panel) return;
        
        // Update panel button texts
        const actions = {
            'fabContact': I18n.t('fabContact'),
            'fabCatalog': I18n.t('fabCatalog'),
            'fabCart': I18n.t('fabCart'),
            'fabSupport': I18n.t('fabSupport')
        };
        
        Object.entries(actions).forEach(([key, text]) => {
            const elements = panel.querySelectorAll(`[data-i18n="${key}"]`);
            elements.forEach(el => {
                if (el.tagName === 'SPAN') {
                    el.textContent = text;
                } else if (el.tagName === 'BUTTON') {
                    el.setAttribute('aria-label', text);
                }
            });
        });
    }

    // Debounce function for resize events
    function debounce(func, wait) {
        let timeout;
        return function() {
            const context = this, args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), wait);
        };
    }

    // Public API
    return {
        init,
        togglePanel,
        closePanel
    };
})();

// Initialize the FAB widget when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    FabWidget.init();
});
