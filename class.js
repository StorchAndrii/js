// ============================================
// КЛАСИ (CLASSES) В JAVASCRIPT
// ============================================

/*
КЛАСИ - сучасний синтаксис для створення об'єктів та наслідування.
Введені в ES6 (2015) як "синтаксичний цукор" над прототипами.

КЛЮЧОВІ КОНЦЕПЦІЇ:
✅ class - декларація класу
✅ constructor - ініціалізація об'єкта
✅ methods - функції класу
✅ extends - наслідування
✅ super - виклик батьківського класу
✅ static - статичні методи/поля
✅ private (#) - приватні поля
*/

// ═══════════════════════════════════════════════
// 1. БАЗОВИЙ СИНТАКСИС
// ═══════════════════════════════════════════════

// Декларація класу
class User {
    // Constructor - викликається при створенні об'єкта
    constructor(name, age) {
        this.name = name; // Публічна властивість
        this.age = age;
    }
    
    // Метод (функція класу)
    greet() {
        return `Привіт, мене звати ${this.name}`;
    }
    
    // Ще один метод
    getAge() {
        return this.age;
    }
}

// Створення екземпляра (instance)
const user1 = new User('Олег', 25);
console.log(user1.greet()); // "Привіт, мене звати Олег"
console.log(user1.age);     // 25

// Перевірка типу
console.log(user1 instanceof User);    // true
console.log(typeof User);              // "function"
console.log(typeof user1);             // "object"

// ⚠️ Класи ПОТРІБНО викликати з new
// User(); // Error: Class constructor User cannot be invoked without 'new'

// ═══════════════════════════════════════════════
// 2. CLASS vs FUNCTION CONSTRUCTOR
// ═══════════════════════════════════════════════

// СТАРИЙ СПОСІБ - Function Constructor
function UserOld(name, age) {
    this.name = name;
    this.age = age;
}

UserOld.prototype.greet = function() {
    return `Привіт, мене звати ${this.name}`;
};

// НОВИЙ СПОСІБ - Class
class UserNew {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    greet() {
        return `Привіт, мене звати ${this.name}`;
    }
}

// Результат однаковий!
const oldUser = new UserOld('Марія', 30);
const newUser = new UserNew('Марія', 30);

// РІЗНИЦЯ:
/*
┌─────────────────────────────────────────────────────────────┐
│ Function Constructor    │ Class                             │
├─────────────────────────┼───────────────────────────────────┤
│ Можна викликати без new │ Тільки з new                      │
│ Hoisting працює         │ Temporal Dead Zone                │
│ 'use strict' опціонально│ Завжди strict mode                │
│ Старий синтаксис        │ Сучасний, чистіший                │
│ Методи enumerable       │ Методи non-enumerable             │
└─────────────────────────┴───────────────────────────────────┘
*/

// Class не hoisted
// const x = new MyClass(); // ❌ Error - не можна до декларації
class MyClass {}

// Function hoisted
const y = new MyFunction(); // ✅ OK
function MyFunction() {}

// ═══════════════════════════════════════════════
// 3. CONSTRUCTOR (КОНСТРУКТОР)
// ═══════════════════════════════════════════════

class Product {
    constructor(name, price, quantity = 1) {
        // Ініціалізація властивостей
        this.name = name;
        this.price = price;
        this.quantity = quantity;
        
        // Валідація
        if (price < 0) {
            throw new Error('Ціна не може бути від\'ємною');
        }
        
        // Обчислювані властивості
        this.total = price * quantity;
        
        // Приватні дані (конвенція _ для "приватних")
        this._createdAt = new Date();
    }
    
    // Можна повернути інший об'єкт (рідко використовується)
    // constructor(name) {
    //     return { customName: name }; // Поверне цей об'єкт замість this
    // }
}

const product = new Product('Ноутбук', 20000, 2);
console.log(product.total); // 40000

// Constructor може бути відсутнім
class EmptyClass {
    // Автоматично створюється порожній constructor() {}
}

// ═══════════════════════════════════════════════
// 4. МЕТОДИ КЛАСУ
// ═══════════════════════════════════════════════

class Calculator {
    constructor(value = 0) {
        this.value = value;
    }
    
    // Звичайний метод
    add(num) {
        this.value += num;
        return this; // Повертаємо this для chaining
    }
    
    subtract(num) {
        this.value -= num;
        return this;
    }
    
    multiply(num) {
        this.value *= num;
        return this;
    }
    
    divide(num) {
        if (num === 0) {
            throw new Error('Ділення на нуль');
        }
        this.value /= num;
        return this;
    }
    
    // Метод без параметрів
    clear() {
        this.value = 0;
        return this;
    }
    
    // Метод що повертає результат
    getResult() {
        return this.value;
    }
}

// Method chaining (ланцюжок викликів)
const calc = new Calculator(10);
const result = calc
    .add(5)       // 15
    .multiply(2)  // 30
    .subtract(10) // 20
    .divide(4)    // 5
    .getResult(); // 5

console.log(result); // 5

// Методи в прототипі (non-enumerable)
console.log(Object.keys(calc)); // ["value"] - тільки властивості
for (let key in calc) {
    console.log(key); // "value" - методи не видно
}

// ═══════════════════════════════════════════════
// 5. GETTERS ТА SETTERS
// ═══════════════════════════════════════════════

class Person {
    constructor(firstName, lastName, birthYear) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.birthYear = birthYear;
    }
    
    // Getter - читання як властивості
    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    }
    
    // Setter - запис як властивості
    set fullName(value) {
        const parts = value.split(' ');
        this.firstName = parts[0];
        this.lastName = parts[1];
    }
    
    // Обчислювана властивість
    get age() {
        return new Date().getFullYear() - this.birthYear;
    }
    
    // Setter з валідацією
    set age(value) {
        if (value < 0 || value > 150) {
            throw new Error('Невірний вік');
        }
        this.birthYear = new Date().getFullYear() - value;
    }
}

const person = new Person('Олег', 'Іванов', 1995);

// Використання getter (БЕЗ дужок!)
console.log(person.fullName); // "Олег Іванов"
console.log(person.age);      // 31 (якщо зараз 2026)

// Використання setter (присвоєння)
person.fullName = 'Марія Петренко';
console.log(person.firstName); // "Марія"
console.log(person.lastName);  // "Петренко"

person.age = 25;
console.log(person.birthYear); // 2001

// Getter без setter (read-only)
class Circle {
    constructor(radius) {
        this.radius = radius;
    }
    
    get diameter() {
        return this.radius * 2;
    }
    
    get area() {
        return Math.PI * this.radius ** 2;
    }
    
    get circumference() {
        return 2 * Math.PI * this.radius;
    }
}

const circle = new Circle(5);
console.log(circle.area); // 78.54
// circle.area = 100; // ❌ Не працює - немає setter

// ═══════════════════════════════════════════════
// 6. STATIC МЕТОДИ ТА ВЛАСТИВОСТІ
// ═══════════════════════════════════════════════

/*
STATIC - належать класу, а не екземпляру
Викликаються на класі: Class.method(), а не instance.method()
*/

class MathHelper {
    // Static метод
    static add(a, b) {
        return a + b;
    }
    
    static multiply(a, b) {
        return a * b;
    }
    
    // Static властивість
    static PI = 3.14159;
    
    static E = 2.71828;
    
    // Static метод, що використовує static властивість
    static circleArea(radius) {
        return this.PI * radius ** 2;
    }
}

// Виклик на класі
console.log(MathHelper.add(5, 3));        // 8
console.log(MathHelper.PI);               // 3.14159
console.log(MathHelper.circleArea(10));   // 314.159

// НЕ доступні на екземплярі
const helper = new MathHelper();
// console.log(helper.add(1, 2)); // ❌ undefined

// Практичний приклад - factory methods
class User2 {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    
    // Static factory method
    static createAdmin(name, email) {
        const user = new User2(name, email);
        user.role = 'admin';
        user.permissions = ['read', 'write', 'delete'];
        return user;
    }
    
    static createGuest() {
        return new User2('Guest', 'guest@example.com');
    }
    
    // Static метод валідації
    static isValidEmail(email) {
        return email.includes('@');
    }
}

const admin = User2.createAdmin('Олег', 'oleg@example.com');
console.log(admin.role); // "admin"

const guest = User2.createGuest();
console.log(guest.name); // "Guest"

console.log(User2.isValidEmail('test@test.com')); // true

// Лічильник екземплярів
class Counter {
    static count = 0; // Static властивість
    
    constructor(name) {
        this.name = name;
        Counter.count++; // Збільшуємо лічильник
    }
    
    static getCount() {
        return Counter.count;
    }
    
    static reset() {
        Counter.count = 0;
    }
}

new Counter('First');
new Counter('Second');
new Counter('Third');
console.log(Counter.getCount()); // 3

// ═══════════════════════════════════════════════
// 7. НАСЛІДУВАННЯ (EXTENDS)
// ═══════════════════════════════════════════════

/*
EXTENDS - створює дочірній клас від батьківського
Дочірній клас наслідує всі методи та властивості
*/

// Батьківський клас
class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    eat() {
        return `${this.name} їсть`;
    }
    
    sleep() {
        return `${this.name} спить`;
    }
    
    makeSound() {
        return 'Якийсь звук';
    }
}

// Дочірній клас
class Dog extends Animal {
    constructor(name, age, breed) {
        super(name, age); // Виклик батьківського constructor
        this.breed = breed;
    }
    
    // Перевизначення методу (override)
    makeSound() {
        return 'Гав-гав!';
    }
    
    // Новий метод
    fetch() {
        return `${this.name} приносить м'яч`;
    }
}

const dog = new Dog('Рекс', 3, 'Лабрадор');
console.log(dog.eat());       // "Рекс їсть" (успадковано)
console.log(dog.makeSound()); // "Гав-гав!" (перевизначено)
console.log(dog.fetch());     // "Рекс приносить м'яч" (новий метод)
console.log(dog.breed);       // "Лабрадор"

// Перевірка instanceof
console.log(dog instanceof Dog);     // true
console.log(dog instanceof Animal);  // true
console.log(dog instanceof Object);  // true

// Ще один дочірній клас
class Cat extends Animal {
    makeSound() {
        return 'Мяу!';
    }
    
    scratch() {
        return `${this.name} дряпає меблі`;
    }
}

const cat = new Cat('Мурка', 2);
console.log(cat.makeSound()); // "Мяу!"

// ═══════════════════════════════════════════════
// 8. SUPER - ВИКЛИК БАТЬКІВСЬКОГО КЛАСУ
// ═══════════════════════════════════════════════

class Vehicle {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    
    getInfo() {
        return `${this.brand} ${this.model} (${this.year})`;
    }
    
    start() {
        return 'Двигун запущено';
    }
}

class Car extends Vehicle {
    constructor(brand, model, year, doors) {
        // super() ПОВИНЕН бути викликаний ПЕРШИМ
        super(brand, model, year); // Виклик батьківського constructor
        this.doors = doors;
    }
    
    // Виклик батьківського методу + додаткова логіка
    getInfo() {
        const baseInfo = super.getInfo(); // Виклик батьківського методу
        return `${baseInfo}, ${this.doors} дверей`;
    }
    
    start() {
        const result = super.start();
        return `${result}. Автомобіль готовий до їзди.`;
    }
}

const car = new Car('Toyota', 'Camry', 2025, 4);
console.log(car.getInfo()); // "Toyota Camry (2025), 4 дверей"
console.log(car.start());   // "Двигун запущено. Автомобіль готовий до їзди."

// ⚠️ ВАЖЛИВО: super() у constructor
class Child extends Vehicle {
    constructor(brand, model) {
        // this.brand = brand; // ❌ Error! super() повинен бути ПЕРШИМ
        super(brand, model, 2025); // ✅ Спочатку super()
        this.custom = 'value'; // ✅ Потім можна використовувати this
    }
}

// super у static методах
class Parent {
    static greet() {
        return 'Привіт від батьківського класу';
    }
}

class ChildClass extends Parent {
    static greet() {
        return super.greet() + ' і дочірнього класу';
    }
}

console.log(ChildClass.greet()); // "Привіт від батьківського класу і дочірнього класу"

// ═══════════════════════════════════════════════
// 9. ПРИВАТНІ ПОЛЯ (#)
// ═══════════════════════════════════════════════

/*
PRIVATE FIELDS - приватні властивості (ES2022)
Позначаються # перед ім'ям
Доступні ТІЛЬКИ всередині класу
*/

class BankAccount {
    // Приватні поля (декларуються на рівні класу)
    #balance = 0;
    #pin;
    
    constructor(accountNumber, pin) {
        this.accountNumber = accountNumber; // Публічне
        this.#pin = pin;                    // Приватне
    }
    
    // Публічний метод для доступу до приватного поля
    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            return this.#balance;
        }
        throw new Error('Сума повинна бути додатною');
    }
    
    withdraw(amount, pin) {
        if (!this.#validatePin(pin)) {
            throw new Error('Невірний PIN');
        }
        
        if (amount > this.#balance) {
            throw new Error('Недостатньо коштів');
        }
        
        this.#balance -= amount;
        return this.#balance;
    }
    
    getBalance(pin) {
        if (!this.#validatePin(pin)) {
            throw new Error('Невірний PIN');
        }
        return this.#balance;
    }
    
    // Приватний метод
    #validatePin(pin) {
        return pin === this.#pin;
    }
}

const account = new BankAccount('1234567890', '1234');

account.deposit(1000);
console.log(account.getBalance('1234')); // 1000

// ❌ Немає доступу до приватних полів ззовні
// console.log(account.#balance); // SyntaxError
// account.#validatePin('1234');  // SyntaxError

// Приватні методи
class SecretClass {
    #secret = 'Секрет';
    
    // Приватний метод
    #privateMethod() {
        return this.#secret;
    }
    
    // Публічний метод викликає приватний
    revealSecret() {
        return this.#privateMethod();
    }
}

const secret = new SecretClass();
console.log(secret.revealSecret()); // "Секрет"
// secret.#privateMethod(); // ❌ Error

// ═══════════════════════════════════════════════
// 10. ПУБЛІЧНІ ПОЛЯ (PUBLIC FIELDS)
// ═══════════════════════════════════════════════

/*
Публічні поля можна декларувати на рівні класу (ES2022)
*/

class UserProfile {
    // Публічні поля з початковими значеннями
    username = '';
    email = '';
    followers = 0;
    isVerified = false;
    
    // Масив
    posts = [];
    
    // Об'єкт
    settings = {
        theme: 'light',
        notifications: true
    };
    
    constructor(username, email) {
        this.username = username;
        this.email = email;
    }
    
    addPost(post) {
        this.posts.push(post);
    }
}

const profile = new UserProfile('oleg_dev', 'oleg@example.com');
console.log(profile.followers); // 0
profile.addPost('Мій перший пост');

// Переваги декларації на рівні класу:
// ✅ Видно всі поля одразу
// ✅ Не потрібно ініціалізувати в constructor
// ✅ Значення за замовчуванням

// ═══════════════════════════════════════════════
// 11. СТАТИЧНІ ПРИВАТНІ ПОЛЯ
// ═══════════════════════════════════════════════

class Configuration {
    // Статичне приватне поле
    static #apiKey = 'secret-api-key-12345';
    static #maxRetries = 3;
    
    // Публічний статичний метод для доступу
    static getApiKey() {
        return this.#apiKey;
    }
    
    static getMaxRetries() {
        return this.#maxRetries;
    }
    
    // Приватний статичний метод
    static #validateKey(key) {
        return key.startsWith('secret-');
    }
}

console.log(Configuration.getApiKey()); // "secret-api-key-12345"
// Configuration.#apiKey; // ❌ Error

// ═══════════════════════════════════════════════
// 12. ПРАКТИЧНІ ПРИКЛАДИ
// ═══════════════════════════════════════════════

// --- Todo List ---
class TodoList {
    #todos = [];
    #nextId = 1;
    
    add(text) {
        const todo = {
            id: this.#nextId++,
            text,
            completed: false,
            createdAt: new Date()
        };
        this.#todos.push(todo);
        return todo;
    }
    
    remove(id) {
        const index = this.#todos.findIndex(t => t.id === id);
        if (index !== -1) {
            this.#todos.splice(index, 1);
            return true;
        }
        return false;
    }
    
    toggle(id) {
        const todo = this.#todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            return true;
        }
        return false;
    }
    
    getAll() {
        return [...this.#todos]; // Повертаємо копію
    }
    
    getActive() {
        return this.#todos.filter(t => !t.completed);
    }
    
    getCompleted() {
        return this.#todos.filter(t => t.completed);
    }
    
    clear() {
        this.#todos = [];
        this.#nextId = 1;
    }
}

const todos = new TodoList();
todos.add('Вивчити JavaScript');
todos.add('Написати код');
todos.toggle(1);
console.log(todos.getActive()); // [{ id: 2, text: 'Написати код', ... }]

// --- Валідація форми ---
class FormValidator {
    #rules = new Map();
    #errors = new Map();
    
    addRule(fieldName, validator, message) {
        if (!this.#rules.has(fieldName)) {
            this.#rules.set(fieldName, []);
        }
        this.#rules.get(fieldName).push({ validator, message });
        return this;
    }
    
    validate(data) {
        this.#errors.clear();
        
        for (const [fieldName, rules] of this.#rules) {
            const value = data[fieldName];
            
            for (const { validator, message } of rules) {
                if (!validator(value)) {
                    if (!this.#errors.has(fieldName)) {
                        this.#errors.set(fieldName, []);
                    }
                    this.#errors.get(fieldName).push(message);
                }
            }
        }
        
        return this.#errors.size === 0;
    }
    
    getErrors(fieldName) {
        return this.#errors.get(fieldName) || [];
    }
    
    getAllErrors() {
        return Object.fromEntries(this.#errors);
    }
}

// Використання
const validator = new FormValidator();

validator
    .addRule('email', v => v.includes('@'), 'Email повинен містити @')
    .addRule('email', v => v.length > 5, 'Email занадто короткий')
    .addRule('password', v => v.length >= 8, 'Пароль мінімум 8 символів')
    .addRule('password', v => /[A-Z]/.test(v), 'Потрібна велика літера');

const formData = {
    email: 'test',
    password: 'weak'
};

const isValid = validator.validate(formData);
console.log(isValid); // false
console.log(validator.getAllErrors());
// { email: ['Email повинен містити @'], password: ['Пароль мінімум 8 символів', 'Потрібна велика літера'] }

// --- HTTP Service ---
class HttpService {
    #baseURL;
    #headers;
    
    constructor(baseURL) {
        this.#baseURL = baseURL;
        this.#headers = {
            'Content-Type': 'application/json'
        };
    }
    
    setHeader(key, value) {
        this.#headers[key] = value;
    }
    
    async #request(method, endpoint, data = null) {
        const options = {
            method,
            headers: this.#headers
        };
        
        if (data) {
            options.body = JSON.stringify(data);
        }
        
        const response = await fetch(`${this.#baseURL}${endpoint}`, options);
        
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        
        return response.json();
    }
    
    get(endpoint) {
        return this.#request('GET', endpoint);
    }
    
    post(endpoint, data) {
        return this.#request('POST', endpoint, data);
    }
    
    put(endpoint, data) {
        return this.#request('PUT', endpoint, data);
    }
    
    delete(endpoint) {
        return this.#request('DELETE', endpoint);
    }
}

// Використання
const api = new HttpService('https://api.example.com');
api.setHeader('Authorization', 'Bearer token123');

// api.get('/users').then(users => console.log(users));

// --- Event Emitter ---
class EventEmitter {
    #events = new Map();
    
    on(event, callback) {
        if (!this.#events.has(event)) {
            this.#events.set(event, []);
        }
        this.#events.get(event).push(callback);
        return this;
    }
    
    off(event, callback) {
        if (!this.#events.has(event)) return;
        
        const callbacks = this.#events.get(event);
        const index = callbacks.indexOf(callback);
        
        if (index !== -1) {
            callbacks.splice(index, 1);
        }
        
        return this;
    }
    
    emit(event, ...args) {
        if (!this.#events.has(event)) return;
        
        const callbacks = this.#events.get(event);
        callbacks.forEach(callback => callback(...args));
        
        return this;
    }
    
    once(event, callback) {
        const onceCallback = (...args) => {
            callback(...args);
            this.off(event, onceCallback);
        };
        
        return this.on(event, onceCallback);
    }
}

// Використання
const emitter = new EventEmitter();

function onUserLogin(username) {
    console.log(`${username} увійшов`);
}

emitter.on('login', onUserLogin);
emitter.on('login', (username) => {
    console.log(`Вітаємо, ${username}!`);
});

emitter.emit('login', 'Олег');
// Виведе:
// "Олег увійшов"
// "Вітаємо, Олег!"

// ═══════════════════════════════════════════════
// 13. MIXINS (ДОМІШКИ)
// ═══════════════════════════════════════════════

/*
MIXINS - спосіб додати функціональність до класу
JavaScript НЕ підтримує множинне наслідування,
але можна використовувати mixins
*/

// Mixin як об'єкт
const TimestampMixin = {
    setCreatedAt() {
        this.createdAt = new Date();
    },
    
    setUpdatedAt() {
        this.updatedAt = new Date();
    },
    
    getAge() {
        return Date.now() - this.createdAt;
    }
};

// Додати mixin до класу
class Article {
    constructor(title, content) {
        this.title = title;
        this.content = content;
    }
}

// Копіюємо методи з mixin
Object.assign(Article.prototype, TimestampMixin);

const article = new Article('Заголовок', 'Контент');
article.setCreatedAt();
console.log(article.createdAt); // Date

// Mixin як функція
function withValidation(BaseClass) {
    return class extends BaseClass {
        validate() {
            console.log('Валідація...');
            return true;
        }
    };
}

class BaseForm {
    submit() {
        console.log('Відправка форми...');
    }
}

const ValidatedForm = withValidation(BaseForm);
const form = new ValidatedForm();
form.validate(); // "Валідація..."
form.submit();   // "Відправка форми..."

// Кілька mixins
function withLogging(BaseClass) {
    return class extends BaseClass {
        log(message) {
            console.log(`[LOG] ${message}`);
        }
    };
}

class Base {}
const Enhanced = withLogging(withValidation(Base));
const instance = new Enhanced();
instance.log('test');     // "[LOG] test"
instance.validate();      // "Валідація..."

// ═══════════════════════════════════════════════
// 14. АБСТРАКТНІ КЛАСИ (ПАТЕРН)
// ═══════════════════════════════════════════════

/*
JavaScript НЕ має вбудованих абстрактних класів,
але можна створити патерн
*/

class AbstractShape {
    constructor() {
        if (new.target === AbstractShape) {
            throw new Error('AbstractShape не можна інстанціювати напряму');
        }
    }
    
    // "Абстрактний" метод - повинен бути перевизначений
    getArea() {
        throw new Error('Метод getArea() повинен бути реалізований');
    }
    
    getPerimeter() {
        throw new Error('Метод getPerimeter() повинен бути реалізований');
    }
}

class Rectangle extends AbstractShape {
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    
    getArea() {
        return this.width * this.height;
    }
    
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}

// const shape = new AbstractShape(); // ❌ Error
const rect = new Rectangle(10, 5);
console.log(rect.getArea()); // 50

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│                      КЛАСИ В JAVASCRIPT                        │
└────────────────────────────────────────────────────────────────┘

БАЗОВИЙ СИНТАКСИС:
class ClassName {
    constructor(params) { ... }
    method() { ... }
}

const instance = new ClassName();

ОСОБЛИВОСТІ:
✅ Тільки з new (не можна викликати як функцію)
✅ Strict mode автоматично
✅ Методи non-enumerable
✅ Temporal Dead Zone (немає hoisting)
✅ Синтаксичний цукор над прототипами

CONSTRUCTOR:
- Викликається при new
- Ініціалізує властивості
- Може бути відсутнім (порожній за замовчуванням)
- super() повинен бути першим у дочірньому класі

МЕТОДИ:
- Звичайні методи (instance methods)
- Static методи (class methods)
- Getters / Setters (get/set)
- Приватні методи (#method)

ВЛАСТИВОСТІ:
- Публічні поля (field = value)
- Приватні поля (#field)
- Static поля (static field)
- Static приватні (#static)

НАСЛІДУВАННЯ:
- extends - створює дочірній клас
- super() - виклик батьківського constructor
- super.method() - виклик батьківського методу
- instanceof - перевірка типу

ПРИВАТНІСТЬ:
# - позначення приватних полів/методів
- Доступні ТІЛЬКИ в класі
- SyntaxError при спробі доступу ззовні
- ES2022 feature

STATIC:
- Належать класу, не екземпляру
- Class.method() замість instance.method()
- Корисно для utility функцій, factory methods
- this вказує на клас, не екземпляр

GETTERS/SETTERS:
get propertyName() { ... } - читання
set propertyName(value) { ... } - запис
- Викликаються як властивості (без дужок)
- Валідація, обчислені значення
- Read-only (тільки getter)

BEST PRACTICES:
✅ Один клас - одна відповідальність
✅ Приватні поля для інкапсуляції
✅ Getters для обчислених властивостей
✅ Static для utility методів
✅ super() першим у constructor
✅ Валідація в constructor/setters
✅ Method chaining (return this)

АНТИПАТЕРНИ:
❌ Занадто великі класи (God Object)
❌ Публічні поля замість приватних
❌ Мутація в getters
❌ Side effects в constructor
❌ Deep inheritance chains
❌ this без прив'язки в callbacks

ПОРІВНЯННЯ З ФУНКЦІЯМИ:
Function Constructor:
- Старий синтаксис
- Можна без new
- Hoisting
- Методи через prototype

Class:
- Сучасний синтаксис
- Тільки з new
- Temporal Dead Zone
- Методи в тілі класу

USE CASES:
✅ ООП патерни
✅ React компоненти (class components)
✅ Моделі даних
✅ Services (HTTP, Storage)
✅ Event handlers
✅ Validators
✅ State managers

АЛЬТЕРНАТИВИ:
- Factory functions
- Object.create()
- Functional programming
- Composition over inheritance

СУЧАСНІ ФІЧІ:
✅ Private fields (#) - ES2022
✅ Public fields - ES2022
✅ Static fields - ES2022
✅ Static private - ES2022
✅ Private methods - ES2022

ІНСТРУМЕНТИ:
- TypeScript для типів
- Babel для транспіляції
- ESLint для перевірки
*/

console.log('--- CLASSES COMPLETE ---');
