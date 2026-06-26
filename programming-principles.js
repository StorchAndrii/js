// Принципи програмування: KISS, DRY, YAGNI

/* 
================================
KISS - Keep It Simple, Stupid
================================
*/

// Розшифровка: Keep It Simple, Stupid / Keep It Short and Simple
// Суть: Простота є ключовою метою при проектуванні, уникайте непотрібної складності

// ❌ Погано - надмірна складність
function isEven(num) {
  return num % 2 === 0 ? true : false;
}

// ✅ Добре - просто і зрозуміло
function isEvenSimple(num) {
  return num % 2 === 0;
}

// ❌ Погано - overengineering
class NumberValidatorFactory {
  constructor(config) {
    this.config = config;
    this.strategies = new Map();
  }
  
  registerStrategy(name, strategy) {
    this.strategies.set(name, strategy);
  }
  
  createValidator(strategyName) {
    const strategy = this.strategies.get(strategyName);
    return new NumberValidator(strategy);
  }
}

class NumberValidator {
  constructor(strategy) {
    this.strategy = strategy;
  }
  
  validate(num) {
    return this.strategy.execute(num);
  }
}

// ✅ Добре - KISS підхід
function isPositive(num) {
  return num > 0;
}

function isNegative(num) {
  return num < 0;
}

// ❌ Погано - складна вкладена логіка
function getUserName(data) {
  if (data) {
    if (data.user) {
      if (data.user.profile) {
        if (data.user.profile.name) {
          return data.user.profile.name;
        } else {
          return 'Guest';
        }
      } else {
        return 'Guest';
      }
    } else {
      return 'Guest';
    }
  } else {
    return 'Guest';
  }
}

// ✅ Добре - просто з optional chaining
function getUserNameSimple(data) {
  return data?.user?.profile?.name || 'Guest';
}

// ❌ Погано - надмірне абстрагування
class AbstractDataProcessor {
  process(data) {
    throw new Error('Must implement process method');
  }
}

class ConcreteDataProcessor extends AbstractDataProcessor {
  process(data) {
    return data.map(item => this.transform(item));
  }
  
  transform(item) {
    return item.toUpperCase();
  }
}

// ✅ Добре - простий підхід
function processData(data) {
  return data.map(item => item.toUpperCase());
}

/* 
================================
DRY - Don't Repeat Yourself
================================
*/

// Розшифровка: Don't Repeat Yourself
// Суть: Кожен елемент знань повинен мати єдине, однозначне представлення в системі
// Уникайте дублювання коду

// ❌ Погано - повторення коду
function getUserEmail(userId) {
  const response = fetch(`/api/users/${userId}`);
  const data = response.json();
  return data.email;
}

function getUserName(userId) {
  const response = fetch(`/api/users/${userId}`);
  const data = response.json();
  return data.name;
}

function getUserAge(userId) {
  const response = fetch(`/api/users/${userId}`);
  const data = response.json();
  return data.age;
}

// ✅ Добре - DRY підхід
async function getUser(userId) {
  const response = await fetch(`/api/users/${userId}`);
  return await response.json();
}

async function getUserProperty(userId, property) {
  const user = await getUser(userId);
  return user[property];
}

// Використання
// const email = await getUserProperty(123, 'email');
// const name = await getUserProperty(123, 'name');

// ❌ Погано - дублювання валідації
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function checkEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error('Invalid email');
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) ? true : false;
}

// ✅ Добре - один метод валідації
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isEmailValid(email) {
  return EMAIL_REGEX.test(email);
}

function validateEmailOrThrow(email) {
  if (!isEmailValid(email)) {
    throw new Error('Invalid email');
  }
  return true;
}

// ❌ Погано - повторення логіки знижок
function calculatePriceForStudent(price) {
  return price * 0.8; // 20% знижка
}

function calculatePriceForPensioner(price) {
  return price * 0.8; // 20% знижка
}

function calculatePriceForVIP(price) {
  return price * 0.9; // 10% знижка
}

// ✅ Добре - DRY з конфігурацією
const DISCOUNTS = {
  student: 0.2,
  pensioner: 0.2,
  vip: 0.1,
  regular: 0
};

function calculatePrice(price, userType) {
  const discount = DISCOUNTS[userType] || 0;
  return price * (1 - discount);
}

// Приклад використання
console.log(calculatePrice(1000, 'student')); // 800
console.log(calculatePrice(1000, 'vip')); // 900

// ❌ Погано - дублювання форматування
function formatUserFullName(user) {
  return `${user.firstName} ${user.lastName}`;
}

function displayEmployeeName(employee) {
  return `${employee.firstName} ${employee.lastName}`;
}

function getCustomerName(customer) {
  return `${customer.firstName} ${customer.lastName}`;
}

// ✅ Добре - одна функція
function getFullName(person) {
  return `${person.firstName} ${person.lastName}`;
}

/* 
================================
YAGNI - You Aren't Gonna Need It
================================
*/

// Розшифровка: You Aren't Gonna Need It
// Суть: Не додавайте функціональність, поки вона реально не потрібна
// Пишіть код для поточних вимог, а не для можливих майбутніх

// ❌ Погано - передчасна оптимізація та функціональність
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this.deletedAt = null;
    this.isActive = true;
    this.lastLogin = null;
    this.loginCount = 0;
    this.preferences = {};
    this.settings = {};
    this.metadata = {};
    // ... ще 20 полів "на майбутнє"
  }
  
  // Методи, які можливо ніколи не будуть використані
  softDelete() {
    this.deletedAt = new Date();
    this.isActive = false;
  }
  
  restore() {
    this.deletedAt = null;
    this.isActive = true;
  }
  
  trackLogin() {
    this.lastLogin = new Date();
    this.loginCount++;
  }
  
  updatePreference(key, value) {
    this.preferences[key] = value;
  }
  
  // ... ще 15 методів "про запас"
}

// ✅ Добре - YAGNI підхід (тільки те, що потрібно зараз)
class UserSimple {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
}

// Додаємо функціональність тільки коли вона реально потрібна

// ❌ Погано - універсальна функція "на всі випадки"
function universalDataProcessor(
  data,
  options = {
    transform: true,
    validate: true,
    sort: true,
    filter: true,
    cache: true,
    log: true,
    compress: true,
    encrypt: true
  }
) {
  let result = data;
  
  if (options.validate) {
    // складна валідація
  }
  
  if (options.transform) {
    // трансформація
  }
  
  if (options.filter) {
    // фільтрація
  }
  
  if (options.sort) {
    // сортування
  }
  
  if (options.cache) {
    // кешування
  }
  
  if (options.log) {
    // логування
  }
  
  if (options.compress) {
    // стиснення
  }
  
  if (options.encrypt) {
    // шифрування
  }
  
  return result;
}

// ✅ Добре - проста функція для поточних потреб
function processData(data) {
  return data.map(item => item.value);
}

// Додаємо інші функції, коли вони справді потрібні
function validateData(data) {
  return data.filter(item => item.isValid);
}

// ❌ Погано - створення складної інфраструктури заздалегідь
class ConfigurationManager {
  constructor() {
    this.configs = new Map();
    this.cache = new Map();
    this.watchers = [];
    this.validators = [];
  }
  
  register(key, config, validator) {
    this.configs.set(key, config);
    if (validator) {
      this.validators.push({ key, validator });
    }
  }
  
  watch(key, callback) {
    this.watchers.push({ key, callback });
  }
  
  // ... багато коду для функцій, які не використовуються
}

// ✅ Добре - простий об'єкт конфігурації
const config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000
};

// Розширюємо тільки коли потрібно

/* 
================================
КОМБІНАЦІЯ ПРИНЦИПІВ
================================
*/

// Поєднання KISS + DRY + YAGNI

// ❌ Погано - порушує всі три принципи
class ComplexUserManager {
  constructor() {
    this.users = [];
    this.cache = new Map();
    this.eventListeners = [];
    this.middleware = [];
  }
  
  addUser(userData) {
    // Складна валідація (порушує KISS)
    if (!userData) {
      throw new Error('No data');
    }
    if (!userData.name) {
      throw new Error('No name');
    }
    if (!userData.email) {
      throw new Error('No email');
    }
    if (!userData.age) {
      throw new Error('No age');
    }
    
    // Дублювання коду (порушує DRY)
    const user = {
      id: Math.random(),
      name: userData.name,
      email: userData.email,
      age: userData.age,
      createdAt: new Date()
    };
    
    this.users.push(user);
    this.cache.set(user.id, user);
    this.notifyListeners('userAdded', user);
    return user;
  }
  
  updateUser(userId, updates) {
    // Знову складна валідація (дублювання)
    if (!updates) {
      throw new Error('No data');
    }
    if (!updates.name && !updates.email && !updates.age) {
      throw new Error('No updates');
    }
    
    const user = this.users.find(u => u.id === userId);
    Object.assign(user, updates);
    this.cache.set(userId, user);
    this.notifyListeners('userUpdated', user);
  }
  
  // Методи, які можливо ніколи не будуть потрібні (порушує YAGNI)
  enableCaching() { /* ... */ }
  disableCaching() { /* ... */ }
  addMiddleware(fn) { /* ... */ }
  removeMiddleware(fn) { /* ... */ }
}

// ✅ Добре - дотримання всіх принципів
class SimpleUserManager {
  constructor() {
    this.users = [];
  }
  
  // KISS: проста валідація
  validateUser(userData) {
    const required = ['name', 'email', 'age'];
    for (const field of required) {
      if (!userData[field]) {
        throw new Error(`Missing required field: ${field}`);
      }
    }
  }
  
  // YAGNI: тільки базовий функціонал
  addUser(userData) {
    this.validateUser(userData); // DRY: використовуємо валідацію
    const user = {
      id: Date.now(),
      ...userData,
      createdAt: new Date()
    };
    this.users.push(user);
    return user;
  }
  
  updateUser(userId, updates) {
    const user = this.users.find(u => u.id === userId);
    if (!user) throw new Error('User not found');
    Object.assign(user, updates);
    return user;
  }
  
  getUser(userId) {
    return this.users.find(u => u.id === userId);
  }
}

/* 
================================
ПРАКТИЧНІ ПОРАДИ
================================
*/

const bestPractices = {
  KISS: [
    "Пишіть код так, щоб його міг зрозуміти junior розробник",
    "Якщо є два шляхи - обирайте простіший",
    "Уникайте передчасної оптимізації",
    "Розбивайте складні функції на прості",
    "Використовуйте зрозумілі назви змінних"
  ],
  
  DRY: [
    "Виносьте повторюваний код у функції",
    "Використовуйте константи для магічних значень",
    "Створюйте утиліти для загальної логіки",
    "Але не перестарайтесь - іноді невелике дублювання краще, ніж складна абстракція",
    "Правило трьох: якщо код повторюється 3 рази - час рефакторити"
  ],
  
  YAGNI: [
    "Не пишіть код 'на майбутнє'",
    "Додавайте функціональність тільки коли вона потрібна",
    "Не створюйте універсальні рішення для специфічних проблем",
    "Краще додати функціональність пізніше, ніж підтримувати невикористовуваний код",
    "Фокус на поточних вимогах"
  ]
};

/* 
================================
КОЛИ МОЖНА ПОРУШУВАТИ ПРИНЦИПИ
================================
*/

const exceptions = {
  KISS: "Іноді складність виправдана - складні алгоритми, безпека, продуктивність",
  DRY: "Невелике дублювання краще, ніж надмірна зв'язаність модулів",
  YAGNI: "Критична інфраструктура (логування, моніторинг) краще додати відразу"
};

// Приклад: коли дублювання краще за DRY
// Два різних модулі з подібною логікою, але різними цілями
function formatUserDate(date) {
  return date.toLocaleDateString('uk-UA');
}

function formatOrderDate(date) {
  return date.toLocaleDateString('uk-UA'); // Схоже, але може змінитись окремо
}
// Це нормально - модулі можуть еволюціонувати незалежно

console.log('Принципи завантажені: KISS, DRY, YAGNI');



// Рекурсія не є проблемою сама по собі.
// Проблема виникає, коли просту задачу можна розв'язати зрозуміліше й ефективніше.
const fibonacci = (n) => {
  if (n <= 1) return n;

  let previous = 0;
  let current = 1;

  for (let index = 2; index <= n; index++) {
    const next = previous + current;
    previous = current;
    current = next;
  }

  return current;
};

fibonacci(10); // 55
