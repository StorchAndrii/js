// ============================================
// ПРОТОТИПИ (PROTOTYPES) В JAVASCRIPT
// ============================================

/*
PROTOTYPE - механізм, за допомогою якого об'єкти в JavaScript
наслідують властивості та методи від інших об'єктів.

КЛЮЧОВІ КОНЦЕПЦІЇ:
✅ [[Prototype]] - внутрішнє посилання на прототип
✅ __proto__ - доступ до [[Prototype]] (застарілий)
✅ Object.getPrototypeOf() - сучасний спосіб
✅ prototype - властивість функцій-конструкторів
✅ Prototype Chain - ланцюжок прототипів
✅ Prototypal Inheritance - прототипне наслідування
*/

// ═══════════════════════════════════════════════
// 1. ЩО ТАКЕ ПРОТОТИП?
// ═══════════════════════════════════════════════

/*
Кожен об'єкт в JavaScript має внутрішнє посилання на інший об'єкт,
який називається прототипом.

ВІЗУАЛІЗАЦІЯ:

const obj = {};

obj
 └─ [[Prototype]] → Object.prototype
                     └─ [[Prototype]] → null

Коли ви звертаєтесь до властивості obj.someProperty:
1. Шукає в самому obj
2. Якщо не знайдено → шукає в obj.[[Prototype]]
3. Якщо не знайдено → шукає в obj.[[Prototype]].[[Prototype]]
4. І так далі до null
*/

// Приклад
const person = {
    name: 'Олег',
    greet() {
        return `Привіт, ${this.name}`;
    }
};

console.log(person.name);           // "Олег" - власна властивість
console.log(person.toString());     // "[object Object]" - з Object.prototype
console.log(person.hasOwnProperty); // function - з Object.prototype

// ═══════════════════════════════════════════════
// 2. __proto__ vs prototype
// ═══════════════════════════════════════════════

/*
ДВА ПОНЯТТЯ (часто плутають!):

__proto__ - посилання на прототип об'єкта (deprecated, але працює)
prototype - властивість функцій-конструкторів

┌──────────────────────────────────────────────────────────┐
│ __proto__              │ prototype                       │
├────────────────────────┼─────────────────────────────────┤
│ Є у ВСІХ об'єктів      │ Тільки у функцій                │
│ Посилання на прототип  │ Шаблон для нових об'єктів       │
│ Застарілий (deprecated)│ Стандартний                     │
│ obj.__proto__          │ Constructor.prototype           │
└────────────────────────┴─────────────────────────────────┘
*/

// __proto__ (НЕ ВИКОРИСТОВУЙТЕ в production!)
const animal = {
    eats: true
};

const rabbit = {
    jumps: true
};

rabbit.__proto__ = animal; // ❌ Застарілий спосіб

console.log(rabbit.eats);  // true (з прототипу)
console.log(rabbit.jumps); // true (власна властивість)

// ✅ СУЧАСНІ СПОСОБИ роботи з прототипом:
const dog = Object.create(animal); // Створити об'єкт з прототипом
console.log(Object.getPrototypeOf(dog) === animal); // true

Object.setPrototypeOf(dog, rabbit); // Встановити прототип
console.log(Object.getPrototypeOf(dog) === rabbit); // true

// prototype - властивість функції-конструктора
function Person(name) {
    this.name = name;
}

// Person.prototype - об'єкт, який стане прототипом для нових екземплярів
Person.prototype.greet = function() {
    return `Привіт, ${this.name}`;
};

const person1 = new Person('Олег');

/*
ВІЗУАЛІЗАЦІЯ:

Person (функція)
 └─ prototype → { greet: function, constructor: Person }

person1 (об'єкт)
 └─ [[Prototype]] → Person.prototype
                     └─ [[Prototype]] → Object.prototype
                                         └─ [[Prototype]] → null

person1.__proto__ === Person.prototype // true
Person.prototype.__proto__ === Object.prototype // true
*/

console.log(person1.greet()); // "Привіт, Олег"
console.log(person1.__proto__ === Person.prototype); // true

// ═══════════════════════════════════════════════
// 3. PROTOTYPE CHAIN (ЛАНЦЮЖОК ПРОТОТИПІВ)
// ═══════════════════════════════════════════════

/*
Пошук властивості йде по ланцюжку прототипів
*/

const grandparent = {
    surname: 'Іванов'
};

const parent = Object.create(grandparent);
parent.occupation = 'Інженер';

const child = Object.create(parent);
child.name = 'Олег';

// Ланцюжок: child → parent → grandparent → Object.prototype → null

console.log(child.name);       // "Олег" (власна)
console.log(child.occupation); // "Інженер" (з parent)
console.log(child.surname);    // "Іванов" (з grandparent)
console.log(child.toString()); // "[object Object]" (з Object.prototype)

// Візуалізація пошуку child.surname:
/*
1. child.surname? НІ
2. child.[[Prototype]].surname? (parent.surname?) НІ
3. parent.[[Prototype]].surname? (grandparent.surname?) ТАК! → "Іванов"
*/

// Перевірка наявності в самому об'єкті (не в прототипі)
console.log(child.hasOwnProperty('name'));       // true
console.log(child.hasOwnProperty('surname'));    // false (в прототипі!)

// Отримати власні властивості
console.log(Object.keys(child));           // ["name"]
console.log(Object.getOwnPropertyNames(child)); // ["name"]

// Перебрати ВСІ властивості (включно з прототипом)
for (let key in child) {
    console.log(key); // "name", "occupation", "surname"
}

// Перебрати ТІЛЬКИ власні
for (let key in child) {
    if (child.hasOwnProperty(key)) {
        console.log(key); // "name"
    }
}

// ═══════════════════════════════════════════════
// 4. ФУНКЦІЇ-КОНСТРУКТОРИ ТА PROTOTYPE
// ═══════════════════════════════════════════════

/*
Коли функція викликається з new:
1. Створюється новий порожній об'єкт {}
2. [[Prototype]] цього об'єкта встановлюється на Constructor.prototype
3. this прив'язується до нового об'єкта
4. Виконується код конструктора
5. Повертається новий об'єкт (якщо конструктор не повертає інший об'єкт)
*/

function Car(brand, model) {
    // 1. this = {} (неявно)
    // 2. this.__proto__ = Car.prototype (неявно)
    
    this.brand = brand;  // 3. Додаємо властивості
    this.model = model;
    
    // 4. return this (неявно)
}

// Додаємо методи в прототип
Car.prototype.getInfo = function() {
    return `${this.brand} ${this.model}`;
};

Car.prototype.start = function() {
    return `${this.brand} запущено`;
};

const car1 = new Car('Toyota', 'Camry');
const car2 = new Car('Honda', 'Accord');

/*
СТРУКТУРА В ПАМ'ЯТІ:

car1 { brand: "Toyota", model: "Camry" }
  └─ [[Prototype]] → Car.prototype { getInfo: fn, start: fn, constructor: Car }
                      └─ [[Prototype]] → Object.prototype

car2 { brand: "Honda", model: "Accord" }
  └─ [[Prototype]] → Car.prototype (ТОЙ САМИЙ!)

Методи getInfo та start існують ОДИН РАЗ в Car.prototype,
а не копіюються в кожен екземпляр! ✅ Економія пам'яті
*/

console.log(car1.getInfo()); // "Toyota Camry"
console.log(car2.getInfo()); // "Honda Accord"

console.log(car1.__proto__ === Car.prototype);           // true
console.log(car1.__proto__ === car2.__proto__);          // true (один прототип!)
console.log(Car.prototype.constructor === Car);          // true

// ═══════════════════════════════════════════════
// 5. ДОДАВАННЯ МЕТОДІВ В ПРОТОТИП
// ═══════════════════════════════════════════════

function User(name, email) {
    this.name = name;
    this.email = email;
}

// ❌ ПОГАНО - метод копіюється в кожен екземпляр
function UserBad(name) {
    this.name = name;
    this.greet = function() {  // Кожен об'єкт має свою копію!
        return `Привіт, ${this.name}`;
    };
}

const u1 = new UserBad('A');
const u2 = new UserBad('B');
console.log(u1.greet === u2.greet); // false - різні функції!

// ✅ ДОБРЕ - метод в прототипі (один для всіх)
User.prototype.greet = function() {
    return `Привіт, ${this.name}`;
};

User.prototype.sendEmail = function(subject) {
    return `Відправлено email на ${this.email}: ${subject}`;
};

// Або всі методи одразу
User.prototype = {
    // ⚠️ Не забудьте відновити constructor!
    constructor: User,
    
    greet() {
        return `Привіт, ${this.name}`;
    },
    
    sendEmail(subject) {
        return `Email: ${subject}`;
    }
};

// Краще додавати по одному (не перезаписує прототип)
User.prototype.logout = function() {
    return `${this.name} вийшов`;
};

// ═══════════════════════════════════════════════
// 6. ПРОТОТИПНЕ НАСЛІДУВАННЯ
// ═══════════════════════════════════════════════

// Батьківський конструктор
function Animal(name) {
    this.name = name;
    this.speed = 0;
}

Animal.prototype.run = function(speed) {
    this.speed = speed;
    return `${this.name} біжить зі швидкістю ${speed} км/год`;
};

Animal.prototype.stop = function() {
    this.speed = 0;
    return `${this.name} зупинився`;
};

// Дочірній конструктор
function Rabbit(name, earLength) {
    // Викликаємо батьківський конструктор
    Animal.call(this, name); // ✅ Встановлює this.name, this.speed
    
    this.earLength = earLength;
}

// ✅ Встановлюємо прототипне наслідування
Rabbit.prototype = Object.create(Animal.prototype);
Rabbit.prototype.constructor = Rabbit; // Відновлюємо constructor

// Додаємо власні методи
Rabbit.prototype.jump = function() {
    return `${this.name} стрибає`;
};

// Перевизначення батьківського методу
Rabbit.prototype.stop = function() {
    // Виклик батьківського методу
    const result = Animal.prototype.stop.call(this);
    return result + ' та сховався';
};

const rabbit = new Rabbit('Білий кролик', 10);

/*
СТРУКТУРА:

rabbit { name: "Білий кролик", speed: 0, earLength: 10 }
  └─ [[Prototype]] → Rabbit.prototype { jump: fn, stop: fn, constructor: Rabbit }
                      └─ [[Prototype]] → Animal.prototype { run: fn, stop: fn }
                                          └─ [[Prototype]] → Object.prototype
*/

console.log(rabbit.run(5));  // "Білий кролик біжить..." (з Animal.prototype)
console.log(rabbit.jump());  // "Білий кролик стрибає" (з Rabbit.prototype)
console.log(rabbit.stop());  // "... та сховався" (перевизначений метод)

console.log(rabbit instanceof Rabbit); // true
console.log(rabbit instanceof Animal); // true
console.log(rabbit instanceof Object); // true

// ❌ ПОМИЛКИ при наслідуванні:

// ПОГАНО 1 - втрачає ланцюжок прототипів
// Rabbit.prototype = Animal.prototype; // Обидва вказують на один об'єкт!

// ПОГАНО 2 - створює екземпляр Animal
// Rabbit.prototype = new Animal(); // Непотрібний виклик конструктора

// ✅ ПРАВИЛЬНО
// Rabbit.prototype = Object.create(Animal.prototype);
// Rabbit.prototype.constructor = Rabbit;

// ═══════════════════════════════════════════════
// 7. Object.create()
// ═══════════════════════════════════════════════

/*
Object.create(proto) - створює новий об'єкт з прототипом proto
*/

const personProto = {
    greet() {
        return `Привіт, ${this.name}`;
    },
    
    getAge() {
        return new Date().getFullYear() - this.birthYear;
    }
};

// Створити об'єкт з personProto як прототипом
const john = Object.create(personProto);
john.name = 'John';
john.birthYear = 1990;

console.log(john.greet());  // "Привіт, John"
console.log(john.getAge()); // 36 (якщо 2026)

console.log(john.__proto__ === personProto); // true

// Object.create() з властивостями
const mary = Object.create(personProto, {
    name: {
        value: 'Mary',
        writable: true,
        enumerable: true,
        configurable: true
    },
    birthYear: {
        value: 1995,
        writable: true,
        enumerable: true,
        configurable: true
    }
});

console.log(mary.greet()); // "Привіт, Mary"

// Створити об'єкт БЕЗ прототипу
const pureObject = Object.create(null);
// pureObject.toString(); // ❌ Error - немає методів з Object.prototype!

// Корисно для словників (dictionaries)
const dictionary = Object.create(null);
dictionary.key1 = 'value1';
dictionary.key2 = 'value2';
// Немає небезпеки зіткнення з властивостями Object.prototype

// ═══════════════════════════════════════════════
// 8. ВБУДОВАНІ ПРОТОТИПИ
// ═══════════════════════════════════════════════

/*
Всі вбудовані типи мають прототипи:
- Object.prototype
- Array.prototype
- Function.prototype
- String.prototype
- Number.prototype
- Boolean.prototype
тощо
*/

const arr = [1, 2, 3];

/*
arr
 └─ [[Prototype]] → Array.prototype { push, pop, map, filter, ... }
                     └─ [[Prototype]] → Object.prototype
                                         └─ [[Prototype]] → null
*/

console.log(arr.__proto__ === Array.prototype); // true
console.log(Array.prototype.__proto__ === Object.prototype); // true

// Методи Array
console.log(arr.push);   // З Array.prototype
console.log(arr.map);    // З Array.prototype
console.log(arr.toString); // З Object.prototype (через ланцюжок)

// String
const str = "hello";
console.log(str.__proto__ === String.prototype); // true
console.log(str.toUpperCase); // З String.prototype
console.log(str.includes);    // З String.prototype

// Number (примітив обгортається об'єктом)
const num = 42;
// num.__proto__ насправді Number.prototype
console.log((42).toFixed); // З Number.prototype

// Function
function myFunc() {}
console.log(myFunc.__proto__ === Function.prototype); // true
console.log(myFunc.call);  // З Function.prototype
console.log(myFunc.apply); // З Function.prototype

// ═══════════════════════════════════════════════
// 9. РОЗШИРЕННЯ ВБУДОВАНИХ ПРОТОТИПІВ
// ═══════════════════════════════════════════════

/*
⚠️ МОЖНА, але НЕ РЕКОМЕНДУЄТЬСЯ!
*/

// Додати метод в Array.prototype
Array.prototype.last = function() {
    return this[this.length - 1];
};

const numbers = [1, 2, 3, 4, 5];
console.log(numbers.last()); // 5

// Всі масиви тепер мають метод last
[10, 20, 30].last(); // 30

// ❌ ПРОБЛЕМИ:
// 1. Може конфліктувати з майбутніми стандартами
// 2. Може зламати сторонні бібліотеки
// 3. Проблеми з for...in циклами

// ✅ ВИНЯТОК - polyfills (для старих браузерів)
if (!Array.prototype.includes) {
    Array.prototype.includes = function(element) {
        return this.indexOf(element) !== -1;
    };
}

// Краще використовувати власні класи
class MyArray extends Array {
    last() {
        return this[this.length - 1];
    }
    
    first() {
        return this[0];
    }
}

const myArr = new MyArray(1, 2, 3);
console.log(myArr.last());  // 3
console.log(myArr.first()); // 1

// ═══════════════════════════════════════════════
// 10. ПЕРЕВІРКА ПРОТОТИПІВ
// ═══════════════════════════════════════════════

const obj = { name: 'Test' };

// Отримати прототип
console.log(Object.getPrototypeOf(obj)); // Object.prototype

// Встановити прототип (не рекомендується після створення)
const newProto = { custom: true };
Object.setPrototypeOf(obj, newProto);
console.log(Object.getPrototypeOf(obj) === newProto); // true

// Перевірити чи об'єкт є прототипом іншого
console.log(Object.prototype.isPrototypeOf(obj)); // false (вже змінили!)
console.log(newProto.isPrototypeOf(obj));        // true

// instanceof - перевіряє чи є Constructor.prototype в ланцюжку
function MyConstructor() {}
const instance = new MyConstructor();
console.log(instance instanceof MyConstructor); // true
console.log(instance instanceof Object);        // true

// Власна властивість чи з прототипу?
const testObj = Object.create({ inherited: 'yes' });
testObj.own = 'yes';

console.log(testObj.hasOwnProperty('own'));       // true
console.log(testObj.hasOwnProperty('inherited')); // false

console.log('own' in testObj);       // true
console.log('inherited' in testObj); // true (in перевіряє і прототип!)

// Отримати дескриптор властивості
console.log(Object.getOwnPropertyDescriptor(testObj, 'own'));
// { value: 'yes', writable: true, enumerable: true, configurable: true }

// ═══════════════════════════════════════════════
// 11. ПРАКТИЧНІ ПРИКЛАДИ
// ═══════════════════════════════════════════════

// --- Створення власної ієрархії ---

function Shape(color) {
    this.color = color;
}

Shape.prototype.getColor = function() {
    return this.color;
};

Shape.prototype.draw = function() {
    throw new Error('Метод draw повинен бути перевизначений');
};

// Прямокутник
function Rectangle(color, width, height) {
    Shape.call(this, color);
    this.width = width;
    this.height = height;
}

Rectangle.prototype = Object.create(Shape.prototype);
Rectangle.prototype.constructor = Rectangle;

Rectangle.prototype.draw = function() {
    return `Малюю прямокутник ${this.color} кольору`;
};

Rectangle.prototype.getArea = function() {
    return this.width * this.height;
};

// Коло
function Circle(color, radius) {
    Shape.call(this, color);
    this.radius = radius;
}

Circle.prototype = Object.create(Shape.prototype);
Circle.prototype.constructor = Circle;

Circle.prototype.draw = function() {
    return `Малюю коло ${this.color} кольору`;
};

Circle.prototype.getArea = function() {
    return Math.PI * this.radius ** 2;
};

const rect = new Rectangle('червоний', 10, 5);
const circle = new Circle('синій', 7);

console.log(rect.draw());       // "Малюю прямокутник..."
console.log(rect.getArea());    // 50
console.log(circle.draw());     // "Малюю коло..."
console.log(circle.getArea());  // 153.94

console.log(rect instanceof Rectangle); // true
console.log(rect instanceof Shape);     // true
console.log(circle instanceof Circle);  // true
console.log(circle instanceof Shape);   // true

// --- Патерн Singleton ---
function Singleton() {
    if (Singleton.instance) {
        return Singleton.instance;
    }
    
    this.timestamp = Date.now();
    Singleton.instance = this;
}

Singleton.prototype.getTimestamp = function() {
    return this.timestamp;
};

const s1 = new Singleton();
const s2 = new Singleton();

console.log(s1 === s2); // true (один і той самий об'єкт)

// --- Міксіни через прототип ---
const canEat = {
    eat(food) {
        return `${this.name} їсть ${food}`;
    }
};

const canWalk = {
    walk() {
        return `${this.name} іде`;
    }
};

const canSwim = {
    swim() {
        return `${this.name} плаває`;
    }
};

// Функція для додавання міксінів
function mixin(target, ...sources) {
    Object.assign(target, ...sources);
}

function Duck(name) {
    this.name = name;
}

// Додаємо міксіни
mixin(Duck.prototype, canEat, canWalk, canSwim);

const duck = new Duck('Дональд');
console.log(duck.eat('хліб')); // "Дональд їсть хліб"
console.log(duck.walk());      // "Дональд іде"
console.log(duck.swim());      // "Дональд плаває"

// ═══════════════════════════════════════════════
// 12. PROTOTYPE vs CLASS
// ═══════════════════════════════════════════════

// ФУНКЦІЯ-КОНСТРУКТОР + PROTOTYPE
function PersonOld(name, age) {
    this.name = name;
    this.age = age;
}

PersonOld.prototype.greet = function() {
    return `Привіт, ${this.name}`;
};

PersonOld.prototype.getAge = function() {
    return this.age;
};

// КЛАС (ES6)
class PersonNew {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    greet() {
        return `Привіт, ${this.name}`;
    }
    
    getAge() {
        return this.age;
    }
}

// Результат ОДНАКОВИЙ! Class - це синтаксичний цукор над прототипами

const p1 = new PersonOld('Олег', 25);
const p2 = new PersonNew('Марія', 30);

console.log(typeof PersonOld); // "function"
console.log(typeof PersonNew); // "function" (!!)

console.log(p1.__proto__ === PersonOld.prototype); // true
console.log(p2.__proto__ === PersonNew.prototype); // true

// Методи в прототипі
console.log(PersonOld.prototype.greet); // function
console.log(PersonNew.prototype.greet); // function

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│                    ПРОТОТИПИ В JAVASCRIPT                      │
└────────────────────────────────────────────────────────────────┘

ОСНОВИ:
- Кожен об'єкт має [[Prototype]] (внутрішнє посилання)
- Прототип - це також об'єкт
- Ланцюжок прототипів закінчується на null

ДОСТУП ДО ПРОТОТИПУ:
✅ Object.getPrototypeOf(obj) - отримати (сучасний)
✅ Object.setPrototypeOf(obj, proto) - встановити
❌ obj.__proto__ - застарілий (не використовувати!)

СТВОРЕННЯ З ПРОТОТИПОМ:
✅ Object.create(proto) - новий об'єкт з прототипом
✅ new Constructor() - прототип = Constructor.prototype

PROTOTYPE VS __proto__:
prototype - властивість функцій-конструкторів
  - Шаблон для нових об'єктів
  - Constructor.prototype

__proto__ - посилання на прототип об'єкта
  - Є у всіх об'єктів
  - obj.__proto__ === Constructor.prototype

PROTOTYPE CHAIN:
obj → Constructor.prototype → Object.prototype → null

Пошук властивості:
1. Власні властивості obj
2. obj.[[Prototype]]
3. obj.[[Prototype]].[[Prototype]]
4. ... до null

НАСЛІДУВАННЯ:
function Child() {
    Parent.call(this); // Виклик батьківського конструктора
}
Child.prototype = Object.create(Parent.prototype);
Child.prototype.constructor = Child;

ВБУДОВАНІ ПРОТОТИПИ:
- Object.prototype (базовий для всіх)
- Array.prototype
- Function.prototype
- String.prototype
- Number.prototype
тощо

МЕТОДИ:
- hasOwnProperty(prop) - чи власна властивість?
- isPrototypeOf(obj) - чи є прототипом?
- instanceof - перевірка типу
- Object.keys() - тільки власні властивості
- for...in - всі властивості (включно з прототипом)

BEST PRACTICES:
✅ Методи в прототипі (не в конструкторі)
✅ Object.create() для наслідування
✅ Object.getPrototypeOf() замість __proto__
✅ hasOwnProperty() для перевірки власних властивостей
✅ Використовуйте class (сучасний синтаксис)

АНТИПАТЕРНИ:
❌ __proto__ (застарілий)
❌ Зміна прототипу після створення об'єкта
❌ Розширення Object.prototype
❌ Методи в конструкторі (погана пам'ять)
❌ Забування constructor при наслідуванні

ПРОДУКТИВНІСТЬ:
✅ Методи в прототипі - економія пам'яті
✅ Один прототип для всіх екземплярів
❌ Довгий ланцюжок - повільніше
❌ Динамічна зміна прототипу - повільно

СУЧАСНІСТЬ:
ES6 Classes - синтаксичний цукор над прототипами
- Чистіший синтаксис
- Строгий режим автоматично
- super для виклику батьківського
- Під капотом - ті самі прототипи!

ПРАКТИЧНЕ ЗАСТОСУВАННЯ:
✅ ООП в JavaScript
✅ Наслідування
✅ Mixins
✅ Розширення функціональності
✅ Polyfills для старих браузерів

КОЛИ ВИКОРИСТОВУВАТИ:
- Розуміння як працює JavaScript
- Debugging
- Оптимізація пам'яті
- Polyfills
- Legacy код

АЛЬТЕРНАТИВИ:
- ES6 Classes (рекомендується)
- Factory functions
- Object composition
- Functional programming

ПАМ'ЯТАЙТЕ:
"JavaScript - прототипно-орієнтована мова"
Класи (ES6) - це синтаксичний цукор над прототипами!

ВІЗУАЛІЗАЦІЯ:
const obj = new Constructor();

obj { ...власні властивості... }
  └─ [[Prototype]] → Constructor.prototype
                      └─ [[Prototype]] → Object.prototype
                                          └─ [[Prototype]] → null
*/

console.log('--- PROTOTYPES COMPLETE ---');
