// ============================================
// SCOPE (ОБЛАСТЬ ВИДИМОСТІ) В JAVASCRIPT
// ============================================

/*
SCOPE (Область видимості) - це контекст, в якому змінні та функції є доступними.
Scope визначає, де ви можете звертатися до змінної або функції в коді.

В JavaScript є 4 типи scope:
1. Global Scope (Глобальна область)
2. Function Scope (Область функції)
3. Block Scope (Блокова область)
4. Module Scope (Модульна область)
*/

// ═══════════════════════════════════════════════
// 1. GLOBAL SCOPE (Глобальна область)
// ═══════════════════════════════════════════════

console.log('--- GLOBAL SCOPE ---');

// Змінні, оголошені поза будь-якою функцією або блоком
var globalVar = 'Я глобальна (var)';
let globalLet = 'Я глобальна (let)';
const globalConst = 'Я глобальна (const)';

function testGlobal() {
    console.log(globalVar);   // Доступна
    console.log(globalLet);   // Доступна
    console.log(globalConst); // Доступна
}
testGlobal();

// ВАЖЛИВО: var в глобальній області стає властивістю window (в браузері)
var windowProp = 'Я в window';
// console.log(window.windowProp); // "Я в window" (в браузері)

// let і const НЕ стають властивостями window
let notInWindow = 'Мене немає в window';
// console.log(window.notInWindow); // undefined (в браузері)

/*
ПРОБЛЕМИ ГЛОБАЛЬНОЇ ОБЛАСТІ:
- Забруднення глобального простору імен
- Конфлікти імен між різними скриптами
- Важко відстежувати, де змінна використовується
*/

// ═══════════════════════════════════════════════
// 2. FUNCTION SCOPE (Область функції)
// ═══════════════════════════════════════════════

console.log('--- FUNCTION SCOPE ---');

function myFunction() {
    var functionVar = 'Я всередині функції';
    let functionLet = 'Я теж всередині';
    const functionConst = 'І я';
    
    console.log(functionVar);   // ✅ Працює
    console.log(functionLet);   // ✅ Працює
    console.log(functionConst); // ✅ Працює
}

myFunction();

// Спроба доступу ззовні
try {
    console.log(functionVar); // ❌ ReferenceError
} catch (e) {
    console.log('Помилка:', e.message);
}

/*
Змінні, оголошені всередині функції, доступні ТІЛЬКИ всередині цієї функції.
Це стосується var, let та const.
*/

// Вкладені функції мають доступ до змінних зовнішньої функції
function outer() {
    var outerVar = 'Зовнішня';
    
    function inner() {
        console.log(outerVar); // ✅ Доступна! "Зовнішня"
        var innerVar = 'Внутрішня';
    }
    
    inner();
    
    try {
        console.log(innerVar); // ❌ ReferenceError
    } catch (e) {
        console.log('innerVar недоступна ззовні');
    }
}
outer();

// ═══════════════════════════════════════════════
// 3. BLOCK SCOPE (Блокова область)
// ═══════════════════════════════════════════════

console.log('--- BLOCK SCOPE ---');

/*
Блок - це код між фігурними дужками { }
let і const мають блокову область видимості
var НЕ має блокової області видимості
*/

// Приклад з if
if (true) {
    var varInBlock = 'var - НЕ блокова';
    let letInBlock = 'let - блокова';
    const constInBlock = 'const - блокова';
    
    console.log(varInBlock);   // ✅ Працює
    console.log(letInBlock);   // ✅ Працює
    console.log(constInBlock); // ✅ Працює
}

console.log(varInBlock); // ✅ Доступна (var ігнорує блок!)

try {
    console.log(letInBlock); // ❌ ReferenceError
} catch (e) {
    console.log('letInBlock недоступна');
}

try {
    console.log(constInBlock); // ❌ ReferenceError
} catch (e) {
    console.log('constInBlock недоступна');
}

// Приклад з циклом for
for (let i = 0; i < 3; i++) {
    console.log('let i всередині:', i); // 0, 1, 2
}

try {
    console.log(i); // ❌ ReferenceError (let має блокову область)
} catch (e) {
    console.log('i недоступна поза циклом');
}

// З var - інша історія
for (var j = 0; j < 3; j++) {
    // var ігнорує блок
}
console.log('var j зовні:', j); // 3 (доступна!)

// ═══════════════════════════════════════════════
// 4. LEXICAL SCOPE (Лексична область видимості)
// ═══════════════════════════════════════════════

console.log('--- LEXICAL SCOPE ---');

/*
LEXICAL SCOPE означає, що область видимості визначається місцем,
де функція ОГОЛОШЕНА, а не де вона ВИКЛИКАНА.

Це основа для замикань (closures).
*/

var name = 'Глобальне ім\'я';

function outer1() {
    var name = 'Зовнішнє ім\'я';
    
    function inner1() {
        console.log(name); // "Зовнішнє ім'я" (лексичний scope!)
    }
    
    return inner1;
}

var myFunc = outer1();
myFunc(); // "Зовнішнє ім'я" (не "Глобальне ім'я")

/*
Хоча myFunc викликається в глобальній області,
вона "пам'ятає" своє лексичне оточення (де була оголошена).
*/

// ═══════════════════════════════════════════════
// 5. SCOPE CHAIN (Ланцюжок областей видимості)
// ═══════════════════════════════════════════════

console.log('--- SCOPE CHAIN ---');

var global = 'глобальна';

function level1() {
    var level1Var = 'рівень 1';
    
    function level2() {
        var level2Var = 'рівень 2';
        
        function level3() {
            var level3Var = 'рівень 3';
            
            // Доступ до всіх рівнів через scope chain
            console.log(level3Var); // "рівень 3" (власна)
            console.log(level2Var); // "рівень 2" (батьківська)
            console.log(level1Var); // "рівень 1" (дідівська)
            console.log(global);    // "глобальна" (прадідівська)
        }
        
        level3();
    }
    
    level2();
}

level1();

/*
SCOPE CHAIN - JavaScript шукає змінну в такому порядку:
1. У власній області (level3)
2. У батьківській області (level2)
3. У дідівській області (level1)
4. У глобальній області
5. Якщо не знайдено - ReferenceError
*/

// ═══════════════════════════════════════════════
// 6. LEXICAL ENVIRONMENT (Лексичне оточення)
// ═══════════════════════════════════════════════

console.log('--- LEXICAL ENVIRONMENT ---');

/*
LEXICAL ENVIRONMENT - це внутрішня структура JavaScript,
яка зберігає всі локальні змінні як властивості та посилання
на зовнішнє лексичне оточення.

Кожна функція, блок коду та скрипт мають своє Lexical Environment.

Lexical Environment складається з двох частин:
1. Environment Record - об'єкт, який зберігає всі локальні змінні
2. Outer Lexical Environment - посилання на зовнішнє оточення
*/

// Приклад:
function makeCounter() {
    let count = 0; // Зберігається в Environment Record
    
    return function() {
        count++; // Доступ через scope chain
        return count;
    };
}

let counter1 = makeCounter();
let counter2 = makeCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter1()); // 3

console.log(counter2()); // 1 (окреме Environment Record!)
console.log(counter2()); // 2

/*
Кожен виклик makeCounter() створює НОВЕ Lexical Environment
з власним Environment Record, де зберігається count.

counter1 і counter2 мають різні Environment Records,
тому їхні count незалежні.
*/

// ═══════════════════════════════════════════════
// 7. CLOSURE (Замикання)
// ═══════════════════════════════════════════════

console.log('--- CLOSURE ---');

/*
CLOSURE (Замикання) - це функція, яка "запам'ятовує" своє лексичне оточення,
навіть коли виконується поза ним.

Всі функції в JavaScript - це замикання!
*/

function createGreeting(greeting) {
    // greeting зберігається в Lexical Environment
    
    return function(name) {
        console.log(`${greeting}, ${name}!`);
    };
}

let sayHello = createGreeting('Привіт');
let sayHi = createGreeting('Вітаю');

sayHello('Олег');  // "Привіт, Олег!"
sayHi('Марія');    // "Вітаю, Марія!"
sayHello('Анна');  // "Привіт, Анна!" (greeting все ще "Привіт")

/*
Кожен виклик createGreeting створює нову функцію
з власним Lexical Environment, де зберігається greeting.
*/

// Практичний приклад: Приватні змінні
function createBankAccount(initialBalance) {
    let balance = initialBalance; // Приватна змінна
    
    return {
        deposit(amount) {
            balance += amount;
            console.log(`Поповнено: ${amount}. Баланс: ${balance}`);
        },
        
        withdraw(amount) {
            if (amount > balance) {
                console.log('Недостатньо коштів!');
            } else {
                balance -= amount;
                console.log(`Знято: ${amount}. Баланс: ${balance}`);
            }
        },
        
        getBalance() {
            return balance;
        }
    };
}

let myAccount = createBankAccount(1000);
myAccount.deposit(500);   // Поповнено: 500. Баланс: 1500
myAccount.withdraw(300);  // Знято: 300. Баланс: 1200
console.log(myAccount.getBalance()); // 1200

// НЕ можна напряму змінити balance
// myAccount.balance - undefined (приватна!)

// ═══════════════════════════════════════════════
// 8. SHADOWING (Затінення змінних)
// ═══════════════════════════════════════════════

console.log('--- VARIABLE SHADOWING ---');

/*
SHADOWING - коли внутрішня змінна "затіняє" (перекриває)
зовнішню змінну з таким же ім'ям.
*/

let message = 'Зовнішнє повідомлення';

function showMessage() {
    let message = 'Внутрішнє повідомлення'; // Затіняє зовнішню
    console.log(message); // "Внутрішнє повідомлення"
}

showMessage();
console.log(message); // "Зовнішнє повідомлення" (не змінилось)

// Затінення в блоках
let x = 10;
console.log('Зовні блоку:', x); // 10

if (true) {
    let x = 20; // Інша змінна (затіняє)
    console.log('В блоці:', x); // 20
}

console.log('Після блоку:', x); // 10

// З var - не затіняє в блоках!
var y = 10;
console.log('Зовні блоку (var):', y); // 10

if (true) {
    var y = 20; // ТА САМА змінна (не затіняє!)
    console.log('В блоці (var):', y); // 20
}

console.log('Після блоку (var):', y); // 20 (змінилась!)

// ═══════════════════════════════════════════════
// 9. ПРАКТИЧНІ ПРИКЛАДИ З ЗАМИКАННЯМИ
// ═══════════════════════════════════════════════

console.log('--- ПРАКТИЧНІ ПРИКЛАДИ ---');

// ❌ ПРОБЛЕМА: Класична помилка з var в циклі
console.log('Проблема з var:');
var funcs = [];

for (var i = 0; i < 3; i++) {
    funcs.push(function() {
        console.log('var i =', i);
    });
}

funcs[0](); // 3 (не 0!)
funcs[1](); // 3 (не 1!)
funcs[2](); // 3 (не 2!)

/*
Чому? Всі функції "дивляться" на ТУ САМУ змінну i,
яка після циклу дорівнює 3.
*/

// ✅ РІШЕННЯ 1: Використати let
console.log('Рішення з let:');
var funcs2 = [];

for (let j = 0; j < 3; j++) {
    funcs2.push(function() {
        console.log('let j =', j);
    });
}

funcs2[0](); // 0 ✅
funcs2[1](); // 1 ✅
funcs2[2](); // 2 ✅

/*
let створює НОВУ змінну для кожної ітерації циклу.
Кожна функція отримує свою власну копію j.
*/

// ✅ РІШЕННЯ 2: IIFE (Immediately Invoked Function Expression)
console.log('Рішення з IIFE:');
var funcs3 = [];

for (var k = 0; k < 3; k++) {
    (function(index) {
        funcs3.push(function() {
            console.log('IIFE index =', index);
        });
    })(k); // Передаємо k як аргумент
}

funcs3[0](); // 0 ✅
funcs3[1](); // 1 ✅
funcs3[2](); // 2 ✅

// ═══════════════════════════════════════════════
// 10. MODULE PATTERN (Модульний патерн)
// ═══════════════════════════════════════════════

console.log('--- MODULE PATTERN ---');

/*
Module Pattern використовує замикання для створення
приватних та публічних методів/властивостей.
*/

const Calculator = (function() {
    // Приватні змінні
    let result = 0;
    
    // Приватна функція
    function log(operation, value) {
        console.log(`${operation}: ${value}. Результат: ${result}`);
    }
    
    // Публічний API
    return {
        add(num) {
            result += num;
            log('Додано', num);
            return this; // Для chaining
        },
        
        subtract(num) {
            result -= num;
            log('Віднято', num);
            return this;
        },
        
        multiply(num) {
            result *= num;
            log('Помножено на', num);
            return this;
        },
        
        getResult() {
            return result;
        },
        
        reset() {
            result = 0;
            console.log('Скинуто до 0');
            return this;
        }
    };
})();

// Використання
Calculator.add(10).multiply(2).subtract(5);
console.log('Фінальний результат:', Calculator.getResult()); // 15

// НЕ можемо доступитись до приватних змінних
// console.log(Calculator.result); // undefined
// Calculator.log(); // undefined

// ═══════════════════════════════════════════════
// 11. GARBAGE COLLECTION ТА CLOSURE
// ═══════════════════════════════════════════════

console.log('--- GARBAGE COLLECTION ---');

/*
Lexical Environment зберігається в пам'яті, доки є посилання на функції,
які його використовують.

Це може призвести до витоку пам'яті, якщо не обережно.
*/

function heavyFunction() {
    let bigData = new Array(1000000).fill('Багато даних'); // Займає багато пам'яті
    
    return function() {
        // Якщо не використовуємо bigData, вона все одно зберігається!
        console.log('Функція викликана');
    };
}

let myFunc2 = heavyFunction();
// bigData все ще в пам'яті, хоча не використовується!

// ✅ РІШЕННЯ: Не зберігайте непотрібні дані в замиканнях
function betterFunction() {
    let bigData = new Array(1000000).fill('Багато даних');
    let smallData = bigData.length; // Зберігаємо тільки те, що потрібно
    bigData = null; // Звільняємо пам'ять
    
    return function() {
        console.log('Розмір даних був:', smallData);
    };
}

let myFunc3 = betterFunction();
// bigData звільнена, в пам'яті тільки smallData

// ═══════════════════════════════════════════════
// 12. НАЙКРАЩІ ПРАКТИКИ
// ═══════════════════════════════════════════════

/*
✅ РЕКОМЕНДАЦІЇ:

1. Використовуйте const/let замість var
   - Блокова область видимості більш передбачувана
   
2. Мінімізуйте глобальні змінні
   - Використовуйте модулі або IIFE
   
3. Використовуйте замикання для інкапсуляції
   - Створюйте приватні змінні та методи
   
4. Розумійте scope chain
   - Знайте, де шукається змінна
   
5. Уникайте затінення змінних
   - Використовуйте різні імена для різних змінних
   
6. Обережно з замиканнями в циклах
   - Використовуйте let або IIFE
   
7. Звільняйте пам'ять
   - Не зберігайте в замиканнях зайві дані

❌ АНТИПАТЕРНИ:

1. Забруднення глобального scope
2. Використання var в циклах
3. Створення замикань без необхідності
4. Затінення важливих системних змінних
*/

// ═══════════════════════════════════════════════
// 13. ТЕСТОВІ ПРИКЛАДИ
// ═══════════════════════════════════════════════

console.log('--- ТЕСТОВІ ПРИКЛАДИ ---');

// Тест 1: Що виведе?
function test1() {
    var a = 1;
    
    function inner() {
        console.log(a); // 1
        var a = 2;
        console.log(a); // 2
    }
    
    inner();
    console.log(a); // 1
}
test1();

// Тест 2: Що виведе?
var test2Var = 'global';

function test2() {
    console.log(test2Var); // undefined (hoisting!)
    var test2Var = 'local';
    console.log(test2Var); // "local"
}
test2();

// Тест 3: Closure counter
function createCounter() {
    let count = 0;
    
    return {
        increment() { return ++count; },
        decrement() { return --count; },
        get() { return count; }
    };
}

let counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
console.log(counter.get());       // 1

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
SCOPE ТА LEXICAL ENVIRONMENT - ключові концепції:

┌─────────────────────┬──────────────┬───────────────────┐
│ Тип Scope           │ Ключове слово│ Видима в          │
├─────────────────────┼──────────────┼───────────────────┤
│ Global Scope        │ var/let/const│ Всюди             │
│ Function Scope      │ var/let/const│ В функції         │
│ Block Scope         │ let/const    │ В блоці { }       │
│ Module Scope        │ import/export│ В модулі          │
└─────────────────────┴──────────────┴───────────────────┘

LEXICAL ENVIRONMENT:
- Environment Record - зберігає змінні
- Outer Reference - посилання на зовнішнє оточення
- Scope Chain - ланцюжок пошуку змінних

CLOSURE:
- Функція + її Lexical Environment
- Доступ до зовнішніх змінних
- Основа для приватних даних

ВИКОРИСТОВУЙТЕ:
✅ let/const для блокової області
✅ Замикання для інкапсуляції
✅ Module Pattern для організації коду
❌ Уникайте var та глобальних змінних
*/

console.log('--- КІНЕЦЬ ---');
