// ============================================
// ТИПИ ВАЛІДАЦІЙ
// ============================================

// ============================================
// 1. CLIENT-SIDE VALIDATION (HTML5)
// ============================================

// HTML атрибути для валідації
const htmlValidationExample = `
<form>
  <!-- Required -->
  <input type="text" name="username" required>
  
  <!-- Email -->
  <input type="email" name="email" required>
  
  <!-- Pattern (regex) -->
  <input type="text" pattern="[A-Za-z]{3,}" title="Мінімум 3 літери">
  
  <!-- Min/Max length -->
  <input type="text" minlength="3" maxlength="20">
  
  <!-- Min/Max value -->
  <input type="number" min="18" max="120">
  
  <!-- Step -->
  <input type="number" step="0.01">
</form>
`;

// ============================================
// 2. CLIENT-SIDE VALIDATION (JavaScript)
// ============================================

// Базові валідатори
const validators = {
    // Перевірка на порожнє значення
    required: (value) => {
        if (!value || value.toString().trim() === '') {
            return 'Поле обов\'язкове';
        }
        return null;
    },

    // Email
    email: (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            return 'Невірний формат email';
        }
        return null;
    },

    // Мінімальна довжина
    minLength: (min) => (value) => {
        if (value.length < min) {
            return `Мінімум ${min} символів`;
        }
        return null;
    },

    // Максимальна довжина
    maxLength: (max) => (value) => {
        if (value.length > max) {
            return `Максимум ${max} символів`;
        }
        return null;
    },

    // Діапазон чисел
    range: (min, max) => (value) => {
        const num = Number(value);
        if (num < min || num > max) {
            return `Значення має бути між ${min} та ${max}`;
        }
        return null;
    },

    // Телефон (український формат)
    phone: (value) => {
        const phoneRegex = /^(\+38)?0\d{9}$/;
        if (!phoneRegex.test(value.replace(/\s/g, ''))) {
            return 'Невірний формат телефону';
        }
        return null;
    },

    // URL
    url: (value) => {
        try {
            new URL(value);
            return null;
        } catch {
            return 'Невірний формат URL';
        }
    },

    // Тільки літери
    alpha: (value) => {
        const alphaRegex = /^[a-zA-Zа-яА-ЯіІїЇєЄ]+$/;
        if (!alphaRegex.test(value)) {
            return 'Тільки літери';
        }
        return null;
    },

    // Літери та цифри
    alphanumeric: (value) => {
        const alphanumericRegex = /^[a-zA-Z0-9а-яА-ЯіІїЇєЄ]+$/;
        if (!alphanumericRegex.test(value)) {
            return 'Тільки літери та цифри';
        }
        return null;
    },

    // Сильний пароль
    strongPassword: (value) => {
        if (value.length < 8) {
            return 'Пароль має містити мінімум 8 символів';
        }
        if (!/[A-Z]/.test(value)) {
            return 'Пароль має містити велику літеру';
        }
        if (!/[a-z]/.test(value)) {
            return 'Пароль має містити малу літеру';
        }
        if (!/[0-9]/.test(value)) {
            return 'Пароль має містити цифру';
        }
        if (!/[!@#$%^&*]/.test(value)) {
            return 'Пароль має містити спеціальний символ';
        }
        return null;
    },

    // Підтвердження паролю
    match: (fieldName) => (value, formData) => {
        if (value !== formData[fieldName]) {
            return 'Паролі не співпадають';
        }
        return null;
    }
};

// ============================================
// 3. ВИКОРИСТАННЯ ВАЛІДАТОРІВ
// ============================================

// Валідація одного поля
function validateField(value, rules) {
    for (const rule of rules) {
        const error = rule(value);
        if (error) {
            return error;
        }
    }
    return null;
}

// Приклад використання
const emailError = validateField('test@example', [
    validators.required,
    validators.email
]);
console.log('Email error:', emailError); // "Невірний формат email"

// ============================================
// 4. ВАЛІДАЦІЯ ФОРМИ
// ============================================

class FormValidator {
    constructor(formData, rules) {
        this.formData = formData;
        this.rules = rules;
        this.errors = {};
    }

    validate() {
        this.errors = {};

        for (const [field, fieldRules] of Object.entries(this.rules)) {
            const value = this.formData[field];
            
            for (const rule of fieldRules) {
                const error = rule(value, this.formData);
                if (error) {
                    this.errors[field] = error;
                    break; // Зупинитись на першій помилці
                }
            }
        }

        return Object.keys(this.errors).length === 0;
    }

    getErrors() {
        return this.errors;
    }

    getError(field) {
        return this.errors[field] || null;
    }
}

// Приклад використання
const formData = {
    username: 'jo',
    email: 'invalid-email',
    password: '123',
    confirmPassword: '456',
    age: '15'
};

const formRules = {
    username: [
        validators.required,
        validators.minLength(3),
        validators.maxLength(20),
        validators.alphanumeric
    ],
    email: [
        validators.required,
        validators.email
    ],
    password: [
        validators.required,
        validators.strongPassword
    ],
    confirmPassword: [
        validators.required,
        validators.match('password')
    ],
    age: [
        validators.required,
        validators.range(18, 120)
    ]
};

const validator = new FormValidator(formData, formRules);
const isValid = validator.validate();

console.log('Form is valid:', isValid);
console.log('Errors:', validator.getErrors());

// ============================================
// 5. ВАЛІДАЦІЯ В РЕАЛЬНОМУ ЧАСІ
// ============================================

function setupRealtimeValidation(formElement, rules) {
    const fields = formElement.querySelectorAll('input, textarea, select');
    
    fields.forEach(field => {
        const fieldName = field.name;
        const fieldRules = rules[fieldName];
        
        if (!fieldRules) return;

        // Валідація при втраті фокусу
        field.addEventListener('blur', () => {
            const error = validateField(field.value, fieldRules);
            displayError(field, error);
        });

        // Очищення помилки при введенні
        field.addEventListener('input', () => {
            if (field.classList.contains('error')) {
                const error = validateField(field.value, fieldRules);
                if (!error) {
                    clearError(field);
                }
            }
        });
    });

    // Валідація при submit
    formElement.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(formElement);
        const data = Object.fromEntries(formData);
        const validator = new FormValidator(data, rules);
        
        if (validator.validate()) {
            console.log('Form submitted:', data);
            // Відправка на сервер
        } else {
            // Показати всі помилки
            Object.entries(validator.getErrors()).forEach(([field, error]) => {
                const fieldElement = formElement.querySelector(`[name="${field}"]`);
                displayError(fieldElement, error);
            });
        }
    });
}

function displayError(field, error) {
    field.classList.add('error');
    
    let errorElement = field.parentElement.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        field.parentElement.appendChild(errorElement);
    }
    
    errorElement.textContent = error || '';
    errorElement.style.display = error ? 'block' : 'none';
}

function clearError(field) {
    field.classList.remove('error');
    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

// ============================================
// 6. ASYNC ВАЛІДАЦІЯ (SERVER-SIDE)
// ============================================

const asyncValidators = {
    // Перевірка унікальності username
    uniqueUsername: async (username) => {
        try {
            const response = await fetch(`/api/check-username?username=${username}`);
            const data = await response.json();
            
            if (!data.available) {
                return 'Це ім\'я вже зайняте';
            }
            return null;
        } catch (error) {
            return 'Помилка перевірки';
        }
    },

    // Перевірка унікальності email
    uniqueEmail: async (email) => {
        try {
            const response = await fetch(`/api/check-email?email=${email}`);
            const data = await response.json();
            
            if (!data.available) {
                return 'Цей email вже використовується';
            }
            return null;
        } catch (error) {
            return 'Помилка перевірки';
        }
    }
};

// Комбінована валідація (sync + async)
async function validateFieldAsync(value, syncRules, asyncRule) {
    // Спочатку синхронні правила
    for (const rule of syncRules) {
        const error = rule(value);
        if (error) {
            return error;
        }
    }
    
    // Потім асинхронне правило
    if (asyncRule) {
        return await asyncRule(value);
    }
    
    return null;
}

// Приклад використання
async function checkUsername() {
    const username = 'john_doe';
    const error = await validateFieldAsync(
        username,
        [validators.required, validators.minLength(3)],
        asyncValidators.uniqueUsername
    );
    
    console.log('Username validation:', error);
}

// ============================================
// 7. SCHEMA VALIDATION (в стилі Yup/Zod)
// ============================================

class Schema {
    constructor() {
        this.rules = {};
    }

    field(name, validators) {
        this.rules[name] = validators;
        return this;
    }

    validate(data) {
        const errors = {};

        for (const [field, validators] of Object.entries(this.rules)) {
            const value = data[field];
            
            for (const validator of validators) {
                const error = validator(value, data);
                if (error) {
                    errors[field] = error;
                    break;
                }
            }
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
}

// Приклад використання схеми
const userSchema = new Schema()
    .field('username', [validators.required, validators.minLength(3)])
    .field('email', [validators.required, validators.email])
    .field('age', [validators.required, validators.range(18, 120)]);

const userData = {
    username: 'john',
    email: 'john@example.com',
    age: 25
};

const result = userSchema.validate(userData);
console.log('Schema validation:', result);

// ============================================
// 8. КАСТОМНІ БІЗНЕС-ПРАВИЛА
// ============================================

const businessValidators = {
    // Вік для отримання водійських прав
    drivingAge: (value) => {
        const age = Number(value);
        if (age < 18) {
            return 'Мінімальний вік для водіння - 18 років';
        }
        if (age > 70) {
            return 'Необхідна додаткова медична довідка';
        }
        return null;
    },

    // Формат кредитної картки
    creditCard: (value) => {
        // Луна алгоритм
        const digits = value.replace(/\s/g, '').split('').map(Number);
        let sum = 0;
        let isEven = false;

        for (let i = digits.length - 1; i >= 0; i--) {
            let digit = digits[i];

            if (isEven) {
                digit *= 2;
                if (digit > 9) {
                    digit -= 9;
                }
            }

            sum += digit;
            isEven = !isEven;
        }

        if (sum % 10 !== 0) {
            return 'Невірний номер картки';
        }
        return null;
    },

    // Робочий час
    workingHours: (value) => {
        const [hours, minutes] = value.split(':').map(Number);
        const totalMinutes = hours * 60 + minutes;
        const workStart = 9 * 60; // 9:00
        const workEnd = 18 * 60; // 18:00

        if (totalMinutes < workStart || totalMinutes > workEnd) {
            return 'Час має бути в межах робочого дня (9:00-18:00)';
        }
        return null;
    },

    // Дата в майбутньому
    futureDate: (value) => {
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate <= today) {
            return 'Дата має бути в майбутньому';
        }
        return null;
    },

    // Вікенд
    notWeekend: (value) => {
        const date = new Date(value);
        const day = date.getDay();

        if (day === 0 || day === 6) {
            return 'Вихідні дні не доступні';
        }
        return null;
    }
};

// ============================================
// 9. УМОВНА ВАЛІДАЦІЯ
// ============================================

const conditionalValidators = {
    // Валідувати тільки якщо інше поле має певне значення
    requiredIf: (condition) => (value, formData) => {
        if (condition(formData) && !value) {
            return 'Поле обов\'язкове';
        }
        return null;
    },

    // Приклад: адреса доставки обов'язкова якщо доставка = "courier"
    deliveryAddress: validators.requiredIf(
        (data) => data.deliveryType === 'courier'
    )
};

// Використання
const orderData = {
    deliveryType: 'courier',
    deliveryAddress: '' // помилка!
};

// ============================================
// 10. FILE VALIDATION
// ============================================

const fileValidators = {
    // Максимальний розмір файлу
    maxFileSize: (maxSizeMB) => (file) => {
        const maxBytes = maxSizeMB * 1024 * 1024;
        if (file.size > maxBytes) {
            return `Файл має бути менше ${maxSizeMB}MB`;
        }
        return null;
    },

    // Дозволені типи файлів
    allowedTypes: (types) => (file) => {
        if (!types.includes(file.type)) {
            return `Дозволені формати: ${types.join(', ')}`;
        }
        return null;
    },

    // Розширення файлу
    allowedExtensions: (extensions) => (file) => {
        const ext = file.name.split('.').pop().toLowerCase();
        if (!extensions.includes(ext)) {
            return `Дозволені розширення: ${extensions.join(', ')}`;
        }
        return null;
    },

    // Розміри зображення
    imageSize: (minWidth, minHeight) => async (file) => {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                if (img.width < minWidth || img.height < minHeight) {
                    resolve(`Мінімальний розмір: ${minWidth}x${minHeight}px`);
                } else {
                    resolve(null);
                }
            };
            img.onerror = () => resolve('Невірний формат зображення');
            img.src = URL.createObjectURL(file);
        });
    }
};

// Приклад використання
function validateFile(file) {
    const rules = [
        fileValidators.maxFileSize(5),
        fileValidators.allowedTypes(['image/jpeg', 'image/png']),
        fileValidators.allowedExtensions(['jpg', 'jpeg', 'png'])
    ];

    for (const rule of rules) {
        const error = rule(file);
        if (error) {
            console.log('File error:', error);
            return false;
        }
    }

    return true;
}

// ============================================
// 11. ПРИКЛАД ПОВНОЇ ФОРМИ
// ============================================

const registrationForm = {
    data: {
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        age: '',
        phone: '',
        avatar: null
    },

    rules: {
        username: [
            validators.required,
            validators.minLength(3),
            validators.maxLength(20),
            validators.alphanumeric
        ],
        email: [
            validators.required,
            validators.email
        ],
        password: [
            validators.required,
            validators.strongPassword
        ],
        confirmPassword: [
            validators.required,
            validators.match('password')
        ],
        age: [
            validators.required,
            validators.range(18, 120)
        ],
        phone: [
            validators.required,
            validators.phone
        ]
    },

    async submit() {
        const validator = new FormValidator(this.data, this.rules);
        
        if (!validator.validate()) {
            console.log('Помилки валідації:', validator.getErrors());
            return;
        }

        // Async валідація
        const usernameError = await asyncValidators.uniqueUsername(this.data.username);
        if (usernameError) {
            console.log('Username error:', usernameError);
            return;
        }

        const emailError = await asyncValidators.uniqueEmail(this.data.email);
        if (emailError) {
            console.log('Email error:', emailError);
            return;
        }

        // Валідація файлу
        if (this.data.avatar) {
            const fileValid = validateFile(this.data.avatar);
            if (!fileValid) {
                return;
            }
        }

        // Відправка на сервер
        console.log('Форма валідна, відправляємо:', this.data);
    }
};

// ============================================
// ЕКСПОРТ
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validators,
        asyncValidators,
        businessValidators,
        fileValidators,
        FormValidator,
        Schema,
        validateField,
        validateFieldAsync
    };
}
