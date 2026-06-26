// ============================================
// THIS ТА КОНТЕКСТ ВИКОНАННЯ В JAVASCRIPT
// ============================================

/*
THIS - це ключове слово, яке посилається на об'єкт контексту виконання.
Значення this залежить від ТОГО, ЯК була викликана функція.

КОНТЕКСТ ВИКОНАННЯ (Execution Context) - середовище, в якому виконується код.
*/

// ═══════════════════════════════════════════════
// 1. КОНТЕКСТ ВИКОНАННЯ (EXECUTION CONTEXT)
// ═══════════════════════════════════════════════

console.log('--- EXECUTION CONTEXT ---');

/*
EXECUTION CONTEXT - це "обгортка", яка містить інформацію
про виконання коду.

ТИПИ КОНТЕКСТІВ:
1. Global Execution Context (Глобальний)
2. Function Execution Context (Функції)
3. Eval Execution Context (Eval - рідко використовується)

СТРУКТУРА EXECUTION CONTEXT:
┌─────────────────────────────────────────┐
│ Execution Context                       │
├─────────────────────────────────────────┤
│ 1. Variable Environment                 │
│    - Environment Record (змінні)        │
│    - Outer environment reference        │
│                                         │
│ 2. Lexical Environment                  │
│    - Environment Record                 │
│    - Outer lexical environment          │
│                                         │
│ 3. this binding                         │
│    - Посилання на this                  │
└─────────────────────────────────────────┘

ФАЗИ СТВОРЕННЯ EXECUTION CONTEXT:

1️⃣ CREATION PHASE (Фаза створення):
   - Створюється Variable Environment
   - Створюється Lexical Environment
   - Визначається this
   - Hoisting (var, function declarations)
   - Створюється scope chain

2️⃣ EXECUTION PHASE (Фаза виконання):
   - Виконується код рядок за рядком
   - Змінні отримують значення
   - Функції викликаються
*/

// ПРИКЛАД: Глобальний контекст
var globalVar = 'Я глобальна';

function exampleFunction() {
    var localVar = 'Я локальна';
    console.log(globalVar); // Доступ до глобальної
    console.log(localVar);  // Доступ до локальної
}

exampleFunction();

/*
CALL STACK (Стек викликів):

Стек викликів - це структура LIFO (Last In First Out),
яка відслідковує виконання функцій.

┌─────────────────────────────────────────┐
│         CALL STACK                      │
├─────────────────────────────────────────┤
│                                         │
│ ┌─────────────────────────────────┐     │
│ │ exampleFunction() EC            │  ←  Додається при виклику
│ └─────────────────────────────────┘     │
│ ┌─────────────────────────────────┐     │
│ │ Global EC                       │  ←  Завжди в основі
│ └─────────────────────────────────┘     │
└─────────────────────────────────────────┘

Після виконання exampleFunction():
┌─────────────────────────────────────────┐
│ ┌─────────────────────────────────┐     │
│ │ Global EC                       │     │
│ └─────────────────────────────────┘     │
└─────────────────────────────────────────┘
*/

// ═══════════════════════════════════════════════
// 2. ЩО ТАКЕ THIS
// ═══════════════════════════════════════════════

console.log('--- THIS ---');

/*
THIS - посилання на об'єкт, в контексті якого викликається функція.

ПРАВИЛА ВИЗНАЧЕННЯ THIS:

1. Default binding (За замовчуванням)
2. Implicit binding (Неявне)
3. Explicit binding (Явне) - call, apply, bind
4. new binding (Конструктор)
5. Arrow functions (Лексичне this)

ПРІОРИТЕТ (від найвищого):
1. new binding
2. Explicit binding (call/apply/bind)
3. Implicit binding (метод об'єкта)
4. Default binding (глобальний об'єкт або undefined)
*/

// ═══════════════════════════════════════════════
// 3. DEFAULT BINDING (ЗА ЗАМОВЧУВАННЯМ)
// ═══════════════════════════════════════════════

console.log('--- DEFAULT BINDING ---');

/*
DEFAULT BINDING - коли функція викликається сама по собі.

Non-strict mode: this → global object (window в браузері)
Strict mode: this → undefined
*/

function showThis() {
    console.log(this);
}

showThis(); // В браузері: Window, в Node.js: global

// Strict mode
'use strict';
function showThisStrict() {
    console.log(this);
}

// showThisStrict(); // undefined (strict mode)

// ═══════════════════════════════════════════════
// 4. IMPLICIT BINDING (НЕЯВНЕ ПРИВ'ЯЗУВАННЯ)
// ═══════════════════════════════════════════════

console.log('--- IMPLICIT BINDING ---');

/*
IMPLICIT BINDING - коли функція викликається як метод об'єкта.
this вказує на об'єкт, що викликав метод.
*/

const person = {
    name: 'Олег',
    age: 25,
    greet: function() {
        console.log(`Привіт, я ${this.name}, мені ${this.age} років`);
    }
};

person.greet(); // this = person
// "Привіт, я Олег, мені 25 років"

// ВТРАТА КОНТЕКСТУ

const greetFunc = person.greet; // Збережено посилання на функцію
// greetFunc(); // ❌ this = undefined або window (втрата контексту!)

// Nested objects
const company = {
    name: 'TechCorp',
    employee: {
        name: 'Марія',
        greet: function() {
            console.log(`Я працюю в ${this.name}`); // this = employee!
        }
    }
};

company.employee.greet(); // "Я працюю в Марія" (не TechCorp!)
// this = найближчий об'єкт (employee)

// ═══════════════════════════════════════════════
// 5. EXPLICIT BINDING (ЯВНЕ ПРИВ'ЯЗУВАННЯ)
// ═══════════════════════════════════════════════

console.log('--- EXPLICIT BINDING ---');

/*
EXPLICIT BINDING - явне встановлення this через:
- call()
- apply()
- bind()
*/

// ─────────────────────────────────────────
// 5.1. CALL()
// ─────────────────────────────────────────

function introduce(city, country) {
    console.log(`Я ${this.name}, мені ${this.age} років. Живу в ${city}, ${country}`);
}

const user1 = { name: 'Олег', age: 25 };
const user2 = { name: 'Марія', age: 30 };

// call(thisArg, arg1, arg2, ...)
introduce.call(user1, 'Київ', 'Україна');
// "Я Олег, мені 25 років. Живу в Київ, Україна"

introduce.call(user2, 'Львів', 'Україна');
// "Я Марія, мені 30 років. Живу в Львів, Україна"

// ─────────────────────────────────────────
// 5.2. APPLY()
// ─────────────────────────────────────────

// apply(thisArg, [argsArray])
// Різниця: аргументи передаються як масив

introduce.apply(user1, ['Одеса', 'Україна']);
// "Я Олег, мені 25 років. Живу в Одеса, Україна"

// Використання: коли аргументи вже є масивом
const args = ['Харків', 'Україна'];
introduce.apply(user2, args);

// Приклад: Math.max з масивом
const numbers = [5, 6, 2, 3, 7];
const max = Math.max.apply(null, numbers); // 7
// Сучасний спосіб: Math.max(...numbers)

// ─────────────────────────────────────────
// 5.3. BIND()
// ─────────────────────────────────────────

/*
BIND() - створює НОВУ функцію з прив'язаним this.
Не викликає функцію одразу, а повертає нову функцію.
*/

const introduceOleg = introduce.bind(user1, 'Київ', 'Україна');
introduceOleg(); // "Я Олег, мені 25 років. Живу в Київ, Україна"

// Partial application (часткове застосування)
const introduceInKyiv = introduce.bind(user1, 'Київ');
introduceInKyiv('Україна');

// ПРАКТИЧНЕ ВИКОРИСТАННЯ: збереження контексту

const button = {
    clicked: 0,
    click: function() {
        this.clicked++;
        console.log(`Кнопка натиснута ${this.clicked} разів`);
    }
};

// ❌ ПРОБЛЕМА: втрата this в setTimeout
setTimeout(button.click, 1000); // this = window/undefined ❌

// ✅ РІШЕННЯ 1: bind()
setTimeout(button.click.bind(button), 1000); // ✅

// ✅ РІШЕННЯ 2: arrow function
setTimeout(() => button.click(), 1000); // ✅

// ✅ РІШЕННЯ 3: обгортка
setTimeout(function() {
    button.click();
}, 1000); // ✅

// Event listeners
/*
document.getElementById('myButton').addEventListener('click', function() {
    console.log(this); // this = button element
});

// З bind
const handler = function() {
    console.log(this); // this = button object
}.bind(button);

document.getElementById('myButton').addEventListener('click', handler);
*/

// ═══════════════════════════════════════════════
// 6. NEW BINDING (КОНСТРУКТОР)
// ═══════════════════════════════════════════════

console.log('--- NEW BINDING ---');

/*
NEW BINDING - коли функція викликається з оператором new.

ЩО РОБИТЬ new:
1. Створює новий порожній об'єкт {}
2. Встановлює this на цей новий об'єкт
3. Встановлює прототип об'єкта
4. Виконує код конструктора
5. Повертає this (якщо конструктор не повертає інший об'єкт)
*/

function Person(name, age) {
    this.name = name;
    this.age = age;
    this.greet = function() {
        console.log(`Привіт, я ${this.name}`);
    };
}

const oleg = new Person('Олег', 25);
const maria = new Person('Марія', 30);

oleg.greet();  // "Привіт, я Олег"
maria.greet(); // "Привіт, я Марія"

console.log(oleg.name);  // "Олег"
console.log(maria.name); // "Марія"

// Без new - this = window/undefined
// const broken = Person('Петро', 35); // ❌ this = window
// console.log(window.name); // "Петро" - забруднення глобального простору!

// ЗАХИСТ: перевірка на new
function SafePerson(name, age) {
    if (!(this instanceof SafePerson)) {
        return new SafePerson(name, age);
    }
    
    this.name = name;
    this.age = age;
}

const safe1 = new SafePerson('Олег', 25); // З new
const safe2 = SafePerson('Марія', 30);    // Без new - але працює!

// ES6 class автоматично вимагає new
class ModernPerson {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

// const error = ModernPerson('Олег', 25); // ❌ TypeError: Class constructor cannot be invoked without 'new'

// ═══════════════════════════════════════════════
// 7. ARROW FUNCTIONS (СТРІЛОЧНІ ФУНКЦІЇ)
// ═══════════════════════════════════════════════

console.log('--- ARROW FUNCTIONS ---');

/*
ARROW FUNCTIONS - НЕ мають власного this!
this береться з лексичного оточення (там, де функція ВИЗНАЧЕНА).

ВАЖЛИВО:
- this визначається при СТВОРЕННІ, а не при ВИКЛИКУ
- Не можна змінити через call/apply/bind
- Не можна використовувати як конструктор (new)
*/

const obj = {
    name: 'Об\'єкт',
    
    regularMethod: function() {
        console.log('Regular:', this.name); // this = obj
        
        setTimeout(function() {
            console.log('Timeout regular:', this.name); // this = window/undefined ❌
        }, 100);
        
        setTimeout(() => {
            console.log('Timeout arrow:', this.name); // this = obj ✅
        }, 100);
    },
    
    arrowMethod: () => {
        console.log('Arrow method:', this.name); // this = window/undefined ❌
        // Arrow function в методі об'єкта - this не obj!
    }
};

obj.regularMethod();
// "Regular: Об'єкт"
// "Timeout regular: undefined"
// "Timeout arrow: Об'єкт"

obj.arrowMethod();
// "Arrow method: undefined"

// ПРАВИЛЬНЕ ВИКОРИСТАННЯ Arrow Functions

class Counter {
    constructor() {
        this.count = 0;
    }
    
    // ❌ ПРОБЛЕМА: regular function
    incrementRegular() {
        setTimeout(function() {
            this.count++; // ❌ this = window/undefined
            console.log(this.count);
        }, 100);
    }
    
    // ✅ РІШЕННЯ 1: arrow function
    incrementArrow() {
        setTimeout(() => {
            this.count++; // ✅ this = Counter instance
            console.log(this.count);
        }, 100);
    }
    
    // ✅ РІШЕННЯ 2: bind
    incrementBind() {
        setTimeout(function() {
            this.count++;
            console.log(this.count);
        }.bind(this), 100);
    }
    
    // ✅ РІШЕННЯ 3: зберегти this
    incrementSaved() {
        const self = this; // Старий спосіб (до ES6)
        setTimeout(function() {
            self.count++;
            console.log(self.count);
        }, 100);
    }
}

const counter = new Counter();
// counter.incrementRegular(); // ❌ NaN
counter.incrementArrow();      // ✅ 1
counter.incrementBind();       // ✅ 2
counter.incrementSaved();      // ✅ 3

// ARROW FUNCTIONS В CLASS FIELDS (ES2022)
class ModernCounter {
    count = 0;
    
    // Arrow function як властивість класу
    increment = () => {
        this.count++;
        console.log(this.count);
    }
}

const modern = new ModernCounter();
const incrementFunc = modern.increment;
incrementFunc(); // ✅ 1 - this завжди прив'язаний!

// ═══════════════════════════════════════════════
// 8. ПРІОРИТЕТ ПРАВИЛ THIS
// ═══════════════════════════════════════════════

console.log('--- ПРІОРИТЕТ THIS ---');

/*
ПРІОРИТЕТ (від найвищого до найнижчого):

1️⃣ Arrow function - лексичне this (ігнорує інші правила)
2️⃣ new binding
3️⃣ Explicit binding (call/apply/bind)
4️⃣ Implicit binding (метод об'єкта)
5️⃣ Default binding (глобальний об'єкт або undefined)
*/

function test() {
    console.log(this.value);
}

const obj1 = { value: 'obj1' };
const obj2 = { value: 'obj2' };

// Default binding
// test(); // undefined (strict mode)

// Implicit binding
obj1.test = test;
obj1.test(); // "obj1"

// Explicit binding (вищий пріоритет)
obj1.test.call(obj2); // "obj2" (call > implicit)

// new binding (найвищий пріоритет для regular functions)
const boundTest = test.bind(obj1);
const instance = new boundTest(); // this = новий об'єкт (не obj1!)

// Arrow function (ігнорує всі прив'язування)
const arrowTest = () => {
    console.log(this); // Лексичне this
};

// ═══════════════════════════════════════════════
// 9. THIS В РІЗНИХ КОНТЕКСТАХ
// ═══════════════════════════════════════════════

console.log('--- THIS В РІЗНИХ КОНТЕКСТАХ ---');

// ─────────────────────────────────────────
// 9.1. ГЛОБАЛЬНИЙ КОНТЕКСТ
// ─────────────────────────────────────────

console.log(this); // Window (браузер), global (Node.js)

// ─────────────────────────────────────────
// 9.2. ФУНКЦІЯ
// ─────────────────────────────────────────

function globalFunc() {
    console.log(this); // Window або undefined (strict)
}

// ─────────────────────────────────────────
// 9.3. МЕТОД ОБ'ЄКТА
// ─────────────────────────────────────────

const car = {
    brand: 'Tesla',
    drive() {
        console.log(`Їду на ${this.brand}`);
    }
};

car.drive(); // "Їду на Tesla"

// ─────────────────────────────────────────
// 9.4. CALLBACK FUNCTIONS
// ─────────────────────────────────────────

const user = {
    name: 'Олег',
    hobbies: ['читання', 'спорт'],
    
    showHobbies() {
        // ❌ ПРОБЛЕМА
        this.hobbies.forEach(function(hobby) {
            // console.log(`${this.name} любить ${hobby}`);
            // ❌ this = undefined (втрата контексту)
        });
        
        // ✅ РІШЕННЯ 1: arrow function
        this.hobbies.forEach(hobby => {
            console.log(`${this.name} любить ${hobby}`);
        });
        
        // ✅ РІШЕННЯ 2: thisArg параметр
        this.hobbies.forEach(function(hobby) {
            console.log(`${this.name} любить ${hobby}`);
        }, this); // ← thisArg
    }
};

user.showHobbies();

// ─────────────────────────────────────────
// 9.5. EVENT HANDLERS
// ─────────────────────────────────────────

/*
const button = document.querySelector('#myButton');

// Regular function - this = element
button.addEventListener('click', function() {
    console.log(this); // <button id="myButton">
    this.textContent = 'Натиснуто!';
});

// Arrow function - this = лексичне
button.addEventListener('click', () => {
    console.log(this); // Window або об'єкт, де визначена
    // this.textContent - не працює!
});

// Правильний підхід для методів об'єкта
const widget = {
    count: 0,
    
    init() {
        button.addEventListener('click', this.handleClick.bind(this));
        // або
        button.addEventListener('click', () => this.handleClick());
    },
    
    handleClick() {
        this.count++;
        console.log(`Clicks: ${this.count}`);
    }
};
*/

// ─────────────────────────────────────────
// 9.6. CLASS METHODS
// ─────────────────────────────────────────

class Component {
    constructor(name) {
        this.name = name;
    }
    
    // Regular method
    render() {
        console.log(`Rendering ${this.name}`);
    }
    
    // Arrow function field (автоматичний bind)
    handleClick = () => {
        console.log(`Clicked ${this.name}`);
    }
}

const comp = new Component('MyComponent');

comp.render(); // "Rendering MyComponent"

// Передача методу
const renderFunc = comp.render;
// renderFunc(); // ❌ TypeError: Cannot read property 'name' of undefined

const clickFunc = comp.handleClick;
clickFunc(); // ✅ "Clicked MyComponent" - arrow function зберігає this!

// ═══════════════════════════════════════════════
// 10. ПОШИРЕНІ ПАСТКИ З THIS
// ═══════════════════════════════════════════════

console.log('--- ПОШИРЕНІ ПАСТКИ ---');

// ❌ ПАСТКА 1: Втрата this при присвоєнні
const dog = {
    name: 'Рекс',
    bark() {
        console.log(`${this.name} гавкає!`);
    }
};

dog.bark(); // "Рекс гавкає!"

const barkFunc = dog.bark;
// barkFunc(); // ❌ TypeError (this = undefined)

// ✅ Рішення
const boundBark = dog.bark.bind(dog);
boundBark(); // "Рекс гавкає!"

// ❌ ПАСТКА 2: this в nested functions
const obj3 = {
    value: 42,
    method() {
        console.log(this.value); // 42 ✅
        
        function innerFunc() {
            console.log(this.value); // undefined ❌
        }
        innerFunc();
        
        // ✅ Рішення: arrow function
        const innerArrow = () => {
            console.log(this.value); // 42 ✅
        };
        innerArrow();
    }
};

obj3.method();

// ❌ ПАСТКА 3: this в статичних методах
class MyClass {
    static staticValue = 'static';
    instanceValue = 'instance';
    
    static staticMethod() {
        console.log(this.staticValue);     // "static" ✅
        // console.log(this.instanceValue); // undefined ❌
        // this = MyClass (клас, не екземпляр)
    }
    
    instanceMethod() {
        console.log(this.instanceValue);   // "instance" ✅
        console.log(this.constructor.staticValue); // "static" ✅
    }
}

MyClass.staticMethod();
const instance2 = new MyClass();
instance2.instanceMethod();

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│                   ПРАВИЛА ВИЗНАЧЕННЯ THIS                      │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ 1. Arrow Function (Стрілочна функція)                          │
├────────────────────────────────────────────────────────────────┤
│ const func = () => { console.log(this) }                       │
│ this = лексичне оточення (там, де визначена)                   │
│ ✅ Не має власного this                                        │
│ ❌ Не можна змінити через call/apply/bind                      │
│ ❌ Не можна використовувати як конструктор                     │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ 2. new Binding (Конструктор)                                   │
├────────────────────────────────────────────────────────────────┤
│ const obj = new Person('Олег')                                 │
│ this = новий створений об'єкт                                  │
│ ✅ Найвищий пріоритет (після arrow)                            │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ 3. Explicit Binding (Явне прив'язування)                       │
├────────────────────────────────────────────────────────────────┤
│ func.call(obj)                                                 │
│ func.apply(obj, [args])                                        │
│ const bound = func.bind(obj)                                   │
│ this = переданий об'єкт                                        │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ 4. Implicit Binding (Неявне прив'язування)                     │
├────────────────────────────────────────────────────────────────┤
│ obj.method()                                                   │
│ this = об'єкт, що викликав метод (obj)                         │
│ ⚠️ Легко втратити (при присвоєнні)                            │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ 5. Default Binding (За замовчуванням)                          │
├────────────────────────────────────────────────────────────────┤
│ func()                                                         │
│ this = window (non-strict) або undefined (strict)              │
│ ⚠️ Найнижчий пріоритет                                        │
└────────────────────────────────────────────────────────────────┘

РЕКОМЕНДАЦІЇ:

✅ Використовуйте arrow functions для callbacks
✅ Використовуйте bind() для event handlers
✅ Використовуйте arrow fields в класах для автобінду
✅ Використовуйте strict mode
✅ Розумійте контекст виклику функції

❌ Уникайте складних ланцюжків this
❌ Не змішуйте regular та arrow functions без потреби
❌ Не покладайтеся на implicit binding для callback'ів

EXECUTION CONTEXT vs THIS:

Execution Context - це "коробка", що містить:
- Variable Environment (змінні)
- Lexical Environment (scope)
- this binding

this - це одна з частин Execution Context, що визначає
контекстний об'єкт для виконання коду.

ПРАКТИЧНІ ПОРАДИ:

1. В React компонентах:
   class MyComponent {
       handleClick = () => { ... }  // Arrow field
   }

2. В event listeners:
   element.addEventListener('click', this.handler.bind(this))

3. В async коді:
   setTimeout(() => this.method(), 1000)

4. Завжди використовуйте 'use strict'

5. Console.log(this) для дебагу
*/

console.log('--- КІНЕЦЬ ---');
