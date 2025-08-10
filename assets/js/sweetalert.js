// Victory Digital Agency - SweetAlert2 Configuration
class VictorySweetAlert {
    constructor() {
        this.defaultConfig = {
            background: '#1A1A2E',
            color: '#FFFFFF',
            confirmButtonColor: '#00F0FF',
            cancelButtonColor: '#6B7280',
            focusConfirm: false,
            focusCancel: false,
            allowOutsideClick: false,
            allowEscapeKey: true,
            showClass: {
                popup: 'animate__animated animate__fadeInUp animate__faster'
            },
            hideClass: {
                popup: 'animate__animated animate__fadeOutDown animate__faster'
            }
        };
        
        this.init();
    }
    
    init() {
        // Set default configuration
        if (typeof Swal !== 'undefined') {
            Swal.mixin(this.defaultConfig);
        }
        
        this.setupCustomStyles();
        this.setupEventListeners();
    }
    
    setupCustomStyles() {
        // Inject custom CSS for SweetAlert2
        const style = document.createElement('style');
        style.textContent = `
            .swal2-popup {
                border-radius: 16px !important;
                border: 1px solid rgba(255, 255, 255, 0.1) !important;
                backdrop-filter: blur(10px) !important;
                box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5) !important;
            }
            
            .swal2-title {
                color: #FFFFFF !important;
                font-family: 'Inter', sans-serif !important;
                font-weight: 700 !important;
            }
            
            .swal2-content {
                color: #D1D5DB !important;
                font-family: 'Inter', sans-serif !important;
            }
            
            .swal2-confirm {
                background: linear-gradient(135deg, #00F0FF 0%, #FFE500 100%) !important;
                color: #0F0F1A !important;
                border: none !important;
                border-radius: 50px !important;
                font-weight: 600 !important;
                padding: 12px 24px !important;
                transition: all 0.3s ease !important;
            }
            
            .swal2-confirm:hover {
                transform: translateY(-2px) scale(1.05) !important;
                box-shadow: 0 10px 30px rgba(0, 240, 255, 0.3) !important;
            }
            
            .swal2-cancel {
                background: transparent !important;
                color: #6B7280 !important;
                border: 2px solid #6B7280 !important;
                border-radius: 50px !important;
                font-weight: 600 !important;
                padding: 12px 24px !important;
                transition: all 0.3s ease !important;
            }
            
            .swal2-cancel:hover {
                background: #6B7280 !important;
                color: #FFFFFF !important;
                transform: translateY(-2px) !important;
            }
            
            .swal2-input {
                background: rgba(255, 255, 255, 0.05) !important;
                border: 1px solid rgba(255, 255, 255, 0.1) !important;
                border-radius: 8px !important;
                color: #FFFFFF !important;
                padding: 12px 16px !important;
                font-family: 'Inter', sans-serif !important;
            }
            
            .swal2-input:focus {
                border-color: #00F0FF !important;
                box-shadow: 0 0 0 3px rgba(0, 240, 255, 0.1) !important;
                outline: none !important;
            }
            
            .swal2-input::placeholder {
                color: #9CA3AF !important;
            }
            
            .swal2-loader {
                border-color: #00F0FF transparent #00F0FF transparent !important;
            }
            
            .swal2-icon.swal2-success .swal2-success-ring {
                border-color: rgba(0, 240, 255, 0.3) !important;
            }
            
            .swal2-icon.swal2-success .swal2-success-fix {
                background-color: #1A1A2E !important;
            }
            
            .swal2-icon.swal2-success [class^='swal2-success-line'] {
                background-color: #00F0FF !important;
            }
            
            .swal2-icon.swal2-error {
                border-color: #EF4444 !important;
                color: #EF4444 !important;
            }
            
            .swal2-icon.swal2-warning {
                border-color: #F59E0B !important;
                color: #F59E0B !important;
            }
            
            .swal2-icon.swal2-info {
                border-color: #3B82F6 !important;
                color: #3B82F6 !important;
            }
            
            .swal2-progress-steps .swal2-progress-step {
                background: #00F0FF !important;
            }
            
            .swal2-progress-steps .swal2-progress-step-line {
                background: rgba(0, 240, 255, 0.3) !important;
            }
        `;
        
        document.head.appendChild(style);
    }
    
    setupEventListeners() {
        // Auto-initialize elements with data-swal attributes
        document.addEventListener('click', (e) => {
            const element = e.target.closest('[data-swal]');
            if (element) {
                e.preventDefault();
                this.handleDataSwal(element);
            }
        });
    }
    
    handleDataSwal(element) {
        const swalType = element.dataset.swal;
        const title = element.dataset.swalTitle || '';
        const text = element.dataset.swalText || '';
        const confirmText = element.dataset.swalConfirm || 'Confirmar';
        const cancelText = element.dataset.swalCancel || 'Cancelar';
        
        switch (swalType) {
            case 'confirm':
                this.confirm(title, text, confirmText, cancelText);
                break;
            case 'success':
                this.success(title, text);
                break;
            case 'error':
                this.error(title, text);
                break;
            case 'warning':
                this.warning(title, text);
                break;
            case 'info':
                this.info(title, text);
                break;
            case 'input':
                this.input(title, text);
                break;
            default:
                this.basic(title, text);
        }
    }
    
    // Basic alert
    basic(title, text, icon = null) {
        return Swal.fire({
            title: title,
            text: text,
            icon: icon,
            ...this.defaultConfig
        });
    }
    
    // Success alert
    success(title = '¡Éxito!', text = 'Operación completada correctamente') {
        return Swal.fire({
            title: title,
            text: text,
            icon: 'success',
            timer: 3000,
            timerProgressBar: true,
            ...this.defaultConfig
        });
    }
    
    // Error alert
    error(title = 'Error', text = 'Ha ocurrido un error inesperado') {
        return Swal.fire({
            title: title,
            text: text,
            icon: 'error',
            ...this.defaultConfig
        });
    }
    
    // Warning alert
    warning(title = 'Advertencia', text = 'Por favor revisa la información') {
        return Swal.fire({
            title: title,
            text: text,
            icon: 'warning',
            ...this.defaultConfig
        });
    }
    
    // Info alert
    info(title = 'Información', text = 'Información importante') {
        return Swal.fire({
            title: title,
            text: text,
            icon: 'info',
            ...this.defaultConfig
        });
    }
    
    // Confirmation dialog
    confirm(title = '¿Estás seguro?', text = 'Esta acción no se puede deshacer', confirmText = 'Sí, continuar', cancelText = 'Cancelar') {
        return Swal.fire({
            title: title,
            text: text,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: confirmText,
            cancelButtonText: cancelText,
            ...this.defaultConfig
        });
    }
    
    // Input dialog
    input(title = 'Ingresa información', text = '', inputType = 'text', placeholder = '') {
        return Swal.fire({
            title: title,
            text: text,
            input: inputType,
            inputPlaceholder: placeholder,
            showCancelButton: true,
            confirmButtonText: 'Enviar',
            cancelButtonText: 'Cancelar',
            inputValidator: (value) => {
                if (!value) {
                    return 'Este campo es obligatorio';
                }
            },
            ...this.defaultConfig
        });
    }
    
    // Loading dialog
    loading(title = 'Cargando...', text = 'Por favor espera') {
        return Swal.fire({
            title: title,
            text: text,
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton: false,
            didOpen: () => {
                Swal.showLoading();
            },
            ...this.defaultConfig
        });
    }
    
    // Toast notification
    toast(title, icon = 'success', position = 'top-end') {
        const Toast = Swal.mixin({
            toast: true,
            position: position,
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            background: '#1A1A2E',
            color: '#FFFFFF',
            didOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer);
                toast.addEventListener('mouseleave', Swal.resumeTimer);
            }
        });
        
        return Toast.fire({
            icon: icon,
            title: title
        });
    }
    
    // Progress dialog
    progress(title = 'Procesando...', steps = []) {
        let currentStep = 0;
        
        return Swal.fire({
            title: title,
            html: `
                <div class="progress-container">
                    <div class="progress-bar" style="width: 0%; height: 4px; background: linear-gradient(135deg, #00F0FF 0%, #FFE500 100%); border-radius: 2px; transition: width 0.3s ease;"></div>
                    <div class="progress-text" style="margin-top: 16px; color: #D1D5DB;">Iniciando...</div>
                </div>
            `,
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton: false,
            didOpen: () => {
                const progressBar = Swal.getHtmlContainer().querySelector('.progress-bar');
                const progressText = Swal.getHtmlContainer().querySelector('.progress-text');
                
                const updateProgress = () => {
                    if (currentStep < steps.length) {
                        const progress = ((currentStep + 1) / steps.length) * 100;
                        progressBar.style.width = progress + '%';
                        progressText.textContent = steps[currentStep];
                        currentStep++;
                        setTimeout(updateProgress, 1000);
                    } else {
                        Swal.close();
                    }
                };
                
                updateProgress();
            },
            ...this.defaultConfig
        });
    }
    
    // Custom HTML dialog
    custom(html, options = {}) {
        return Swal.fire({
            html: html,
            showConfirmButton: false,
            showCloseButton: true,
            ...this.defaultConfig,
            ...options
        });
    }
    
    // Form dialog
    form(title, fields = []) {
        const formHtml = fields.map(field => {
            switch (field.type) {
                case 'text':
                case 'email':
                case 'tel':
                    return `
                        <div class="form-group" style="margin-bottom: 16px; text-align: left;">
                            <label style="display: block; margin-bottom: 8px; color: #D1D5DB; font-weight: 500;">${field.label}</label>
                            <input type="${field.type}" name="${field.name}" placeholder="${field.placeholder || ''}" 
                                   style="width: 100%; padding: 12px 16px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; color: #FFFFFF; font-family: 'Inter', sans-serif;"
                                   ${field.required ? 'required' : ''}>
                        </div>
                    `;
                case 'textarea':
                    return `
                        <div class="form-group" style="margin-bottom: 16px; text-align: left;">
                            <label style="display: block; margin-bottom: 8px; color: #D1D5DB; font-weight: 500;">${field.label}</label>
                            <textarea name="${field.name}" placeholder="${field.placeholder || ''}" rows="${field.rows || 4}"
                                      style="width: 100%; padding: 12px 16px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; color: #FFFFFF; font-family: 'Inter', sans-serif; resize: vertical;"
                                      ${field.required ? 'required' : ''}></textarea>
                        </div>
                    `;
                case 'select':
                    const options = field.options.map(option => 
                        `<option value="${option.value}">${option.text}</option>`
                    ).join('');
                    return `
                        <div class="form-group" style="margin-bottom: 16px; text-align: left;">
                            <label style="display: block; margin-bottom: 8px; color: #D1D5DB; font-weight: 500;">${field.label}</label>
                            <select name="${field.name}" 
                                    style="width: 100%; padding: 12px 16px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; color: #FFFFFF; font-family: 'Inter', sans-serif;"
                                    ${field.required ? 'required' : ''}>
                                <option value="">Selecciona una opción</option>
                                ${options}
                            </select>
                        </div>
                    `;
                default:
                    return '';
            }
        }).join('');
        
        return Swal.fire({
            title: title,
            html: `<form id="swal-form">${formHtml}</form>`,
            showCancelButton: true,
            confirmButtonText: 'Enviar',
            cancelButtonText: 'Cancelar',
            preConfirm: () => {
                const form = document.getElementById('swal-form');
                const formData = new FormData(form);
                const data = {};
                
                for (let [key, value] of formData.entries()) {
                    data[key] = value;
                }
                
                // Validate required fields
                const requiredFields = fields.filter(field => field.required);
                for (let field of requiredFields) {
                    if (!data[field.name] || data[field.name].trim() === '') {
                        Swal.showValidationMessage(`El campo ${field.label} es obligatorio`);
                        return false;
                    }
                }
                
                return data;
            },
            ...this.defaultConfig
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.victorySwal = new VictorySweetAlert();
});

// Export for global use
window.VictorySweetAlert = VictorySweetAlert;