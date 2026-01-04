(function () {
    const STORAGE_KEY = 'zgraya_circle_pos';

    function clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    function readSavedPosition() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed.x !== 'number' || typeof parsed.y !== 'number') return null;
            return parsed;
        } catch {
            return null;
        }
    }

    function savePosition(x, y) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({ x, y }));
        } catch {
            // ignore
        }
    }

    function init() {
        const el = document.getElementById('zgraya-circle');
        if (!el) return;

        // Restore saved position
        const saved = readSavedPosition();
        if (saved) {
            el.style.left = saved.x + 'px';
            el.style.top = saved.y + 'px';
            el.style.right = 'auto';
            el.style.bottom = 'auto';
        }

        let dragging = false;
        let startPointerX = 0;
        let startPointerY = 0;
        let startLeft = 0;
        let startTop = 0;
        let pointerId = null;

        function getBounds() {
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const rect = el.getBoundingClientRect();
            return {
                minX: 0,
                minY: 0,
                maxX: Math.max(0, vw - rect.width),
                maxY: Math.max(0, vh - rect.height)
            };
        }

        function ensureInBounds() {
            const rect = el.getBoundingClientRect();
            const bounds = getBounds();
            const x = clamp(rect.left, bounds.minX, bounds.maxX);
            const y = clamp(rect.top, bounds.minY, bounds.maxY);

            el.style.left = x + 'px';
            el.style.top = y + 'px';
            el.style.right = 'auto';
            el.style.bottom = 'auto';

            savePosition(x, y);
        }

        el.addEventListener('pointerdown', (e) => {
            // Drag only. No click action.
            dragging = true;
            pointerId = e.pointerId;
            el.setPointerCapture(pointerId);

            const rect = el.getBoundingClientRect();
            startLeft = rect.left;
            startTop = rect.top;
            startPointerX = e.clientX;
            startPointerY = e.clientY;

            el.style.left = startLeft + 'px';
            el.style.top = startTop + 'px';
            el.style.right = 'auto';
            el.style.bottom = 'auto';

            e.preventDefault();
        });

        el.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            if (pointerId !== null && e.pointerId !== pointerId) return;

            const dx = e.clientX - startPointerX;
            const dy = e.clientY - startPointerY;

            const bounds = getBounds();
            const x = clamp(startLeft + dx, bounds.minX, bounds.maxX);
            const y = clamp(startTop + dy, bounds.minY, bounds.maxY);

            el.style.left = x + 'px';
            el.style.top = y + 'px';

            e.preventDefault();
        });

        function endDrag(e) {
            if (!dragging) return;
            if (pointerId !== null && e.pointerId !== pointerId) return;

            dragging = false;
            try {
                el.releasePointerCapture(pointerId);
            } catch {
                // ignore
            }
            pointerId = null;

            const rect = el.getBoundingClientRect();
            savePosition(rect.left, rect.top);
            e.preventDefault();
        }

        el.addEventListener('pointerup', endDrag);
        el.addEventListener('pointercancel', endDrag);

        window.addEventListener('resize', () => {
            ensureInBounds();
        });

        // Prevent accidental click behavior (drag-only)
        el.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
        });

        // Ensure initial position is valid if restored
        ensureInBounds();
    }

    document.addEventListener('DOMContentLoaded', init);
})();
