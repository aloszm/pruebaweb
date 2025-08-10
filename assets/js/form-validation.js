// Victory Digital Agency - Form Validation
class FormValidator {
    constructor(formSelector, options = {}) {
        this.form = document.querySelector(formSelector);
        this.options = {
            showErrors: true,
            realTimeValidation: true,
            submitCallback: null,
            ...options
        };
        
        this.rules = {};
        this.errors = {};
        
        if (this.form) {
            this.init();
        }
    }
    
    init() {
        this.setupEventListeners();
        this.setupValidationRules();
    }
    
    setupEventListeners() {
        // Submit event
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.validateForm();
        });
        
        // Real-time validation
        if (this.options.realTimeValidation) {
            const inputs = this.form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });
                
                input.addEventListener('input', () => {
                    this.clearFieldError(input);
                });
            });
        }
    }
    
    setupValidationRules() {
        // Email validation
        this.addRule('email', (value) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(value) || 'Por favor ingresa un email válido';
        });
        
        // Phone validation
        this.addRule('phone', (value) => {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            return phoneRegex.test(value.replace(/\s/g, '')) || 'Por favor ingresa un teléfono válido';
        });
        
        // Required validation
        this.addRule('required', (value) => {
            return value.trim() !== '' || 'Este campo es obligatorio';
        });
        
        // Min length validation
        this.addRule('minLength', (value, min) => {
            return value.length >= min || `Mínimo ${min} caracteres requeridos`;
        });
        
        // Max length validation
        this.addRule('maxLength', (value, max) => {
            return value.length <= max || `Máximo ${max} caracteres permitidos`;
        });
        
        // URL validation
        this.addRule('url', (value) => {
            const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
            return urlRegex.test(value) || 'Por favor ingresa una URL válida';
        });
    }
    
    addRule(name, validator) {
        this.rules[name] = validator;
    }
    
    validateField(field) {
        const fieldName = field.name || field.id;
        const value = field.value;
        const validationRules = field.dataset.validate ? field.dataset.validate.split('|') : [];
        
        this.errors[fieldName] = [];
        
        validationRules.forEach(rule => {
            const [ruleName, ruleValue] = rule.split(':');
            
            if (this.rules[ruleName]) {
                const result = this.rules[ruleName](value, ruleValue);
                if (result !== true) {
                    this.errors[fieldName].push(result);
                }
            }
        });
        
        if (this.options.showErrors) {
            this.displayFieldError(field, this.errors[fieldName]);
        }
        
        return this.errors[fieldName].length === 0;
    }
    
    validateForm() {
        const inputs = this.form.querySelectorAll('input[data-validate], textarea[data-validate], select[data-validate]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        if (isValid) {
            this.onValidSubmit();
        } else {
            this.onInvalidSubmit();
        }
        
        return isValid;
    }
    
    displayFieldError(field, errors) {
        const fieldContainer = field.closest('.form-group') || field.parentElement;
        let errorElement = fieldContainer.querySelector('.error-message');
        
        if (errors.length > 0) {
            if (!errorElement) {
                errorElement = document.createElement('div');
                errorElement.className = 'error-message text-red-400 text-sm mt-1';
                fieldContainer.appendChild(errorElement);
            }
            
            errorElement.textContent = errors[0];
            field.classList.add('border-red-400');
            field.classList.remove('border-gray-600');
        } else {
            if (errorElement) {
                errorElement.remove();
            }
            field.classList.remove('border-red-400');
            field.classList.add('border-gray-600');
        }
    }
    
    clearFieldError(field) {
        const fieldContainer = field.closest('.form-group') || field.parentElement;
        const errorElement = fieldContainer.querySelector('.error-message');
        
        if (errorElement) {
            errorElement.remove();
        }
        
        field.classList.remove('border-red-400');
        field.classList.add('border-gray-600');
    }
    
    onValidSubmit() {
        if (this.options.submitCallback) {
            this.options.submitCallback(this.getFormData());
        } else {
            this.submitForm();
        }
    }
    
    onInvalidSubmit() {
        // Scroll to first error
        const firstError = this.form.querySelector('.border-red-400');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
        
        // Show general error message
        this.showMessage('Por favor corrige los errores en el formulario', 'error');
    }
    
    getFormData() {
        const formData = new FormData(this.form);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }
        
        return data;
    }
    
    async submitForm() {
        const submitButton = this.form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.disabled = true;
        submitButton.innerHTML = '<div class="loader inline-block mr-2"></div>Enviando...';
        
        try {
            const formData = this.getFormData();
            
            // Simulate API call (replace with actual endpoint)
            const response = await fetch(this.form.action || '/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                this.showMessage('¡Mensaje enviado exitosamente! Te contactaremos pronto.', 'success');
                this.form.reset();
            } else {
                throw new Error('Error en el servidor');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            this.showMessage('Error al enviar el mensaje. Por favor intenta nuevamente.', 'error');
        } finally {
            // Restore button state
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    }
    
    showMessage(message, type = 'info') {
        // Remove existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const messageElement = document.createElement('div');
        messageElement.className = `form-message p-4 rounded-lg mb-4 ${
            type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
            type === 'error' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
            'bg-blue-500/20 text-blue-400 border border-blue-500/30'
        }`;
        messageElement.textContent = message;
        
        // Insert message at the top of the form
        this.form.insertBefore(messageElement, this.form.firstChild);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (messageElement.parentElement) {
                messageElement.remove();
            }
        }, 5000);
    }
    
    reset() {
        this.form.reset();
        this.errors = {};
        
        // Clear all error messages
        const errorMessages = this.form.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.remove());
        
        // Reset field styles
        const fields = this.form.querySelectorAll('input, textarea, select');
        fields.forEach(field => {
            field.classList.remove('border-red-400');
            field.classList.add('border-gray-600');
        });
    }
}

// Auto-initialize forms with data-validate-form attribute
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('[data-validate-form]');
    
    forms.forEach(form => {
        new FormValidator(`#${form.id}` || form.tagName.toLowerCase(), {
            submitCallback: (data) => {
                // Custom submit handling for each form
                if (form.id === 'contact-form') {
                    handleContactForm(data);
                }
            }
        });
    });
});

// Contact form specific handler
async function handleContactForm(data) {
    try {
        // Use SweetAlert2 for better UX
        if (typeof Swal !== 'undefined') {
            const result = await Swal.fire({
                title: '¿Enviar mensaje?',
                text: 'Tu mensaje será enviado a nuestro equipo.',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Sí, enviar',
                cancelButtonText: 'Cancelar',
                background: '#1A1A2E',
                color: '#FFFFFF',
                confirmButtonColor: '#00F0FF',
                cancelButtonColor: '#6B7280'
            });
            
            if (result.isConfirmed) {
                // Simulate sending (replace with actual API call)
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                Swal.fire({
                    title: '¡Mensaje Enviado!',
                    text: 'Gracias por contactarnos. Te responderemos pronto.',
                    icon: 'success',
                    background: '#1A1A2E',
                    color: '#FFFFFF',
                    confirmButtonColor: '#00F0FF'
                });
                
                // Reset form
                document.getElementById('contact-form').reset();
            }
        }
    } catch (error) {
        console.error('Error handling contact form:', error);
        
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                title: 'Error',
                text: 'Hubo un problema al enviar tu mensaje. Por favor intenta nuevamente.',
                icon: 'error',
                background: '#1A1A2E',
                color: '#FFFFFF',
                confirmButtonColor: '#00F0FF'
            });
        }
    }
}

// Export for global use
window.FormValidator = FormValidator;