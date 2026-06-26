// ============================================
// HOISTING (ПІДНЯТТЯ) В JAVASCRIPT
// ============================================

/*
HOISTING - це механізм JavaScript, при якому оголошення змінних і функцій
переміщуються (піднімаються) на початок їх області видимості під час фази компіляції,
ДО виконання коду.

ВАЖЛИВО: Піднімаються тільки ОГОЛОШЕННЯ, а не ІНІЦІАЛІЗАЦІЯ!
*/

// ═══════════════════════════════════════════════
// 1. HOISTING ФУНКЦІЙ (Function Hoisting)
// ═══════════════════════════════════════════════

console.log('--- FUNCTION HOISTING ---');

// ✅ Це працює! Функція доступна ДО її оголошення
sayHello();

function sayHello() {
    console.log('Привіт!');
}

sayHello(); // Також працює

/*
Пояснення:
Function Declaration (оголошення функції) ПОВНІСТЮ піднімається,
включаючи тіло функції. Тому її можна викликати до оголошення.

Як JavaScript "бачить" цей код:

function sayHello() {         // Піднялось на початок
    console.log('Привіт!');
}

sayHello();                   // Тепер викликається
sayHello();
*/

// ═══════════════════════════════════════════════
// 2. HOISTING VAR (Підняття змінних з var)
// ═══════════════════════════════════════════════

console.log('--- VAR HOISTING ---');

console.log(myVar); // undefined (не помилка!)
var myVar = 'Значення';
console.log(myVar); // "Значення"

/*
Пояснення:
Оголошення var піднімається, але ініціалізація - НІ!

Як JavaScript "бачить" цей код:

var myVar;                    // Оголошення піднялось (undefined)
console.log(myVar);           // undefined
myVar = 'Значення';           // Ініціалізація залишилась на місці
console.log(myVar);           // "Значення"
*/

// Приклад з функцією
function testVarHoisting() {
    console.log(x); // undefined
    var x = 10;
    console.log(x); // 10
}
testVarHoisting();

/*
ВАЖЛИВО:
var піднімається до ФУНКЦІЇ, а не до блоку!
*/

function varScope() {
    if (true) {
        var blockVar = 'Я доступна всюди в функції';
    }
    console.log(blockVar); // Працює! "Я доступна всюди в функції"
}
varScope();

// ═══════════════════════════════════════════════
// 3. HOISTING LET і CONST (Temporal Dead Zone)
// ═══════════════════════════════════════════════

console.log('--- LET/CONST HOISTING ---');

/*
let і const ТАКОЖ піднімаються, але потрапляють в "Temporal Dead Zone" (TDZ)
- зону, де змінна вже існує, але до неї не можна звертатись.
*/

// ❌ Це викличе помилку ReferenceError!
try {
    console.log(myLet); // ReferenceError: Cannot access 'myLet' before initialization
} catch (e) {
    console.log('Помилка:', e.message);
}

let myLet = 'Значення let';
console.log(myLet); // "Значення let"

// Те ж саме з const
try {
    console.log(myConst); // ReferenceError
} catch (e) {
    console.log('Помилка:', e.message);
}

const myConst = 'Значення const';

/*
Temporal Dead Zone (TDZ):
- Від початку блоку до рядка оголошення змінної
- В цій зоні змінна вже "знає" про своє існування
- Але звертання до неї викличе ReferenceError
*/

function demonstrateTDZ() {
    // TDZ для myVariable починається тут ↓
    
    // console.log(myVariable); // ❌ ReferenceError (в TDZ)
    
    let myVariable = 'Привіт'; // TDZ закінчується тут ↑
    
    console.log(myVariable); // ✅ Працює
}
demonstrateTDZ();

// ═══════════════════════════════════════════════
// 4. FUNCTION EXPRESSION (Функціональні вирази)
// ═══════════════════════════════════════════════

console.log('--- FUNCTION EXPRESSION HOISTING ---');

// ❌ Це НЕ працює!
try {
    greet(); // TypeError: greet is not a function
} catch (e) {
    console.log('Помилка:', e.message);
}

var greet = function() {
    console.log('Вітаю!');
};

greet(); // ✅ Працює після оголошення

/*
Пояснення:
Function Expression зберігається в змінній.
Піднімається тільки оголошення змінної (undefined),
а не сама функція.

Як JavaScript "бачить" код:

var greet;                    // Піднялось (undefined)
greet();                      // TypeError: greet is not a function
greet = function() { ... };   // Присвоєння
*/

// З let/const - ще гірше (TDZ):
try {
    welcome(); // ReferenceError
} catch (e) {
    console.log('Помилка:', e.message);
}

const welcome = function() {
    console.log('Ласкаво просимо!');
};

// ═══════════════════════════════════════════════
// 5. ARROW FUNCTIONS (Стрілочні функції)
// ═══════════════════════════════════════════════

console.log('--- ARROW FUNCTION HOISTING ---');

// ❌ Стрілочні функції НЕ піднімаються
try {
    sayHi(); // ReferenceError або TypeError
} catch (e) {
    console.log('Помилка:', e.message);
}

const sayHi = () => {
    console.log('Привіт!');
};

sayHi(); // ✅ Працює після оголошення

/*
Стрілочні функції - це просто скорочений синтаксис function expression,
тому вони поводяться так само (не піднімаються).
*/

// ═══════════════════════════════════════════════
// 6. CLASS HOISTING (Підняття класів)
// ═══════════════════════════════════════════════

console.log('--- CLASS HOISTING ---');

// ❌ Класи НЕ піднімаються (TDZ)
try {
    const person = new Person('Андрій'); // ReferenceError
} catch (e) {
    console.log('Помилка:', e.message);
}

class Person {
    constructor(name) {
        this.name = name;
    }
}

const person = new Person('Андрій'); // ✅ Працює
console.log(person.name);

/*
Класи поводяться як let/const - піднімаються, але в TDZ.
*/

// ═══════════════════════════════════════════════
// 7. ПОРІВНЯННЯ: var vs let/const
// ═══════════════════════════════════════════════

console.log('--- VAR vs LET/CONST ---');

// VAR - Function Scope
function varExample() {
    console.log(x); // undefined (не помилка)
    var x = 5;
    
    if (true) {
        var x = 10; // Та сама змінна!
        console.log(x); // 10
    }
    
    console.log(x); // 10 (змінилась!)
}
varExample();

// LET/CONST - Block Scope
function letExample() {
    // console.log(x); // ❌ ReferenceError (TDZ)
    let x = 5;
    
    if (true) {
        let x = 10; // Інша змінна (в іншому блоці)
        console.log(x); // 10
    }
    
    console.log(x); // 5 (не змінилась!)
}
letExample();

// ═══════════════════════════════════════════════
// 8. ПРАКТИЧНІ ПРИКЛАДИ
// ═══════════════════════════════════════════════

console.log('--- ПРАКТИЧНІ ПРИКЛАДИ ---');

// Приклад 1: Проблема з var в циклі
console.log('Проблема з var:');
for (var i = 0; i < 3; i++) {
    setTimeout(function() {
        console.log('var i =', i); // 3, 3, 3 (не 0, 1, 2!)
    }, 100);
}

// Рішення з let
console.log('Рішення з let:');
for (let j = 0; j < 3; j++) {
    setTimeout(function() {
        console.log('let j =', j); // 0, 1, 2 (як очікується!)
    }, 200);
}

// Приклад 2: Повторне оголошення
var name1 = 'Олег';
var name1 = 'Марія'; // ✅ var дозволяє повторне оголошення
console.log(name1); // "Марія"

let name2 = 'Олег';
// let name2 = 'Марія'; // ❌ SyntaxError: Identifier 'name2' has already been declared

// Приклад 3: Hoisting в глобальній області
console.log(globalVar); // undefined
var globalVar = 'Глобальна';

// console.log(globalLet); // ❌ ReferenceError
let globalLet = 'Глобальна let';

// ═══════════════════════════════════════════════
// 9. НАЙКРАЩІ ПРАКТИКИ
// ═══════════════════════════════════════════════

/*
✅ РЕКОМЕНДАЦІЇ:

1. Використовуйте const за замовчуванням
   - Якщо значення не змінюватиметься
   
2. Використовуйте let, якщо потрібна переприсвоєння
   - Наприклад, лічильники в циклах
   
3. УНИКАЙТЕ var
   - Function scope може призвести до помилок
   - Hoisting behavior менш передбачуваний
   
4. Оголошуйте змінні на ПОЧАТКУ scope
   - Хоча let/const не піднімаються так само як var,
     краще оголошувати їх на початку для читабельності
   
5. Використовуйте Function Declaration для іменованих функцій
   - Які потрібні в різних місцях файлу
   
6. Використовуйте Function Expression/Arrow для колбеків
   - const myFunc = () => { ... }

❌ АНТИПАТЕРНИ:

1. Використання змінної до оголошення
2. Використання var в сучасному коді
3. Повторне оголошення змінних
4. Змішування var і let/const в одному scope
*/

// ═══════════════════════════════════════════════
// 10. ТЕСТОВІ ПРИКЛАДИ
// ═══════════════════════════════════════════════

console.log('--- ТЕСТОВІ ПРИКЛАДИ ---');

// Тест 1: Що виведе цей код?
console.log(test1); // undefined
var test1 = 'Привіт';
console.log(test1); // "Привіт"

// Тест 2: Що виведе цей код?
test2(); // "Функція працює!"
function test2() {
    console.log('Функція працює!');
}

// Тест 3: Чи працюватиме цей код?
try {
    test3(); // TypeError: test3 is not a function
} catch (e) {
    console.log('Тест 3 помилка:', e.message);
}
var test3 = function() {
    console.log('Це не спрацює');
};

// Тест 4: Що станеться тут?
try {
    console.log(test4); // ReferenceError
} catch (e) {
    console.log('Тест 4 помилка:', e.message);
}
let test4 = 'Значення';

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
HOISTING - ключові моменти:

┌─────────────────┬──────────────┬────────────────┬─────────────┐
│ Тип             │ Піднімається │ Ініціалізація  │ TDZ         │
├─────────────────┼──────────────┼────────────────┼─────────────┤
│ var             │ ✅ Так       │ undefined      │ ❌ Ні       │
│ let             │ ✅ Так       │ не доступна    │ ✅ Так      │
│ const           │ ✅ Так       │ не доступна    │ ✅ Так      │
│ function        │ ✅ Так       │ повністю       │ ❌ Ні       │
│ function expr.  │ як змінна    │ як змінна      │ як змінна   │
│ arrow function  │ як змінна    │ як змінна      │ як змінна   │
│ class           │ ✅ Так       │ не доступна    │ ✅ Так      │
└─────────────────┴──────────────┴────────────────┴─────────────┘

ПРАВИЛА:
1. var - піднімається з undefined, function scope
2. let/const - піднімаються в TDZ, block scope
3. function declaration - піднімається повністю
4. function expression - як змінна
5. class - як let/const

ВИКОРИСТОВУЙТЕ:
✅ const - за замовчуванням
✅ let - якщо потрібна зміна
❌ var - НЕ використовуйте
*/

console.log('--- КІНЕЦЬ ---');
