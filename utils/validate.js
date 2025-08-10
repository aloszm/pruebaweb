// Victory Digital Agency - Validation Utilities
class ValidationUtils {
    
    // Email validation
    static isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Phone validation
    static isValidPhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }
    
    // URL validation
    static isValidURL(url) {
        const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
        return urlRegex.test(url);
    }
    
    // Required field validation
    static isRequired(value) {
        return value && value.trim() !== '';
    }
    
    // Minimum length validation
    static hasMinLength(value, minLength) {
        return value && value.length >= minLength;
    }
    
    // Maximum length validation
    static hasMaxLength(value, maxLength) {
        return value && value.length <= maxLength;
    }
    
    // Numeric validation
    static isNumeric(value) {
        return !isNaN(value) && !isNaN(parseFloat(value));
    }
    
    // Alphabetic validation
    static isAlphabetic(value) {
        const alphaRegex = /^[a-zA-ZÀ-ÿ\s]+$/;
        return alphaRegex.test(value);
    }
    
    // Alphanumeric validation
    static isAlphanumeric(value) {
        const alphanumericRegex = /^[a-zA-Z0-9À-ÿ\s]+$/;
        return alphanumericRegex.test(value);
    }
    
    // Password strength validation
    static isStrongPassword(password) {
        // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
        const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return strongPasswordRegex.test(password);
    }
    
    // Credit card validation (Luhn algorithm)
    static isValidCreditCard(cardNumber) {
        const cleanNumber = cardNumber.replace(/\s/g, '');
        
        if (!/^\d+$/.test(cleanNumber)) {
            return false;
        }
        
        let sum = 0;
        let shouldDouble = false;
        
        for (let i = cleanNumber.length - 1; i >= 0; i--) {
            let digit = parseInt(cleanNumber.charAt(i));
            
            if (shouldDouble) {
                digit *= 2;
                if (digit > 9) {
                    digit -= 9;
                }
            }
            
            sum += digit;
            shouldDouble = !shouldDouble;
        }
        
        return sum % 10 === 0;
    }
    
    // Date validation
    static isValidDate(dateString) {
        const date = new Date(dateString);
        return date instanceof Date && !isNaN(date);
    }
    
    // Age validation
    static isValidAge(birthDate, minAge = 18) {
        const today = new Date();
        const birth = new Date(birthDate);
        const age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        
        return age >= minAge;
    }
    
    // File validation
    static isValidFileType(file, allowedTypes) {
        return allowedTypes.includes(file.type);
    }
    
    static isValidFileSize(file, maxSizeInMB) {
        const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
        return file.size <= maxSizeInBytes;
    }
    
    // Sanitization methods
    static sanitizeHTML(str) {
        const temp = document.createElement('div');
        temp.textContent = str;
        return temp.innerHTML;
    }
    
    static sanitizeInput(str) {
        return str.replace(/[<>\"']/g, '');
    }
    
    // Format validation messages
    static getErrorMessage(field, rule, value) {
        const messages = {
            required: `El campo ${field} es obligatorio`,
            email: `Por favor ingresa un email válido`,
            phone: `Por favor ingresa un teléfono válido`,
            url: `Por favor ingresa una URL válida`,
            minLength: `El campo ${field} debe tener al menos ${value} caracteres`,
            maxLength: `El campo ${field} no puede exceder ${value} caracteres`,
            numeric: `El campo ${field} debe ser numérico`,
            alphabetic: `El campo ${field} solo puede contener letras`,
            alphanumeric: `El campo ${field} solo puede contener letras y números`,
            strongPassword: `La contraseña debe tener al menos 8 caracteres, incluyendo mayúsculas, minúsculas, números y símbolos`,
            creditCard: `Por favor ingresa un número de tarjeta válido`,
            date: `Por favor ingresa una fecha válida`,
            age: `Debes ser mayor de ${value} años`,
            fileType: `Tipo de archivo no permitido`,
            fileSize: `El archivo excede el tamaño máximo permitido`
        };
        
        return messages[rule] || `Error de validación en ${field}`;
    }
    
    // Validate form data
    static validateFormData(formData, rules) {
        const errors = {};
        
        for (const [field, fieldRules] of Object.entries(rules)) {
            const value = formData[field];
            errors[field] = [];
            
            for (const rule of fieldRules) {
                const [ruleName, ruleValue] = rule.split(':');
                let isValid = true;
                
                switch (ruleName) {
                    case 'required':
                        isValid = this.isRequired(value);
                        break;
                    case 'email':
                        isValid = !value || this.isValidEmail(value);
                        break;
                    case 'phone':
                        isValid = !value || this.isValidPhone(value);
                        break;
                    case 'url':
                        isValid = !value || this.isValidURL(value);
                        break;
                    case 'minLength':
                        isValid = !value || this.hasMinLength(value, parseInt(ruleValue));
                        break;
                    case 'maxLength':
                        isValid = !value || this.hasMaxLength(value, parseInt(ruleValue));
                        break;
                    case 'numeric':
                        isValid = !value || this.isNumeric(value);
                        break;
                    case 'alphabetic':
                        isValid = !value || this.isAlphabetic(value);
                        break;
                    case 'alphanumeric':
                        isValid = !value || this.isAlphanumeric(value);
                        break;
                    case 'strongPassword':
                        isValid = !value || this.isStrongPassword(value);
                        break;
                    case 'creditCard':
                        isValid = !value || this.isValidCreditCard(value);
                        break;
                    case 'date':
                        isValid = !value || this.isValidDate(value);
                        break;
                    case 'age':
                        isValid = !value || this.isValidAge(value, parseInt(ruleValue));
                        break;
                }
                
                if (!isValid) {
                    errors[field].push(this.getErrorMessage(field, ruleName, ruleValue));
                }
            }
        }
        
        return errors;
    }
    
    // Real-time validation
    static setupRealTimeValidation(formSelector, rules) {
        const form = document.querySelector(formSelector);
        if (!form) return;
        
        for (const [field, fieldRules] of Object.entries(rules)) {
            const input = form.querySelector(`[name="${field}"]`);
            if (!input) continue;
            
            input.addEventListener('blur', () => {
                const value = input.value;
                const fieldErrors = [];
                
                for (const rule of fieldRules) {
                    const [ruleName, ruleValue] = rule.split(':');
                    let isValid = true;
                    
                    // Apply validation logic here (same as above)
                    // ... validation logic ...
                    
                    if (!isValid) {
                        fieldErrors.push(this.getErrorMessage(field, ruleName, ruleValue));
                    }
                }
                
                this.displayFieldErrors(input, fieldErrors);
            });
            
            input.addEventListener('input', () => {
                this.clearFieldErrors(input);
            });
        }
    }
    
    // Display field errors
    static displayFieldErrors(input, errors) {
        const container = input.closest('.form-group') || input.parentElement;
        let errorElement = container.querySelector('.validation-error');
        
        if (errors.length > 0) {
            if (!errorElement) {
                errorElement = document.createElement('div');
                errorElement.className = 'validation-error text-red-400 text-sm mt-1';
                container.appendChild(errorElement);
            }
            
            errorElement.textContent = errors[0];
            input.classList.add('border-red-400');
            input.classList.remove('border-gray-600');
        } else {
            if (errorElement) {
                errorElement.remove();
            }
            input.classList.remove('border-red-400');
            input.classList.add('border-gray-600');
        }
    }
    
    // Clear field errors
    static clearFieldErrors(input) {
        const container = input.closest('.form-group') || input.parentElement;
        const errorElement = container.querySelector('.validation-error');
        
        if (errorElement) {
            errorElement.remove();
        }
        
        input.classList.remove('border-red-400');
        input.classList.add('border-gray-600');
    }
}

// Export for global use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ValidationUtils;
} else {
    window.ValidationUtils = ValidationUtils;
}