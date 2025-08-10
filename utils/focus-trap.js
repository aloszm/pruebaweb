// Victory Digital Agency - Focus Trap Utility for Accessibility
class FocusTrap {
    constructor(element, options = {}) {
        this.element = element;
        this.options = {
            initialFocus: options.initialFocus || null,
            fallbackFocus: options.fallbackFocus || null,
            escapeDeactivates: options.escapeDeactivates !== false,
            clickOutsideDeactivates: options.clickOutsideDeactivates !== false,
            returnFocusOnDeactivate: options.returnFocusOnDeactivate !== false,
            allowOutsideClick: options.allowOutsideClick || false,
            ...options
        };
        
        this.isActive = false;
        this.previouslyFocusedElement = null;
        this.focusableElements = [];
        
        // Bind methods
        this.handleKeydown = this.handleKeydown.bind(this);
        this.handleClick = this.handleClick.bind(this);
        this.updateFocusableElements = this.updateFocusableElements.bind(this);
    }
    
    // Focusable element selectors
    static get focusableElementsSelector() {
        return [
            'a[href]',
            'area[href]',
            'input:not([disabled]):not([type="hidden"]):not([aria-hidden])',
            'select:not([disabled]):not([aria-hidden])',
            'textarea:not([disabled]):not([aria-hidden])',
            'button:not([disabled]):not([aria-hidden])',
            'iframe',
            'object',
            'embed',
            '[contenteditable]',
            '[tabindex]:not([tabindex^="-"])'
        ].join(',');
    }
    
    // Get all focusable elements within the trap
    updateFocusableElements() {
        this.focusableElements = Array.from(
            this.element.querySelectorAll(FocusTrap.focusableElementsSelector)
        ).filter(element => {
            return this.isVisible(element) && !this.isDisabled(element);
        });
    }
    
    // Check if element is visible
    isVisible(element) {
        const style = window.getComputedStyle(element);
        return style.display !== 'none' && 
               style.visibility !== 'hidden' && 
               style.opacity !== '0' &&
               element.offsetWidth > 0 && 
               element.offsetHeight > 0;
    }
    
    // Check if element is disabled
    isDisabled(element) {
        return element.disabled || 
               element.getAttribute('aria-disabled') === 'true' ||
               element.getAttribute('tabindex') === '-1';
    }
    
    // Get first focusable element
    getFirstFocusableElement() {
        return this.focusableElements[0] || null;
    }
    
    // Get last focusable element
    getLastFocusableElement() {
        return this.focusableElements[this.focusableElements.length - 1] || null;
    }
    
    // Activate the focus trap
    activate() {
        if (this.isActive) return;
        
        this.previouslyFocusedElement = document.activeElement;
        this.updateFocusableElements();
        
        // Set initial focus
        this.setInitialFocus();
        
        // Add event listeners
        document.addEventListener('keydown', this.handleKeydown, true);
        document.addEventListener('click', this.handleClick, true);
        
        // Add mutation observer to update focusable elements
        this.observer = new MutationObserver(this.updateFocusableElements);
        this.observer.observe(this.element, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['disabled', 'tabindex', 'aria-hidden', 'style', 'class']
        });
        
        this.isActive = true;
        
        // Dispatch activation event
        this.element.dispatchEvent(new CustomEvent('focustrap:activated', {
            detail: { focusTrap: this }
        }));
    }
    
    // Deactivate the focus trap
    deactivate() {
        if (!this.isActive) return;
        
        // Remove event listeners
        document.removeEventListener('keydown', this.handleKeydown, true);
        document.removeEventListener('click', this.handleClick, true);
        
        // Disconnect mutation observer
        if (this.observer) {
            this.observer.disconnect();
        }
        
        // Return focus to previously focused element
        if (this.options.returnFocusOnDeactivate && this.previouslyFocusedElement) {
            this.previouslyFocusedElement.focus();
        }
        
        this.isActive = false;
        
        // Dispatch deactivation event
        this.element.dispatchEvent(new CustomEvent('focustrap:deactivated', {
            detail: { focusTrap: this }
        }));
    }
    
    // Set initial focus
    setInitialFocus() {
        let elementToFocus = null;
        
        if (this.options.initialFocus) {
            if (typeof this.options.initialFocus === 'string') {
                elementToFocus = this.element.querySelector(this.options.initialFocus);
            } else if (this.options.initialFocus instanceof HTMLElement) {
                elementToFocus = this.options.initialFocus;
            }
        }
        
        if (!elementToFocus) {
            elementToFocus = this.getFirstFocusableElement();
        }
        
        if (!elementToFocus && this.options.fallbackFocus) {
            if (typeof this.options.fallbackFocus === 'string') {
                elementToFocus = this.element.querySelector(this.options.fallbackFocus);
            } else if (this.options.fallbackFocus instanceof HTMLElement) {
                elementToFocus = this.options.fallbackFocus;
            }
        }
        
        if (!elementToFocus) {
            elementToFocus = this.element;
            this.element.setAttribute('tabindex', '-1');
        }
        
        elementToFocus.focus();
    }
    
    // Handle keydown events
    handleKeydown(event) {
        if (!this.isActive) return;
        
        // Handle Escape key
        if (event.key === 'Escape' && this.options.escapeDeactivates) {
            event.preventDefault();
            this.deactivate();
            return;
        }
        
        // Handle Tab key
        if (event.key === 'Tab') {
            this.handleTabKey(event);
        }
    }
    
    // Handle Tab key navigation
    handleTabKey(event) {
        this.updateFocusableElements();
        
        if (this.focusableElements.length === 0) {
            event.preventDefault();
            return;
        }
        
        const firstElement = this.getFirstFocusableElement();
        const lastElement = this.getLastFocusableElement();
        const currentElement = document.activeElement;
        
        if (event.shiftKey) {
            // Shift + Tab (backward)
            if (currentElement === firstElement || !this.element.contains(currentElement)) {
                event.preventDefault();
                lastElement.focus();
            }
        } else {
            // Tab (forward)
            if (currentElement === lastElement || !this.element.contains(currentElement)) {
                event.preventDefault();
                firstElement.focus();
            }
        }
    }
    
    // Handle click events
    handleClick(event) {
        if (!this.isActive) return;
        
        const clickedElement = event.target;
        
        // Allow clicks inside the trap
        if (this.element.contains(clickedElement)) {
            return;
        }
        
        // Handle clicks outside the trap
        if (this.options.clickOutsideDeactivates) {
            if (!this.options.allowOutsideClick || !this.options.allowOutsideClick(event)) {
                event.preventDefault();
                event.stopPropagation();
                this.deactivate();
            }
        } else {
            // Prevent clicks outside and return focus
            event.preventDefault();
            event.stopPropagation();
            
            const firstElement = this.getFirstFocusableElement();
            if (firstElement) {
                firstElement.focus();
            }
        }
    }
    
    // Pause the focus trap
    pause() {
        if (!this.isActive) return;
        
        document.removeEventListener('keydown', this.handleKeydown, true);
        document.removeEventListener('click', this.handleClick, true);
    }
    
    // Unpause the focus trap
    unpause() {
        if (!this.isActive) return;
        
        document.addEventListener('keydown', this.handleKeydown, true);
        document.addEventListener('click', this.handleClick, true);
    }
}

// Focus Trap Manager for multiple traps
class FocusTrapManager {
    constructor() {
        this.traps = [];
    }
    
    // Create and activate a focus trap
    createTrap(element, options = {}) {
        const trap = new FocusTrap(element, options);
        this.traps.push(trap);
        trap.activate();
        return trap;
    }
    
    // Deactivate and remove a trap
    removeTrap(trap) {
        const index = this.traps.indexOf(trap);
        if (index > -1) {
            trap.deactivate();
            this.traps.splice(index, 1);
        }
    }
    
    // Get active trap
    getActiveTrap() {
        return this.traps.find(trap => trap.isActive) || null;
    }
    
    // Deactivate all traps
    deactivateAll() {
        this.traps.forEach(trap => trap.deactivate());
        this.traps = [];
    }
}

// Auto-initialize focus traps
document.addEventListener('DOMContentLoaded', function() {
    const focusTrapManager = new FocusTrapManager();
    
    // Auto-initialize elements with data-focus-trap attribute
    const autoTrapElements = document.querySelectorAll('[data-focus-trap]');
    autoTrapElements.forEach(element => {
        const options = {};
        
        // Parse options from data attributes
        if (element.dataset.focusTrapInitial) {
            options.initialFocus = element.dataset.focusTrapInitial;
        }
        
        if (element.dataset.focusTrapFallback) {
            options.fallbackFocus = element.dataset.focusTrapFallback;
        }
        
        if (element.dataset.focusTrapEscape === 'false') {
            options.escapeDeactivates = false;
        }
        
        if (element.dataset.focusTrapClickOutside === 'false') {
            options.clickOutsideDeactivates = false;
        }
        
        if (element.dataset.focusTrapReturn === 'false') {
            options.returnFocusOnDeactivate = false;
        }
        
        // Create trap when element becomes visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.focusTrap) {
                    entry.target.focusTrap = focusTrapManager.createTrap(entry.target, options);
                }
            });
        });
        
        observer.observe(element);
    });
    
    // Handle modal/dialog focus traps
    document.addEventListener('show.bs.modal', function(event) {
        const modal = event.target;
        if (modal && !modal.focusTrap) {
            modal.focusTrap = focusTrapManager.createTrap(modal, {
                initialFocus: modal.querySelector('[autofocus]') || modal.querySelector('.btn-primary'),
                escapeDeactivates: true,
                clickOutsideDeactivates: false
            });
        }
    });
    
    document.addEventListener('hide.bs.modal', function(event) {
        const modal = event.target;
        if (modal && modal.focusTrap) {
            focusTrapManager.removeTrap(modal.focusTrap);
            modal.focusTrap = null;
        }
    });
    
    // Export manager globally
    window.focusTrapManager = focusTrapManager;
});

// Utility functions
const FocusTrapUtils = {
    // Create a focus trap for an element
    create: function(element, options = {}) {
        return new FocusTrap(element, options);
    },
    
    // Check if an element is focusable
    isFocusable: function(element) {
        const trap = new FocusTrap(document.body);
        return trap.focusableElements.includes(element);
    },
    
    // Get all focusable elements in a container
    getFocusableElements: function(container) {
        const trap = new FocusTrap(container);
        trap.updateFocusableElements();
        return trap.focusableElements;
    },
    
    // Focus first element in container
    focusFirst: function(container) {
        const elements = this.getFocusableElements(container);
        if (elements.length > 0) {
            elements[0].focus();
            return true;
        }
        return false;
    },
    
    // Focus last element in container
    focusLast: function(container) {
        const elements = this.getFocusableElements(container);
        if (elements.length > 0) {
            elements[elements.length - 1].focus();
            return true;
        }
        return false;
    }
};

// Export classes and utilities
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FocusTrap, FocusTrapManager, FocusTrapUtils };
} else {
    window.FocusTrap = FocusTrap;
    window.FocusTrapManager = FocusTrapManager;
    window.FocusTrapUtils = FocusTrapUtils;
}