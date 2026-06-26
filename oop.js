// ============================================
// ООП (ОБ'ЄКТНО-ОРІЄНТОВАНЕ ПРОГРАМУВАННЯ)
// ============================================

/*
ООП (Object-Oriented Programming) - парадигма програмування,
заснована на концепції об'єктів, які містять дані (властивості)
та код (методи).

ОСНОВНА ІДЕЯ:
Замість написання окремих функцій та змінних, ми групуємо
пов'язані дані та функції в об'єкти.

4 ПРИНЦИПИ ООП:
1. Інкапсуляція (Encapsulation)
2. Наслідування (Inheritance)
3. Поліморфізм (Polymorphism)
4. Абстракція (Abstraction)
*/

// ═══════════════════════════════════════════════
// 1. КЛАСИ - ОСНОВИ
// ═══════════════════════════════════════════════

console.log('--- КЛАСИ В JAVASCRIPT ---');

/*
КЛАС - це шаблон (blueprint) для створення об'єктів.
Об'єкт - це екземпляр (instance) класу.

До ES6 (2015) в JavaScript використовували функції-конструктори.
Після ES6 з'явився синтаксис class (синтаксичний цукор над прототипами).
*/

// СТВОРЕННЯ КЛАСУ
class Person {
    // Конструктор - викликається при створенні нового об'єкта
    constructor(name, age) {
        this.name = name; // Властивість
        this.age = age;   // Властивість
    }
    
    // Метод - функція всередині класу
    introduce() {
        console.log(`Привіт! Мене звати ${this.name}, мені ${this.age} років.`);
    }
    
    // Ще один метод
    haveBirthday() {
        this.age++;
        console.log(`${this.name} тепер ${this.age} років!`);
    }
}

// Створення екземплярів (об'єктів) класу
const person1 = new Person('Олег', 25);
const person2 = new Person('Марія', 30);

person1.introduce(); // "Привіт! Мене звати Олег, мені 25 років."
person2.introduce(); // "Привіт! Мене звати Марія, мені 30 років."

person1.haveBirthday(); // "Олег тепер 26 років!"

console.log(person1.name); // "Олег"
console.log(person2.age);  // 30

// Перевірка типу
console.log(person1 instanceof Person); // true
console.log(typeof person1);            // "object"

// ═══════════════════════════════════════════════
// 2. ІНКАПСУЛЯЦІЯ (ENCAPSULATION)
// ═══════════════════════════════════════════════

console.log('--- ІНКАПСУЛЯЦІЯ ---');

/*
ІНКАПСУЛЯЦІЯ - приховування внутрішньої реалізації та захист даних.

В JavaScript є кілька способів досягти інкапсуляції:
1. Приватні поля (#) - ES2022
2. Замикання (closures)
3. WeakMap
4. Символи
*/

// 1. ПРИВАТНІ ПОЛЯ (#field) - сучасний підхід
class BankAccount {
    // Приватне поле (не доступне ззовні)
    #balance = 0;
    #pin;
    
    constructor(owner, initialBalance, pin) {
        this.owner = owner;           // Публічне поле
        this.#balance = initialBalance; // Приватне поле
        this.#pin = pin;                // Приватне поле
    }
    
    // Публічний метод для доступу до приватного поля
    getBalance() {
        return this.#balance;
    }
    
    // Публічний метод для зміни приватного поля
    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log(`Поповнено на ${amount}. Баланс: ${this.#balance}`);
        } else {
            console.log('Сума повинна бути більше 0');
        }
    }
    
    withdraw(amount, pin) {
        if (!this.#verifyPin(pin)) {
            console.log('Невірний PIN!');
            return false;
        }
        
        if (amount > this.#balance) {
            console.log('Недостатньо коштів!');
            return false;
        }
        
        this.#balance -= amount;
        console.log(`Знято ${amount}. Баланс: ${this.#balance}`);
        return true;
    }
    
    // Приватний метод
    #verifyPin(pin) {
        return pin === this.#pin;
    }
}

const account = new BankAccount('Олег', 1000, '1234');

console.log(account.owner);      // "Олег" (публічне)
console.log(account.getBalance()); // 1000 (через метод)
// console.log(account.#balance); // ❌ SyntaxError - приватне поле!

account.deposit(500);      // "Поповнено на 500. Баланс: 1500"
account.withdraw(300, '1234'); // "Знято 300. Баланс: 1200"
account.withdraw(100, '9999'); // "Невірний PIN!"

/*
ПЕРЕВАГИ ІНКАПСУЛЯЦІЇ:
✅ Захист даних від несанкціонованого доступу
✅ Контроль над змінами даних
✅ Приховування складної логіки
✅ Можливість змінити внутрішню реалізацію без впливу на зовнішній код
*/

// 2. ГЕТТЕРИ ТА СЕТТЕРИ (get/set)
class Temperature {
    #celsius = 0;
    
    // Геттер - отримання значення
    get celsius() {
        return this.#celsius;
    }
    
    // Сеттер - встановлення значення з валідацією
    set celsius(value) {
        if (value < -273.15) {
            console.log('Температура не може бути нижче абсолютного нуля!');
            return;
        }
        this.#celsius = value;
    }
    
    // Геттер для Фаренгейта
    get fahrenheit() {
        return this.#celsius * 9/5 + 32;
    }
    
    // Сеттер для Фаренгейта
    set fahrenheit(value) {
        this.celsius = (value - 32) * 5/9; // Використовує сеттер celsius
    }
}

const temp = new Temperature();

temp.celsius = 25;              // Використовує сеттер
console.log(temp.celsius);      // 25 (використовує геттер)
console.log(temp.fahrenheit);   // 77 (геттер обчислює)

temp.fahrenheit = 32;           // Сеттер
console.log(temp.celsius);      // 0

temp.celsius = -300;            // "Температура не може бути нижче абсолютного нуля!"

// ═══════════════════════════════════════════════
// 3. НАСЛІДУВАННЯ (INHERITANCE)
// ═══════════════════════════════════════════════

console.log('--- НАСЛІДУВАННЯ ---');

/*
НАСЛІДУВАННЯ - механізм створення нового класу на основі існуючого.

Батьківський клас (Parent/Base/Superclass) - клас, від якого наслідують
Дочірній клас (Child/Derived/Subclass) - клас, який наслідує

Ключове слово: extends
*/

// БАТЬКІВСЬКИЙ КЛАС
class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    eat() {
        console.log(`${this.name} їсть`);
    }
    
    sleep() {
        console.log(`${this.name} спить`);
    }
    
    makeSound() {
        console.log(`${this.name} видає звук`);
    }
}

// ДОЧІРНІЙ КЛАС - наслідує від Animal
class Dog extends Animal {
    constructor(name, age, breed) {
        // super() - виклик конструктора батьківського класу
        super(name, age); // ОБОВ'ЯЗКОВО викликати перед this
        this.breed = breed;
    }
    
    // Перевизначення (override) методу батьківського класу
    makeSound() {
        console.log(`${this.name} каже: Гав-гав!`);
    }
    
    // Новий метод, якого немає в Animal
    fetch() {
        console.log(`${this.name} приносить палицю`);
    }
    
    // Виклик методу батьківського класу
    describe() {
        super.makeSound(); // Виклик методу з Animal
        this.makeSound();  // Виклик власного методу
    }
}

class Cat extends Animal {
    constructor(name, age, color) {
        super(name, age);
        this.color = color;
    }
    
    makeSound() {
        console.log(`${this.name} каже: Мяу!`);
    }
    
    scratch() {
        console.log(`${this.name} дряпається`);
    }
}

// Створення об'єктів
const dog = new Dog('Рекс', 3, 'Лабрадор');
const cat = new Cat('Мурчик', 2, 'рудий');

// Методи успадковані від Animal
dog.eat();   // "Рекс їсть"
dog.sleep(); // "Рекс спить"

// Перевизначений метод
dog.makeSound(); // "Рекс каже: Гав-гав!"
cat.makeSound(); // "Мурчик каже: Мяу!"

// Власні методи
dog.fetch();    // "Рекс приносить палицю"
cat.scratch();  // "Мурчик дряпається"

// Перевірка instanceof
console.log(dog instanceof Dog);    // true
console.log(dog instanceof Animal); // true (Dog наслідує від Animal)
console.log(cat instanceof Dog);    // false

dog.describe();
// "Рекс видає звук" (super.makeSound())
// "Рекс каже: Гав-гав!" (this.makeSound())

/*
ПЕРЕВАГИ НАСЛІДУВАННЯ:
✅ Переповторюване використання коду
✅ Ієрархія класів
✅ Поліморфізм
✅ Логічна організація коду
*/

// БАГАТОРІВНЕВЕ НАСЛІДУВАННЯ
class Puppy extends Dog {
    constructor(name, breed) {
        super(name, 1, breed); // Вік завжди 1 для цуценят
    }
    
    makeSound() {
        console.log(`${this.name} каже: Тяв-тяв! (цуценя)`);
    }
}

const puppy = new Puppy('Бобік', 'Бігль');
puppy.makeSound(); // "Бобік каже: Тяв-тяв! (цуценя)"
puppy.eat();       // Успадковано від Animal
puppy.fetch();     // Успадковано від Dog

console.log(puppy instanceof Puppy);  // true
console.log(puppy instanceof Dog);    // true
console.log(puppy instanceof Animal); // true

// ═══════════════════════════════════════════════
// 4. ПОЛІМОРФІЗМ (POLYMORPHISM)
// ═══════════════════════════════════════════════

console.log('--- ПОЛІМОРФІЗМ ---');

/*
ПОЛІМОРФІЗМ - здатність об'єктів різних класів відповідати
на той самий виклик методу по-різному.

"Багато форм" - один інтерфейс, різні реалізації.
*/

// Приклад: різні тварини по-різному видають звуки
const animals = [
    new Dog('Рекс', 3, 'Лабрадор'),
    new Cat('Мурчик', 2, 'рудий'),
    new Puppy('Бобік', 'Бігль')
];
 animals.toString
// Один і той самий метод, але різна поведінка
animals.forEach(animal => {
    animal.makeSound();
});
// "Рекс каже: Гав-гав!"
// "Мурчик каже: Мяу!"
// "Бобік каже: Тяв-тяв! (цуценя)"

// ПРАКТИЧНИЙ ПРИКЛАД: Геометричні фігури
class Shape {
    constructor(color) {
        this.color = color;
    }
    
    // Метод, який буде перевизначено в дочірніх класах
    calculateArea() {
        throw new Error('Метод calculateArea() повинен бути реалізований');
    }
    
    describe() {
        console.log(`Це ${this.color} фігура з площею ${this.calculateArea()}`);
    }
}

class Circle extends Shape {
    constructor(color, radius) {
        super(color);
        this.radius = radius;
    }
    
    calculateArea() {
        return Math.PI * this.radius ** 2;
    }
}

class Rectangle extends Shape {
    constructor(color, width, height) {
        super(color);
        this.width = width;
        this.height = height;
    }
    
    calculateArea() {
        return this.width * this.height;
    }
}

class Triangle extends Shape {
    constructor(color, base, height) {
        super(color);
        this.base = base;
        this.height = height;
    }
    
    calculateArea() {
        return (this.base * this.height) / 2;
    }
}

// Поліморфізм в дії
const shapes = [
    new Circle('червоне', 5),
    new Rectangle('синій', 4, 6),
    new Triangle('зелений', 3, 4)
];

shapes.forEach(shape => {
    shape.describe();
});
// "Це червоне фігура з площею 78.53981633974483"
// "Це синій фігура з площею 24"
// "Це зелений фігура з площею 6"

// Функція, яка працює з будь-якою фігурою
function printShapeInfo(shape) {
    if (shape instanceof Shape) {
        console.log(`Колір: ${shape.color}`);
        console.log(`Площа: ${shape.calculateArea()}`);
    }
}

printShapeInfo(new Circle('жовте', 3));
// "Колір: жовте"
// "Площа: 28.274333882308138"

/*
ПЕРЕВАГИ ПОЛІМОРФІЗМУ:
✅ Гнучкість коду
✅ Розширюваність
✅ Єдиний інтерфейс для різних типів
✅ Менше умовних конструкцій
*/

// ═══════════════════════════════════════════════
// 5. АБСТРАКЦІЯ (ABSTRACTION)
// ═══════════════════════════════════════════════

console.log('--- АБСТРАКЦІЯ ---');

/*
АБСТРАКЦІЯ - приховування складних деталей реалізації,
показуючи тільки необхідну функціональність.

В JavaScript немає абстрактних класів (як в Java/C#),
але можна імітувати через throw Error або перевірки.
*/

// АБСТРАКТНИЙ КЛАС (імітація)
class Vehicle {
    constructor(brand, model) {
        // Перевірка, що клас не використовується напряму
        if (new.target === Vehicle) {
            throw new Error('Vehicle - абстрактний клас, не можна створювати екземпляри');
        }
        
        this.brand = brand;
        this.model = model;
    }
    
    // Абстрактний метод (має бути реалізований в дочірніх класах)
    start() {
        throw new Error('Метод start() повинен бути реалізований');
    }
    
    stop() {
        throw new Error('Метод stop() повинен бути реалізований');
    }
    
    // Конкретний метод (реалізований)
    getInfo() {
        return `${this.brand} ${this.model}`;
    }
}

// КОНКРЕТНІ КЛАСИ
class Car extends Vehicle {
    constructor(brand, model, doors) {
        super(brand, model);
        this.doors = doors;
    }
    
    start() {
        console.log(`${this.getInfo()}: Заводимо двигун автомобіля`);
    }
    
    stop() {
        console.log(`${this.getInfo()}: Глушимо двигун автомобіля`);
    }
}

class Motorcycle extends Vehicle {
    constructor(brand, model, engineSize) {
        super(brand, model);
        this.engineSize = engineSize;
    }
    
    start() {
        console.log(`${this.getInfo()}: Заводимо мотоцикл`);
    }
    
    stop() {
        console.log(`${this.getInfo()}: Глушимо мотоцикл`);
    }
}

// Створення об'єктів
const car = new Car('Toyota', 'Camry', 4);
const bike = new Motorcycle('Harley-Davidson', 'Sportster', 883);

car.start();  // "Toyota Camry: Заводимо двигун автомобіля"
bike.start(); // "Harley-Davidson Sportster: Заводимо мотоцикл"

// ❌ Не можна створити екземпляр абстрактного класу
try {
    const vehicle = new Vehicle('Generic', 'Model');
} catch (error) {
    console.log('Помилка:', error.message);
    // "Помилка: Vehicle - абстрактний клас, не можна створювати екземпляри"
}

// ПРАКТИЧНИЙ ПРИКЛАД: Система сплати
class PaymentMethod {
    constructor(accountHolder) {
        if (new.target === PaymentMethod) {
            throw new Error('PaymentMethod - абстрактний клас');
        }
        this.accountHolder = accountHolder;
    }
    
    // Абстрактний метод
    processPayment(amount) {
        throw new Error('Метод processPayment() повинен бути реалізований');
    }
    
    // Конкретний метод
    printReceipt(amount) {
        console.log(`Чек для ${this.accountHolder}: ${amount} грн`);
    }
}

class CreditCard extends PaymentMethod {
    constructor(accountHolder, cardNumber) {
        super(accountHolder);
        this.cardNumber = cardNumber;
    }
    
    processPayment(amount) {
        console.log(`Обробка платежу ${amount} грн через кредитну карту ${this.cardNumber}`);
        this.printReceipt(amount);
    }
}

class PayPal extends PaymentMethod {
    constructor(accountHolder, email) {
        super(accountHolder);
        this.email = email;
    }
    
    processPayment(amount) {
        console.log(`Обробка платежу ${amount} грн через PayPal (${this.email})`);
        this.printReceipt(amount);
    }
}

class Bitcoin extends PaymentMethod {
    constructor(accountHolder, walletAddress) {
        super(accountHolder);
        this.walletAddress = walletAddress;
    }
    
    processPayment(amount) {
        console.log(`Обробка платежу ${amount} грн через Bitcoin (${this.walletAddress})`);
        this.printReceipt(amount);
    }
}

// Використання
const payments = [
    new CreditCard('Олег', '**** **** **** 1234'),
    new PayPal('Марія', 'maria@example.com'),
    new Bitcoin('Петро', '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa')
];

payments.forEach(payment => {
    payment.processPayment(500);
});

/*
ПЕРЕВАГИ АБСТРАКЦІЇ:
✅ Спрощення складної системи
✅ Приховування деталей реалізації
✅ Єдиний інтерфейс
✅ Легше розширювати
*/

// ═══════════════════════════════════════════════
// 6. СТАТИЧНІ МЕТОДИ ТА ВЛАСТИВОСТІ
// ═══════════════════════════════════════════════

console.log('--- СТАТИЧНІ МЕТОДИ ---');

/*
СТАТИЧНІ МЕТОДИ - методи, які належать класу, а не екземпляру.
Викликаються через ім'я класу, а не через об'єкт.

static - ключове слово для створення статичних методів/властивостей
*/

class MathUtils {
    // Статична властивість
    static PI = 3.14159;
    
    // Статичний метод
    static add(a, b) {
        return a + b;
    }
    
    static multiply(a, b) {
        return a * b;
    }
    
    static square(n) {
        return n * n;
    }
}

// Виклик статичних методів через ім'я класу
console.log(MathUtils.add(5, 3));      // 8
console.log(MathUtils.multiply(4, 6)); // 24
console.log(MathUtils.square(5));      // 25
console.log(MathUtils.PI);             // 3.14159

// ❌ Не можна викликати через екземпляр
const math = new MathUtils();
// console.log(math.add(1, 2)); // ❌ TypeError: math.add is not a function

// ПРАКТИЧНИЙ ПРИКЛАД: Клас User з лічильником
class User {
    static #userCount = 0; // Приватна статична властивість
    
    constructor(username, email) {
        this.id = ++User.#userCount; // Автоінкремент ID
        this.username = username;
        this.email = email;
    }
    
    // Статичний метод для отримання кількості користувачів
    static getUserCount() {
        return User.#userCount;
    }
    
    // Статичний метод для створення користувача з валідацією
    static create(username, email) {
        if (!username || !email) {
            throw new Error('Username та email обов\'язкові');
        }
        
        if (!email.includes('@')) {
            throw new Error('Невірний email');
        }
        
        return new User(username, email);
    }
    
    // Статичний метод пошуку
    static findById(users, id) {
        return users.find(user => user.id === id);
    }
}

const user1 = new User('Олег', 'oleg@example.com');
const user2 = new User('Марія', 'maria@example.com');
const user3 = User.create('Петро', 'petro@example.com');

console.log('Кількість користувачів:', User.getUserCount()); // 3

console.log(user1.id); // 1
console.log(user2.id); // 2
console.log(user3.id); // 3

const allUsers = [user1, user2, user3];
const found = User.findById(allUsers, 2);
console.log('Знайдено:', found.username); // "Марія"

// СТАТИЧНІ БЛОКИ (ES2022)
class Config {
    static apiUrl;
    static timeout;
    
    // Статичний блок ініціалізації
    static {
        this.apiUrl = 'https://api.example.com';
        this.timeout = 5000;
        console.log('Config ініціалізовано');
    }
    
    static getConfig() {
        return {
            apiUrl: this.apiUrl,
            timeout: this.timeout
        };
    }
}

console.log(Config.getConfig());

/*
КОЛИ ВИКОРИСТОВУВАТИ СТАТИЧНІ МЕТОДИ:
✅ Utility функції (не залежать від стану об'єкта)
✅ Factory методи (створення об'єктів)
✅ Константи та конфігурація
✅ Лічильники та глобальний стан
*/

// ═══════════════════════════════════════════════
// 7. КОМПОЗИЦІЯ VS НАСЛІДУВАННЯ
// ═══════════════════════════════════════════════

console.log('--- КОМПОЗИЦІЯ VS НАСЛІДУВАННЯ ---');

/*
КОМПОЗИЦІЯ - об'єднання об'єктів для створення складної функціональності
"Has-a" relationship (має)

НАСЛІДУВАННЯ - створення класу на основі іншого класу
"Is-a" relationship (є)

Принцип: "Композиція краща за наслідування" (Composition over Inheritance)
*/

// ❌ ПРОБЛЕМА З НАСЛІДУВАННЯМ - жорстка ієрархія

// Погано: собака "є" тваринкою, яка "є" сутністю, яка "є" ...
// Важко змінити ієрархію

// ✅ РІШЕННЯ З КОМПОЗИЦІЄЮ - гнучкі компоненти

// Компоненти (можливості)
class Flyable {
    fly() {
        console.log(`${this.name} летить`);
    }
}

class Swimmable {
    swim() {
        console.log(`${this.name} плаває`);
    }
}

class Walkable {
    walk() {
        console.log(`${this.name} ходить`);
    }
}

// Функція для додавання можливостей
function mixin(target, ...mixins) {
    Object.assign(target.prototype, ...mixins.map(mixin => mixin.prototype));
}

// Створюємо класи з потрібними можливостями
class Duck {
    constructor(name) {
        this.name = name;
    }
}

class Penguin {
    constructor(name) {
        this.name = name;
    }
}

class Eagle {
    constructor(name) {
        this.name = name;
    }
}

// Додаємо можливості через композицію
mixin(Duck, Flyable, Swimmable, Walkable);    // Качка: літає, плаває, ходить
mixin(Penguin, Swimmable, Walkable);          // Пінгвін: плаває, ходить
mixin(Eagle, Flyable, Walkable);              // Орел: літає, ходить

const duck = new Duck('Дональд');
duck.fly();  // "Дональд летить"
duck.swim(); // "Дональд плаває"
duck.walk(); // "Дональд ходить"

const penguin = new Penguin('Пінгі');
penguin.swim(); // "Пінгі плаває"
penguin.walk(); // "Пінгі ходить"
// penguin.fly(); // ❌ undefined - пінгвіни не літають

// СУЧАСНИЙ ПІДХІД - КОМПОЗИЦІЯ ОБ'ЄКТІВ
class Engine {
    start() {
        console.log('Двигун запущено');
    }
    
    stop() {
        console.log('Двигун зупинено');
    }
}

class GPS {
    navigate(destination) {
        console.log(`Навігація до ${destination}`);
    }
}

class Radio {
    playMusic() {
        console.log('Грає музика');
    }
}

// Автомобіль складається з компонентів (has-a)
class ModernCar {
    constructor(brand) {
        this.brand = brand;
        this.engine = new Engine();    // Car has-a Engine
        this.gps = new GPS();          // Car has-a GPS
        this.radio = new Radio();      // Car has-a Radio
    }
    
    start() {
        this.engine.start();
    }
    
    navigateTo(destination) {
        this.gps.navigate(destination);
    }
    
    listenToMusic() {
        this.radio.playMusic();
    }
}

const tesla = new ModernCar('Tesla');
tesla.start();               // "Двигун запущено"
tesla.navigateTo('Київ');    // "Навігація до Київ"
tesla.listenToMusic();       // "Грає музика"

/*
ПЕРЕВАГИ КОМПОЗИЦІЇ:
✅ Гнучкість
✅ Переповторюване використання
✅ Легше тестувати
✅ Менше зв'язаності

КОЛИ ВИКОРИСТОВУВАТИ НАСЛІДУВАННЯ:
- Чітка "is-a" відношення
- Базова функціональність, яка не зміниться

КОЛИ ВИКОРИСТОВУВАТИ КОМПОЗИЦІЮ:
- "Has-a" відношення
- Потрібна гнучкість
- Можливо багато комбінацій
*/

// ═══════════════════════════════════════════════
// 8. ПРОТОТИПИ (під капотом)
// ═══════════════════════════════════════════════

console.log('--- ПРОТОТИПИ ---');

/*
В JavaScript всі об'єкти мають прототип (prototype).
Класи (class) - це синтаксичний цукор над прототипами.

Кожен об'єкт має внутрішнє посилання [[Prototype]] на інший об'єкт.
Доступ: obj.__proto__ або Object.getPrototypeOf(obj)
*/

// ФУНКЦІЯ-КОНСТРУКТОР (старий спосіб до ES6)
function PersonOldWay(name, age) {
    this.name = name;
    this.age = age;
}

PersonOldWay.prototype.greet = function() {
    console.log(`Привіт, я ${this.name}`);
};

const personOld = new PersonOldWay('Олег', 25);
personOld.greet(); // "Привіт, я Олег"

// ТЕ Ж САМЕ З КЛАСОМ (сучасний спосіб)
class PersonNewWay {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    greet() {
        console.log(`Привіт, я ${this.name}`);
    }
}

const personNew = new PersonNewWay('Марія', 30);
personNew.greet(); // "Привіт, я Марія"

// Під капотом обидва створюють той самий прототип
console.log(typeof PersonOldWay); // "function"
console.log(typeof PersonNewWay); // "function"

// ЛАНЦЮЖОК ПРОТОТИПІВ
console.log(personNew.__proto__ === PersonNewWay.prototype);        // true
console.log(PersonNewWay.prototype.__proto__ === Object.prototype); // true
console.log(Object.prototype.__proto__);                            // null

// Методи прототипу
console.log(Object.getPrototypeOf(personNew)); // PersonNewWay.prototype
console.log(personNew instanceof PersonNewWay); // true

// ═══════════════════════════════════════════════
// 9. ПРАКТИЧНИЙ ПРИКЛАД: СИСТЕМА УПРАВЛІННЯ ЗАВДАННЯМИ
// ═══════════════════════════════════════════════

console.log('--- TODO APP ---');

// Базовий клас для завдань
class Task {
    static #taskIdCounter = 0;
    
    #id;
    #title;
    #completed = false;
    #createdAt;
    
    constructor(title, description = '') {
        this.#id = ++Task.#taskIdCounter;
        this.#title = title;
        this.description = description;
        this.#createdAt = new Date();
    }
    
    // Геттери
    get id() {
        return this.#id;
    }
    
    get title() {
        return this.#title;
    }
    
    get completed() {
        return this.#completed;
    }
    
    get createdAt() {
        return this.#createdAt;
    }
    
    // Методи
    complete() {
        this.#completed = true;
        console.log(`✅ Завдання "${this.#title}" виконано`);
    }
    
    uncomplete() {
        this.#completed = false;
        console.log(`⚪ Завдання "${this.#title}" відмінено`);
    }
    
    display() {
        const status = this.#completed ? '✅' : '⚪';
        console.log(`${status} [${this.#id}] ${this.#title}`);
    }
}

// Завдання з дедлайном
class DeadlineTask extends Task {
    #deadline;
    
    constructor(title, description, deadline) {
        super(title, description);
        this.#deadline = new Date(deadline);
    }
    
    get deadline() {
        return this.#deadline;
    }
    
    isOverdue() {
        return !this.completed && new Date() > this.#deadline;
    }
    
    display() {
        super.display();
        const overdue = this.isOverdue() ? '⚠️ ПРОСТРОЧЕНО' : '';
        console.log(`   Дедлайн: ${this.#deadline.toLocaleDateString()} ${overdue}`);
    }
}

// Завдання з пріоритетом
class PriorityTask extends Task {
    #priority;
    
    constructor(title, description, priority = 'medium') {
        super(title, description);
        this.#priority = priority;
    }
    
    get priority() {
        return this.#priority;
    }
    
    display() {
        const priorityEmoji = {
            low: '🟢',
            medium: '🟡',
            high: '🔴'
        };
        
        super.display();
        console.log(`   Пріоритет: ${priorityEmoji[this.#priority]} ${this.#priority}`);
    }
}

// Менеджер завдань
class TaskManager {
    #tasks = [];
    
    addTask(task) {
        if (!(task instanceof Task)) {
            throw new Error('Можна додати тільки Task');
        }
        
        this.#tasks.push(task);
        console.log(`Додано завдання: ${task.title}`);
    }
    
    removeTask(taskId) {
        const index = this.#tasks.findIndex(task => task.id === taskId);
        
        if (index !== -1) {
            const task = this.#tasks.splice(index, 1)[0];
            console.log(`Видалено завдання: ${task.title}`);
        }
    }
    
    completeTask(taskId) {
        const task = this.#tasks.find(task => task.id === taskId);
        
        if (task) {
            task.complete();
        } else {
            console.log('Завдання не знайдено');
        }
    }
    
    displayAll() {
        console.log('\n=== ВСІ ЗАВДАННЯ ===');
        this.#tasks.forEach(task => task.display());
    }
    
    displayCompleted() {
        console.log('\n=== ВИКОНАНІ ЗАВДАННЯ ===');
        this.#tasks
            .filter(task => task.completed)
            .forEach(task => task.display());
    }
    
    displayPending() {
        console.log('\n=== НЕВИКОНАНІ ЗАВДАННЯ ===');
        this.#tasks
            .filter(task => !task.completed)
            .forEach(task => task.display());
    }
    
    displayOverdue() {
        console.log('\n=== ПРОСТРОЧЕНІ ЗАВДАННЯ ===');
        this.#tasks
            .filter(task => task instanceof DeadlineTask && task.isOverdue())
            .forEach(task => task.display());
    }
    
    getStats() {
        const total = this.#tasks.length;
        const completed = this.#tasks.filter(t => t.completed).length;
        const pending = total - completed;
        
        return { total, completed, pending };
    }
}

// Використання
const manager = new TaskManager();

// Додавання різних типів завдань
manager.addTask(new Task('Вивчити JavaScript', 'Пройти курс ООП'));
manager.addTask(new DeadlineTask('Здати проект', 'Фінальний проект', '2026-03-10'));
manager.addTask(new PriorityTask('Код рев\'ю', 'Перевірити PR', 'high'));
manager.addTask(new Task('Написати документацію'));

// Робота з завданнями
manager.displayAll();

manager.completeTask(1);
manager.completeTask(3);

manager.displayCompleted();
manager.displayPending();

const stats = manager.getStats();
console.log(`\n📊 Статистика: ${stats.completed}/${stats.total} виконано`);

// ═══════════════════════════════════════════════
// 10. НАЙКРАЩІ ПРАКТИКИ ООП
// ═══════════════════════════════════════════════

/*
✅ РЕКОМЕНДАЦІЇ:

1. ІНКАПСУЛЯЦІЯ:
   - Використовуйте приватні поля (#field)
   - Геттери/сеттери для контролю доступу
   - Валідація в сеттерах

2. НАСЛІДУВАННЯ:
   - Використовуйте, коли є чітка "is-a" відношення
   - Не робіть глибоку ієрархію (max 2-3 рівні)
   - Викликайте super() у конструкторі

3. КОМПОЗИЦІЯ:
   - Вважайте за краще композицію над наслідуванням
   - Розбивайте на маленькі переповторювані компоненти
   - "Has-a" краще ніж "is-a"

4. АБСТРАКЦІЯ:
   - Приховуйте складну логіку
   - Надавайте простий інтерфейс
   - Документуйте публічні методи

5. ПОЛІМОРФІЗМ:
   - Єдиний інтерфейс для різних типів
   - Перевизначення методів осмислено
   - Використовуйте instanceof для перевірки типу

6. ІМЕНУВАННЯ:
   - Класи - PascalCase (UserAccount)
   - Методи/властивості - camelCase (getUserName)
   - Приватні поля - #camelCase (#balance)
   - Статичні - static keyword

7. SINGLE RESPONSIBILITY:
   - Клас має одну відповідальність
   - Методи роблять одну річ
   - Легше тестувати та підтримувати

8. DRY (Don't Repeat Yourself):
   - Не дублюйте код
   - Винесіть спільну логіку в базовий клас
   - Використовуйте композицію

9. ТЕСТУВАННЯ:
   - Пишіть unit тести
   - Тестуйте публічний API
   - Mock залежності

10. ДОКУМЕНТАЦІЯ:
    - JSDoc коментарі
    - Опис параметрів та повернених значень
    - Приклади використання

❌ АНТИПАТЕРНИ:

1. God Object (божественний об'єкт)
   - Клас, який робить занадто багато
   
2. Глибока ієрархія наслідування
   - Важко підтримувати
   - Використовуйте композицію
   
3. Публічні поля без контролю
   - Немає валідації
   - Використовуйте геттери/сеттери
   
4. Забути викликати super()
   - Помилка в конструкторі дочірнього класу
   
5. Модифікація прототипу вбудованих об'єктів
   - Array.prototype.myMethod = ... (НЕ РОБІТЬ!)
   
6. Використання this без bind/arrow functions
   - Втрата контексту

ПРИНЦИПИ SOLID (для ООП):

S - Single Responsibility (Єдина відповідальність)
O - Open/Closed (Відкритий/Закритий)
L - Liskov Substitution (Підстановка Лісков)
I - Interface Segregation (Розділення інтерфейсу)
D - Dependency Inversion (Інверсія залежностей)
*/

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
ООП В JAVASCRIPT:

┌────────────────────────────────────────────────┐
│         4 ПРИНЦИПИ ООП                         │
├────────────────────────────────────────────────┤
│ 1. ІНКАПСУЛЯЦІЯ (Encapsulation)                │
│    - Приховування даних (#field)               │
│    - Геттери/сеттери (get/set)                 │
│    - Приватні методи (#method)                 │
├────────────────────────────────────────────────┤
│ 2. НАСЛІДУВАННЯ (Inheritance)                  │
│    - extends - розширення класу                │
│    - super - виклик батьківського класу        │
│    - Перевизначення методів                    │
├────────────────────────────────────────────────┤
│ 3. ПОЛІМОРФІЗМ (Polymorphism)                  │
│    - Один метод - різна поведінка              │
│    - Перевизначення (override)                 │
│    - instanceof - перевірка типу               │
├────────────────────────────────────────────────┤
│ 4. АБСТРАКЦІЯ (Abstraction)                    │
│    - Приховування складності                   │
│    - Абстрактні класи (через throw)            │
│    - Простий інтерфейс                         │
└────────────────────────────────────────────────┘

СИНТАКСИС:

class ClassName extends ParentClass {
    // Приватні поля
    #privateField;
    
    // Статичні властивості
    static staticProperty = value;
    
    // Конструктор
    constructor(params) {
        super(params);
        this.publicField = value;
        this.#privateField = value;
    }
    
    // Геттер
    get property() {
        return this.#privateField;
    }
    
    // Сеттер
    set property(value) {
        this.#privateField = value;
    }
    
    // Публічний метод
    publicMethod() { }
    
    // Приватний метод
    #privateMethod() { }
    
    // Статичний метод
    static staticMethod() { }
}

КОЛИ ВИКОРИСТОВУВАТИ ООП:

✅ Складні системи з багатьма сутностями
✅ Потрібна модульність та переповторюваність
✅ Чітка структура даних та поведінки
✅ Великі проекти з багатьма розробниками
✅ Потрібна інкапсуляція та приховування даних

АЛЬТЕРНАТИВИ ООП:

- Функціональне програмування
- Процедурне програмування
- Прототипне програмування (без class)

ООП - потужний інструмент, але не завжди найкращий вибір.
Вибирайте парадигму під конкретну задачу!
*/

console.log('--- КІНЕЦЬ ---');
