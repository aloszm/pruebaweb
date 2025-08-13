# Sistema de Validación de Formularios - Victory Digital Agency

## Descripción
Sistema unificado de validación de formularios con validación en tiempo real, mensajes de error personalizados y integración con SweetAlert2.

## Uso Básico

### 1. Marcar el formulario para validación
```html
<form id="contact-form" data-validate-form>
    <!-- campos del formulario -->
</form>
```

### 2. Agregar reglas de validación a los campos
```html
<input 
    type="email" 
    name="email" 
    data-validate="required|email"
    class="form-input"
>

<input 
    type="text" 
    name="nombre" 
    data-validate="required|name|minLength:2"
    class="form-input"
>

<textarea 
    name="mensaje" 
    data-validate="required|minLength:10"
    class="form-input"
></textarea>
```

## Reglas de Validación Disponibles

| Regla | Descripción | Ejemplo |
|-------|-------------|---------|
| `required` | Campo obligatorio | `data-validate="required"` |
| `email` | Email válido | `data-validate="email"` |
| `phone` | Teléfono válido (MX/US) | `data-validate="phone"` |
| `name` | Solo letras y espacios | `data-validate="name"` |
| `number` | Número válido | `data-validate="number"` |
| `url` | URL válida | `data-validate="url"` |
| `minLength:X` | Mínimo X caracteres | `data-validate="minLength:5"` |
| `maxLength:X` | Máximo X caracteres | `data-validate="maxLength:100"` |
| `budget` | Rango de presupuesto válido | `data-validate="budget"` |
| `service` | Servicio válido | `data-validate="service"` |

## Características

### ✅ Validación en Tiempo Real
- Validación al perder el foco (blur)
- Limpieza de errores al escribir (input)

### ✅ Mensajes de Error Personalizados
- Mensajes en español
- Estilos consistentes con el diseño

### ✅ Integración con SweetAlert2
- Confirmación antes de enviar
- Mensajes de éxito/error elegantes
- Indicador de carga

### ✅ Utilidades Adicionales
- Formateo automático de teléfonos
- Auto-redimensionado de textareas
- Sanitización de inputs

## Personalización

### Agregar nuevas reglas de validación
```javascript
const validator = new FormValidator('#mi-formulario');
validator.addRule('customRule', (value, param) => {
    // Lógica de validación
    return isValid || 'Mensaje de error';
});
```

### Callback personalizado de envío
```javascript
new FormValidator('#mi-formulario', {
    submitCallback: (data) => {
        // Manejar envío personalizado
        console.log('Datos del formulario:', data);
    }
});
```

## Estructura de Archivos
```
assets/js/
├── form-validation.js     ← Sistema principal (ÚNICO archivo)
├── main.js               ← JavaScript principal
└── README-validation.md  ← Esta documentación
```

## Notas Importantes
- ✅ **Un solo archivo de validación** (form-validation.js)
- ✅ **No hay duplicación** de código
- ✅ **Fácil mantenimiento** y extensión
- ✅ **Integración completa** con el diseño del sitio