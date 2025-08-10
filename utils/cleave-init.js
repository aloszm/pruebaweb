// Victory Digital Agency - Cleave.js Initialization
document.addEventListener('DOMContentLoaded', function() {
    
    // Phone number formatting
    const phoneInputs = document.querySelectorAll('input[type="tel"], input[data-format="phone"]');
    phoneInputs.forEach(input => {
        new Cleave(input, {
            phone: true,
            phoneRegionCode: 'US',
            delimiter: ' ',
            blocks: [0, 3, 3, 4],
            prefix: '+1'
        });
    });
    
    // Credit card formatting
    const creditCardInputs = document.querySelectorAll('input[data-format="credit-card"]');
    creditCardInputs.forEach(input => {
        new Cleave(input, {
            creditCard: true,
            delimiter: ' ',
            blocks: [4, 4, 4, 4]
        });
    });
    
    // Date formatting
    const dateInputs = document.querySelectorAll('input[data-format="date"]');
    dateInputs.forEach(input => {
        new Cleave(input, {
            date: true,
            delimiter: '/',
            datePattern: ['m', 'd', 'Y']
        });
    });
    
    // Time formatting
    const timeInputs = document.querySelectorAll('input[data-format="time"]');
    timeInputs.forEach(input => {
        new Cleave(input, {
            time: true,
            timePattern: ['h', 'm'],
            timeFormat: '24'
        });
    });
    
    // Currency formatting
    const currencyInputs = document.querySelectorAll('input[data-format="currency"]');
    currencyInputs.forEach(input => {
        new Cleave(input, {
            numeral: true,
            numeralThousandsGroupStyle: 'thousand',
            prefix: '$',
            noImmediatePrefix: true,
            rawValueTrimPrefix: true
        });
    });
    
    // Percentage formatting
    const percentageInputs = document.querySelectorAll('input[data-format="percentage"]');
    percentageInputs.forEach(input => {
        new Cleave(input, {
            numeral: true,
            numeralDecimalScale: 2,
            numeralPositiveOnly: true,
            suffix: '%',
            rawValueTrimSuffix: true
        });
    });
    
    // Numeric formatting
    const numericInputs = document.querySelectorAll('input[data-format="numeric"]');
    numericInputs.forEach(input => {
        new Cleave(input, {
            numeral: true,
            numeralThousandsGroupStyle: 'thousand'
        });
    });
    
    // Custom formatting for specific fields
    const customFormats = {
        // Social Security Number
        'ssn': {
            blocks: [3, 2, 4],
            delimiter: '-',
            numericOnly: true
        },
        
        // ZIP Code
        'zip': {
            blocks: [5, 4],
            delimiter: '-',
            numericOnly: true
        },
        
        // Tax ID
        'tax-id': {
            blocks: [2, 7],
            delimiter: '-',
            numericOnly: true
        },
        
        // License Plate
        'license-plate': {
            blocks: [3, 4],
            delimiter: '-',
            uppercase: true
        }
    };
    
    // Apply custom formats
    Object.keys(customFormats).forEach(formatType => {
        const inputs = document.querySelectorAll(`input[data-format="${formatType}"]`);
        inputs.forEach(input => {
            new Cleave(input, customFormats[formatType]);
        });
    });
    
    // Dynamic formatting based on input type detection
    const autoFormatInputs = document.querySelectorAll('input[data-auto-format="true"]');
    autoFormatInputs.forEach(input => {
        input.addEventListener('input', function() {
            const value = this.value.replace(/\D/g, '');
            
            // Detect and format based on input pattern
            if (value.length === 10 && value.match(/^\d{10}$/)) {
                // Phone number
                if (!this.cleave) {
                    this.cleave = new Cleave(this, {
                        phone: true,
                        phoneRegionCode: 'US'
                    });
                }
            } else if (value.length >= 13 && value.length <= 19) {
                // Credit card
                if (!this.cleave) {
                    this.cleave = new Cleave(this, {
                        creditCard: true
                    });
                }
            }
        });
    });
    
    // Validation integration
    const validatedInputs = document.querySelectorAll('input[data-cleave-validate="true"]');
    validatedInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const rawValue = this.cleave ? this.cleave.getRawValue() : this.value;
            
            // Trigger validation with raw value
            if (window.ValidationUtils) {
                const inputType = this.getAttribute('data-format') || this.type;
                let isValid = true;
                
                switch (inputType) {
                    case 'phone':
                        isValid = ValidationUtils.isValidPhone(rawValue);
                        break;
                    case 'credit-card':
                        isValid = ValidationUtils.isValidCreditCard(rawValue);
                        break;
                    case 'email':
                        isValid = ValidationUtils.isValidEmail(rawValue);
                        break;
                    case 'currency':
                    case 'numeric':
                        isValid = ValidationUtils.isNumeric(rawValue);
                        break;
                }
                
                // Display validation result
                if (!isValid) {
                    this.classList.add('border-red-400');
                    this.classList.remove('border-gray-600');
                } else {
                    this.classList.remove('border-red-400');
                    this.classList.add('border-gray-600');
                }
            }
        });
    });
    
    // Form submission handling
    const forms = document.querySelectorAll('form[data-cleave-form="true"]');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            // Get raw values from Cleave inputs before submission
            const cleaveInputs = this.querySelectorAll('input');
            cleaveInputs.forEach(input => {
                if (input.cleave) {
                    // Store raw value in a hidden field or data attribute
                    const rawValue = input.cleave.getRawValue();
                    input.setAttribute('data-raw-value', rawValue);
                    
                    // Optionally replace the value with raw value for submission
                    if (input.getAttribute('data-submit-raw') === 'true') {
                        input.value = rawValue;
                    }
                }
            });
        });
    });
});

// Utility functions for Cleave integration
const CleaveUtils = {
    // Get raw value from Cleave input
    getRawValue: function(input) {
        return input.cleave ? input.cleave.getRawValue() : input.value;
    },
    
    // Set value to Cleave input
    setValue: function(input, value) {
        if (input.cleave) {
            input.cleave.setRawValue(value);
        } else {
            input.value = value;
        }
    },
    
    // Destroy Cleave instance
    destroy: function(input) {
        if (input.cleave) {
            input.cleave.destroy();
            input.cleave = null;
        }
    },
    
    // Reinitialize Cleave with new options
    reinitialize: function(input, options) {
        this.destroy(input);
        input.cleave = new Cleave(input, options);
    },
    
    // Get formatted value
    getFormattedValue: function(input) {
        return input.value;
    },
    
    // Validate Cleave input
    validate: function(input) {
        const rawValue = this.getRawValue(input);
        const formatType = input.getAttribute('data-format');
        
        if (!window.ValidationUtils) return true;
        
        switch (formatType) {
            case 'phone':
                return ValidationUtils.isValidPhone(rawValue);
            case 'credit-card':
                return ValidationUtils.isValidCreditCard(rawValue);
            case 'email':
                return ValidationUtils.isValidEmail(rawValue);
            case 'currency':
            case 'numeric':
                return ValidationUtils.isNumeric(rawValue);
            default:
                return true;
        }
    }
};

// Export for global use
window.CleaveUtils = CleaveUtils;