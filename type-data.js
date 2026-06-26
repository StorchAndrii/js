// ============================================
// ТИПИ ДАНИХ В JAVASCRIPT ТА ПАМ'ЯТЬ
// ============================================

/*
В JavaScript є 8 типів даних:

7 ПРИМІТИВНИХ (Primitive):
1. Number (число)
2. String (рядок)
3. Boolean (логічний)
4. Undefined (невизначений)
5. Null (порожній)
6. Symbol (символ) - ES6
7. BigInt (велике ціле число) - ES2020

1 ОБ'ЄКТНИЙ (Object):
8. Object (об'єкт) - включає Array, Function, Date, Map, Set, тощо

КЛЮЧОВА ВІДМІННІСТЬ:
- Примітиви → зберігаються в STACK (стек)
- Об'єкти → зберігаються в HEAP (купа), в стеку зберігається посилання
*/

// ═══════════════════════════════════════════════
// 1. ПАМ'ЯТЬ: STACK vs HEAP
// ═══════════════════════════════════════════════

console.log('--- STACK vs HEAP ---');

/*
STACK (СТЕК) - швидка пам'ять з обмеженим розміром
├─ Зберігаються примітивні значення
├─ Зберігаються посилання на об'єкти
├─ LIFO (Last In First Out) - останній прийшов, перший вийшов
├─ Автоматичне управління (створення/видалення при виклику функцій)
└─ Швидкий доступ

HEAP (КУПА) - повільніша пам'ять з великим розміром
├─ Зберігаються об'єкти (Object, Array, Function...)
├─ Динамічне виділення пам'яті
├─ Garbage Collector (збирач сміття) керує очищенням
└─ Повільніший доступ

┌─────────────────────────────────────────────────────────────┐
│                    ВІЗУАЛІЗАЦІЯ ПАМ'ЯТІ                     │
└─────────────────────────────────────────────────────────────┘

STACK (Стек)                    HEAP (Купа)
┌────────────────┐               ┌──────────────────────────┐
│ num = 42       │               │                          │
├────────────────┤               │  ┌───────────────────┐   │
│ str = "Hi"     │               │  │ {                 │   │
├────────────────┤      ┌───────┼─→│   name: "Олег",   │   │
│ obj → [ref]    │──────┘        │  │   age: 25         │   │
├────────────────┤               │  │ }                 │   │
│ arr → [ref]    │──────┐        │  └───────────────────┘   │
└────────────────┘      │        │                          │
                        │        │  ┌───────────────────┐   │
                        └───────┼─→│ [1, 2, 3, 4, 5]   │   │
                                 │  └───────────────────┘   │
                                 └──────────────────────────┘

ПРИМІТИВИ → прямо в Stack
ОБ'ЄКТИ → в Heap, посилання в Stack
*/

// ПРИКЛАД: Примітиви в Stack
let number = 42;        // Stack: number = 42
let string = "Hello";   // Stack: string = "Hello"
let bool = true;        // Stack: bool = true

// ПРИКЛАД: Об'єкти в Heap
let obj = { x: 10 };    // Stack: obj = [0x001]  →  Heap: { x: 10 } за адресою 0x001
let arr = [1, 2, 3];    // Stack: arr = [0x002]  →  Heap: [1, 2, 3] за адресою 0x002

// ═══════════════════════════════════════════════
// 2. ПРИМІТИВНІ ТИПИ
// ═══════════════════════════════════════════════

console.log('--- ПРИМІТИВНІ ТИПИ ---');

// ─────────────────────────────────────────
// 2.1. NUMBER (ЧИСЛО)
// ─────────────────────────────────────────

/*
NUMBER - 64-бітне число з плаваючою точкою (IEEE 754)
Діапазон: -(2^53 - 1) до (2^53 - 1)
*/

let integer = 42;                    // Ціле число
let float = 3.14;                    // Дробове число
let negative = -100;                 // Від'ємне число
let scientific = 1e6;                // Наукова нотація: 1,000,000
let binary = 0b1010;                 // Двійкове: 10
let octal = 0o12;                    // Вісімкове: 10
let hex = 0xFF;                      // Шістнадцяткове: 255

// Спеціальні числові значення
let infinity = Infinity;             // Безкінечність
let negInfinity = -Infinity;         // Мінус безкінечність
let notANumber = NaN;                // Not a Number (не число)

console.log(1 / 0);                  // Infinity
console.log(-1 / 0);                 // -Infinity
console.log("abc" / 2);              // NaN

// Перевірка NaN
console.log(isNaN(NaN));             // true
console.log(Number.isNaN(NaN));      // true (кращий спосіб)
console.log(Number.isNaN("abc"));    // false (не NaN, а рядок)

// Безпечні межі чисел
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991 (2^53 - 1)
console.log(Number.MIN_SAFE_INTEGER); // -9007199254740991

// Точність чисел з плаваючою точкою
console.log(0.1 + 0.2);              // 0.30000000000000004 ❗ Не 0.3
console.log(0.1 + 0.2 === 0.3);      // false ❗

// Рішення: округлення або використання бібліотек
console.log((0.1 + 0.2).toFixed(2)); // "0.30"
console.log(Math.round((0.1 + 0.2) * 100) / 100); // 0.3

/*
ПАМ'ЯТЬ ДЛЯ NUMBER:
Stack: 8 байтів (64 біта) для кожного числа
*/

// ─────────────────────────────────────────
// 2.2. STRING (РЯДОК)
// ─────────────────────────────────────────

/*
STRING - послідовність символів Unicode (UTF-16)
Незмінний (immutable) тип
*/

let singleQuote = 'Привіт';          // Одинарні лапки
let doubleQuote = "Світ";            // Подвійні лапки
let backtick = `Шаблон`;             // Зворотні лапки (template literals)

// Template literals (ES6)
let name = "Олег";
let age = 25;
let message = `Мене звати ${name}, мені ${age} років`; // Інтерполяція
console.log(message); // "Мене звати Олег, мені 25 років"

// Багаторядкові рядки
let multiline = `Перший рядок
Другий рядок
Третій рядок`;

// Екранування символів
let escaped = 'Це\'s рядок з "лапками"';
let newLine = "Рядок 1\nРядок 2";    // \n - новий рядок
let tab = "Колонка1\tКолонка2";      // \t - табуляція

// Незмінність рядків
let str = "Hello";
str[0] = "h";          // ❌ Не працює! Рядки незмінні
console.log(str);      // "Hello" (не змінився)

// Щоб "змінити" - потрібно створити новий рядок
str = "h" + str.slice(1); // "hello"

/*
ПАМ'ЯТЬ ДЛЯ STRING:
Stack: посилання на рядок
Heap: фактичні символи (або string pool для літералів)

String Interning (пул рядків):
Однакові рядкові літерали можуть ділити одну область пам'яті
*/

let str1 = "test";
let str2 = "test";
// str1 та str2 можуть вказувати на одну область пам'яті (оптимізація)

// ─────────────────────────────────────────
// 2.3. BOOLEAN (ЛОГІЧНИЙ)
// ─────────────────────────────────────────

/*
BOOLEAN - true або false
*/

let isActive = true;
let isDeleted = false;

// Boolean контекст - truthy/falsy значення
/*
FALSY значення (перетворюються в false):
- false
- 0, -0
- "" (порожній рядок)
- null
- undefined
- NaN

ВСЕ ІНШЕ - TRUTHY (перетворюється в true)
*/

// Приклади falsy
console.log(Boolean(false));    // false
console.log(Boolean(0));        // false
console.log(Boolean(""));       // false
console.log(Boolean(null));     // false
console.log(Boolean(undefined));// false
console.log(Boolean(NaN));      // false

// Приклади truthy
console.log(Boolean(true));     // true
console.log(Boolean(1));        // true
console.log(Boolean("Hi"));     // true
console.log(Boolean([]));       // true ❗ Порожній масив - truthy
console.log(Boolean({}));       // true ❗ Порожній об'єкт - truthy
console.log(Boolean("0"));      // true ❗ Рядок "0" - truthy

// Використання в умовах
let value = "test";
if (value) {              // Перевіряється truthy/falsy
    console.log("Truthy!");
}

/*
ПАМ'ЯТЬ ДЛЯ BOOLEAN:
Stack: 1 біт (але виділяється мінімум 1 байт)
*/

// ─────────────────────────────────────────
// 2.4. UNDEFINED (НЕВИЗНАЧЕНИЙ)
// ─────────────────────────────────────────

/*
UNDEFINED - змінна оголошена, але не ініціалізована
*/

let notInitialized;
console.log(notInitialized); // undefined

// Функція без return
function noReturn() {
    // нічого не повертає
}
console.log(noReturn());     // undefined

// Відсутня властивість об'єкта
let obj1 = { name: "Олег" };
console.log(obj1.age);       // undefined

// Явне присвоєння undefined
let explicitly = undefined;  // Можливо, але рідко потрібно

/*
ПАМ'ЯТЬ ДЛЯ UNDEFINED:
Спеціальне значення, не займає додаткової пам'яті
*/

// ─────────────────────────────────────────
// 2.5. NULL (ПОРОЖНІЙ)
// ─────────────────────────────────────────

/*
NULL - навмисна відсутність значення
Використовується для позначення "порожнього" або "відсутнього" об'єкта
*/

let empty = null;            // Навмисно "нічого"
let user = null;             // Користувач не залогінений

// null vs undefined
console.log(typeof null);      // "object" ❗ Історична помилка JS
console.log(typeof undefined); // "undefined"

// Порівняння
console.log(null == undefined);  // true (нестроге порівняння)
console.log(null === undefined); // false (строге порівняння)

/*
ПАМ'ЯТЬ ДЛЯ NULL:
Спеціальне значення (як і undefined)
*/

// ─────────────────────────────────────────
// 2.6. SYMBOL (СИМВОЛ) - ES6
// ─────────────────────────────────────────

/*
SYMBOL - унікальний та незмінний ідентифікатор
Використовується для унікальних ключів властивостей об'єктів
*/

let sym1 = Symbol();
let sym2 = Symbol();
console.log(sym1 === sym2);  // false ❗ Кожен Symbol унікальний

// Symbol з описом
let sym3 = Symbol("mySymbol");
let sym4 = Symbol("mySymbol");
console.log(sym3 === sym4);  // false ❗ Навіть з однаковим описом

// Використання як ключ об'єкта
let id = Symbol("id");
let person = {
    name: "Олег",
    [id]: 123           // Symbol як ключ
};

console.log(person[id]);     // 123
console.log(person.id);      // undefined (Symbol не доступний через крапку)

// Symbols не ітеруються
console.log(Object.keys(person));        // ["name"] - без Symbol
console.log(Object.getOwnPropertySymbols(person)); // [Symbol(id)]

// Глобальні Symbols (Symbol Registry)
let globalSym1 = Symbol.for("app.id");   // Створює або знаходить
let globalSym2 = Symbol.for("app.id");   // Повертає існуючий
console.log(globalSym1 === globalSym2);  // true ✅

/*
ПАМ'ЯТЬ ДЛЯ SYMBOL:
Stack: посилання
Heap: дані символу
*/

// ─────────────────────────────────────────
// 2.7. BIGINT (ВЕЛИКЕ ЦІЛЕ ЧИСЛО) - ES2020
// ─────────────────────────────────────────

/*
BIGINT - цілі числа довільної довжини
Для роботи з числами більшими за Number.MAX_SAFE_INTEGER
*/

// Створення BigInt
let bigInt1 = 1234567890123456789012345678901234567890n; // Додати 'n'
let bigInt2 = BigInt("9007199254740991999999999999");     // Через конструктор

// Операції з BigInt
let sum = 10n + 20n;             // 30n
let product = 5n * 3n;           // 15n
let power = 2n ** 100n;          // Дуже велике число

console.log(bigInt1);

// ❌ Не можна змішувати BigInt і Number
// console.log(10n + 5);        // TypeError!

// ✅ Потрібно привести до одного типу
console.log(10n + BigInt(5));   // 15n
console.log(Number(10n) + 5);   // 15

// Порівняння
console.log(10n === 10);        // false (різні типи)
console.log(10n == 10);         // true (приведення типу)
console.log(10n > 5);           // true ✅ Порівняння працює

/*
ПАМ'ЯТЬ ДЛЯ BIGINT:
Динамічне виділення залежно від розміру числа
Більше пам'яті, ніж Number
*/

// ═══════════════════════════════════════════════
// 3. ОБ'ЄКТНИЙ ТИП (REFERENCE TYPE)
// ═══════════════════════════════════════════════

console.log('--- ОБ\'ЄКТНІ ТИПИ ---');

/*
OBJECT - колекція властивостей (пари ключ-значення)
Ключ - рядок або Symbol
Значення - будь-який тип
*/

// Різні способи створення об'єктів
let obj2 = {};                           // Літерал об'єкта
let obj3 = new Object();                 // Конструктор (рідко використовується)
let obj4 = Object.create(null);          // Об'єкт без прototипу

// Властивості об'єкта
let person1 = {
    name: "Олег",                        // Властивість
    age: 25,
    "full name": "Олег Петренко",        // Ключ з пробілом (рідко)
    sayHi() {                            // Метод (скорочений синтаксис)
        console.log(`Привіт, я ${this.name}`);
    }
};

// Доступ до властивостей
console.log(person1.name);               // "Олег" (крапка)
console.log(person1["age"]);             // 25 (дужки)
console.log(person1["full name"]);       // "Олег Петренко" (тільки дужки)

// Додавання/зміна властивостей
person1.email = "oleg@example.com";      // Додати
person1.age = 26;                        // Змінити

// Видалення властивості
delete person1.email;

// ─────────────────────────────────────────
// ARRAY (МАСИВ) - спеціальний тип об'єкта
// ─────────────────────────────────────────

let array1 = [1, 2, 3, 4, 5];            // Літерал масиву
let array2 = new Array(1, 2, 3);         // Конструктор
let mixed = [1, "text", true, null, {}]; // Різні типи

console.log(typeof array1);              // "object" ❗ Не "array"
console.log(Array.isArray(array1));      // true ✅ Перевірка масиву

/*
Масив - це об'єкт з числовими індексами та спеціальними методами
*/

// ─────────────────────────────────────────
// FUNCTION (ФУНКЦІЯ) - спеціальний тип об'єкта
// ─────────────────────────────────────────

function greet(name) {
    return `Привіт, ${name}!`;
}

let greetArrow = (name) => `Привіт, ${name}!`; // Стрілочна функція

console.log(typeof greet);               // "function"
console.log(greet instanceof Object);    // true - функція є об'єктом

// Функція - це об'єкт, може мати властивості
greet.description = "Функція привітання";
console.log(greet.description);          // "Функція привітання"

/*
ПАМ'ЯТЬ ДЛЯ ОБ'ЄКТІВ:

Stack: посилання (адреса в Heap)
Heap: фактичні дані об'єкта

Приклад:
let obj = { x: 10, y: 20 };

Stack:                  Heap:
┌───────────────┐      ┌──────────────────┐
│ obj → 0x1000  │─────→│ 0x1000:          │
└───────────────┘      │ {                │
                       │   x: 10,         │
                       │   y: 20          │
                       │ }                │
                       └──────────────────┘
*/

// ═══════════════════════════════════════════════
// 4. ПЕРЕДАЧА ЗА ЗНАЧЕННЯМ vs ЗА ПОСИЛАННЯМ
// ═══════════════════════════════════════════════

console.log('--- ПЕРЕДАЧА ЗА ЗНАЧЕННЯМ vs ЗА ПОСИЛАННЯМ ---');

// ─────────────────────────────────────────
// ПРИМІТИВИ - ПЕРЕДАЧА ЗА ЗНАЧЕННЯМ (by value)
// ─────────────────────────────────────────

let a = 10;
let b = a;      // Копіюється ЗНАЧЕННЯ

b = 20;         // Змінюємо b

console.log(a); // 10 ✅ a не змінилося
console.log(b); // 20

/*
Stack після b = 20:
┌───────────┐
│ a = 10    │  ← Не змінилося
├───────────┤
│ b = 20    │  ← Змінилося
└───────────┘

Окремі копії в пам'яті!
*/

// ─────────────────────────────────────────
// ОБ'ЄКТИ - ПЕРЕДАЧА ЗА ПОСИЛАННЯМ (by reference)
// ─────────────────────────────────────────

let obj5 = { value: 10 };
let obj6 = obj5;  // Копіюється ПОСИЛАННЯ, не об'єкт!

obj6.value = 20;  // Змінюємо через obj6

console.log(obj5.value); // 20 ❗ obj5 також змінився!
console.log(obj6.value); // 20

/*
Stack та Heap після obj6.value = 20:

Stack:                  Heap:
┌───────────────┐      ┌──────────────────┐
│ obj5 → 0x1000 │─────→│ 0x1000:          │
├───────────────┤   ┌─→│ { value: 20 }    │ ← Змінено!
│ obj6 → 0x1000 │───┘  └──────────────────┘
└───────────────┘

obj5 і obj6 вказують на ОДИН об'єкт в Heap!
*/

// Перевірка посилань
console.log(obj5 === obj6); // true ✅ Вказують на той самий об'єкт

// Зміна посилання (а не об'єкта)
obj6 = { value: 30 }; // Створюємо НОВИЙ об'єкт

console.log(obj5.value); // 20 (старий об'єкт)
console.log(obj6.value); // 30 (новий об'єкт)
console.log(obj5 === obj6); // false ❗ Тепер різні об'єкти

/*
Stack та Heap після obj6 = { value: 30 }:

Stack:                  Heap:
┌───────────────┐      ┌──────────────────┐
│ obj5 → 0x1000 │─────→│ 0x1000:          │
├───────────────┤      │ { value: 20 }    │
│ obj6 → 0x2000 │─┐    └──────────────────┘
└───────────────┘ │    ┌──────────────────┐
                  └───→│ 0x2000:          │
                       │ { value: 30 }    │
                       └──────────────────┘
*/

// ФУНКЦІЇ ТА АРГУМЕНТИ

// Примітиви - копія значення
function changeNumber(num) {
    num = 100;
    console.log("Всередині функції:", num); // 100
}

let x = 10;
changeNumber(x);
console.log("Ззовні функції:", x); // 10 ✅ Не змінилося

// Об'єкти - копія посилання
function changeObject(obj) {
    obj.value = 100;  // Змінюємо об'єкт
    console.log("Всередині функції:", obj.value); // 100
}

let myObj = { value: 10 };
changeObject(myObj);
console.log("Ззовні функції:", myObj.value); // 100 ❗ Змінилося

// Але якщо перепризначити параметр:
function reassignObject(obj) {
    obj = { value: 200 }; // Створюємо НОВИЙ об'єкт
    console.log("Всередині функції:", obj.value); // 200
}

let myObj2 = { value: 10 };
reassignObject(myObj2);
console.log("Ззовні функції:", myObj2.value); // 10 ✅ Не змінилося

/*
ЗАПАМ'ЯТАЙТЕ:
✅ Примітиви - передаються за ЗНАЧЕННЯМ (копія)
✅ Об'єкти - передаються за ПОСИЛАННЯМ (копія посилання)
*/

// ═══════════════════════════════════════════════
// 5. КОПІЮВАННЯ ОБ'ЄКТІВ
// ═══════════════════════════════════════════════

console.log('--- КОПІЮВАННЯ ОБ\'ЄКТІВ ---');

// ─────────────────────────────────────────
// 5.1. ПОВЕРХНЕВЕ КОПІЮВАННЯ (Shallow Copy)
// ─────────────────────────────────────────

let original = { 
    name: "Олег", 
    age: 25,
    address: {
        city: "Київ"
    }
};

// Спосіб 1: Object.assign()
let copy1 = Object.assign({}, original);

// Спосіб 2: Spread оператор (ES6) - найчастіше використовується
let copy2 = { ...original };

// Спосіб 3: Масиви
let array3 = [1, 2, 3];
let arrayCopy1 = [...array3];              // Spread
let arrayCopy2 = array3.slice();           // slice()
let arrayCopy3 = Array.from(array3);       // Array.from()

// Перевірка поверхневого копіювання
copy1.name = "Марія";
console.log(original.name); // "Олег" ✅ Не змінилося

// ❌ ПРОБЛЕМА: вкладені об'єкти ВСЕ ЩЕ посилання!
copy1.address.city = "Львів";
console.log(original.address.city); // "Львів" ❗ Змінилося!

/*
ПОВЕРХНЕВЕ КОПІЮВАННЯ:
✅ Копіює примітиви на першому рівні
❌ Копіює ПОСИЛАННЯ на вкладені об'єкти

Stack та Heap:
Stack:                       Heap:
┌──────────────────┐        ┌─────────────────────────┐
│ original → 0x100 │───────→│ 0x100:                  │
├──────────────────┤     ┌─→│ { name: "Олег",         │
│ copy1 → 0x200    │───┐ │  │   age: 25,              │
└──────────────────┘   │ │  │   address → 0x300 }     │
                       │ │  └─────────────────────────┘
                       │ │  ┌─────────────────────────┐
                       │ └─→│ 0x200:                  │
                       │    │ { name: "Марія",        │
                       │    │   age: 25,              │
                       │    │   address → 0x300 }     │← Те саме посилання!
                       │    └─────────────────────────┘
                       │    ┌─────────────────────────┐
                       └───→│ 0x300:                  │
                            │ { city: "Львів" }       │← Спільний об'єкт!
                            └─────────────────────────┘
*/

// ─────────────────────────────────────────
// 5.2. ГЛИБОКЕ КОПІЮВАННЯ (Deep Copy)
// ─────────────────────────────────────────

let original2 = { 
    name: "Олег", 
    age: 25,
    address: {
        city: "Київ",
        country: "Україна"
    },
    hobbies: ["читання", "спорт"]
};

// Спосіб 1: JSON.parse(JSON.stringify()) - простий, але обмежений
let deepCopy1 = JSON.parse(JSON.stringify(original2));

deepCopy1.address.city = "Львів";
console.log(original2.address.city); // "Київ" ✅ Не змінилося!

// ❌ Обмеження JSON методу:
let problemObject = {
    date: new Date(),           // → Стає рядком
    func: () => {},             // → Втрачається!
    undef: undefined,           // → Втрачається!
    sym: Symbol(),              // → Втрачається!
    circular: null
};
problemObject.circular = problemObject; // Циклічне посилання

// console.log(JSON.parse(JSON.stringify(problemObject))); // ❌ Помилка!

// Спосіб 2: structuredClone() - сучасний API (2022)
let deepCopy2 = structuredClone(original2);

deepCopy2.address.city = "Одеса";
console.log(original2.address.city); // "Київ" ✅ Не змінилося!

// structuredClone підтримує більше типів:
let advanced = {
    date: new Date(),
    map: new Map([[1, "one"]]),
    set: new Set([1, 2, 3]),
    // func: () => {},  // ❌ Все ще не підтримує функції
};

let deepCopy3 = structuredClone(advanced);
console.log(deepCopy3.date instanceof Date); // true ✅

// Спосіб 3: Бібліотеки (lodash _.cloneDeep)
// import _ from 'lodash';
// let deepCopy = _.cloneDeep(original);

// Спосіб 4: Ручна рекурсивна функція
function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj; // Примітиви повертаємо як є
    }
    
    if (obj instanceof Date) {
        return new Date(obj);
    }
    
    if (obj instanceof Array) {
        return obj.map(item => deepClone(item));
    }
    
    // Для звичайних об'єктів
    let cloned = {};
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            cloned[key] = deepClone(obj[key]); // Рекурсія
        }
    }
    return cloned;
}

let deepCopy4 = deepClone(original2);

/*
ГЛИБОКЕ КОПІЮВАННЯ:
✅ Копіює всі рівні вкладеності
✅ Створює повністю незалежну копію

Методи:
1. JSON.parse(JSON.stringify()) - простий, але обмежений
2. structuredClone() - сучасний, рекомендований
3. Бібліотеки (lodash) - найповніший функціонал
4. Ручна рекурсія - повний контроль
*/

// ═══════════════════════════════════════════════
// 6. ПОРІВНЯННЯ ТИПІВ
// ═══════════════════════════════════════════════

console.log('--- ПОРІВНЯННЯ ТИПІВ ---');

// ─────────────────────────────────────────
// 6.1. ПРИМІТИВИ - ПОРІВНЯННЯ ЗА ЗНАЧЕННЯМ
// ─────────────────────────────────────────

console.log(5 === 5);           // true
console.log("text" === "text"); // true
console.log(true === true);     // true

// Різні типи
console.log(5 === "5");         // false (різні типи)
console.log(5 == "5");          // true (приведення типу)

// ─────────────────────────────────────────
// 6.2. ОБ'ЄКТИ - ПОРІВНЯННЯ ЗА ПОСИЛАННЯМ
// ─────────────────────────────────────────

let obj7 = { x: 1 };
let obj8 = { x: 1 };
let obj9 = obj7;

console.log(obj7 === obj8);  // false ❗ Різні об'єкти (різні адреси)
console.log(obj7 === obj9);  // true ✅ Те саме посилання

// Навіть порожні об'єкти різні
console.log({} === {});      // false
console.log([] === []);      // false

// Для порівняння ЗНАЧЕНЬ потрібно вручну перевіряти
function areObjectsEqual(obj1, obj2) {
    return JSON.stringify(obj1) === JSON.stringify(obj2);
}

console.log(areObjectsEqual({ x: 1 }, { x: 1 })); // true

/*
ПРИМІТИВИ - порівняння значень
ОБ'ЄКТИ - порівняння посилань (адрес в пам'яті)
*/

// ═══════════════════════════════════════════════
// 7. TYPEOF та ПЕРЕВІРКА ТИПІВ
// ═══════════════════════════════════════════════

console.log('--- ПЕРЕВІРКА ТИПІВ ---');

// typeof оператор
console.log(typeof 42);              // "number"
console.log(typeof "text");          // "string"
console.log(typeof true);            // "boolean"
console.log(typeof undefined);       // "undefined"
console.log(typeof Symbol());        // "symbol"
console.log(typeof 123n);            // "bigint"
console.log(typeof {});              // "object"
console.log(typeof []);              // "object" ❗
console.log(typeof null);            // "object" ❗ Історична помилка
console.log(typeof function() {});   // "function"

// Кращі способи перевірки
console.log(Array.isArray([]));                    // true ✅ Масив
console.log(null === null);                        // true ✅ Null
console.log(Object.prototype.toString.call([]));   // "[object Array]"
console.log(Object.prototype.toString.call({}));   // "[object Object]"
console.log(Object.prototype.toString.call(null)); // "[object Null]"

// instanceof - перевірка прототипу
console.log([] instanceof Array);    // true
console.log({} instanceof Object);   // true
console.log(new Date() instanceof Date); // true

// ═══════════════════════════════════════════════
// 8. ПРИВЕДЕННЯ ТИПІВ (TYPE COERCION)
// ═══════════════════════════════════════════════

console.log('--- ПРИВЕДЕННЯ ТИПІВ ---');

// ─────────────────────────────────────────
// 8.1. НЕЯВНЕ ПРИВЕДЕННЯ (Implicit Coercion)
// ─────────────────────────────────────────

// До рядка
console.log("5" + 5);        // "55" (число → рядок)
console.log("Hello" + 123);  // "Hello123"

// До числа
console.log("5" - 2);        // 3 (рядок → число)
console.log("10" * "2");     // 20
console.log("10" / "2");     // 5
console.log("5" - true);     // 4 (true → 1)

// До булевого
console.log(!!"text");       // true (truthy → true)
console.log(!!"");           // false (falsy → false)

// Дивні випадки
console.log([] + []);        // "" (порожній рядок)
console.log([] + {});        // "[object Object]"
console.log({} + []);        // "[object Object]" (в більшості випадків)
console.log(true + true);    // 2 (true → 1)
console.log(true + false);   // 1

// ─────────────────────────────────────────
// 8.2. ЯВНЕ ПРИВЕДЕННЯ (Explicit Coercion)
// ─────────────────────────────────────────

// До числа
console.log(Number("123"));      // 123
console.log(Number("12.34"));    // 12.34
console.log(Number("abc"));      // NaN
console.log(parseInt("123px"));  // 123 (парсить до першого нечислового символу)
console.log(parseFloat("12.34em")); // 12.34
console.log(+"456");             // 456 (унарний +)

// До рядка
console.log(String(123));        // "123"
console.log(String(true));       // "true"
console.log(String(null));       // "null"
console.log((123).toString());   // "123"

// До булевого
console.log(Boolean(1));         // true
console.log(Boolean(0));         // false
console.log(Boolean("text"));    // true
console.log(!!"text");           // true (подвійне заперечення)

// ═══════════════════════════════════════════════
// 9. ХОСТИНГ (HOISTING) ТА ТИПИ ДАНИХ
// ═══════════════════════════════════════════════

console.log('--- ХОСТИНГ ТА ТИПИ ДАНИХ ---');

/*
HOISTING - механізм, коли оголошення змінних та функцій
"піднімаються" на верх області видимості перед виконанням коду.

ВАЖЛИВО: Піднімаються тільки ОГОЛОШЕННЯ, а не ІНІЦІАЛІЗАЦІЯ!
*/

// ─────────────────────────────────────────
// 9.1. VAR - ХОСТИТЬСЯ З undefined
// ─────────────────────────────────────────

console.log(varVariable); // undefined (не помилка!)
var varVariable = "Значення";
console.log(varVariable); // "Значення"

/*
Як JavaScript бачить код:

var varVariable;              // Оголошення піднялось
console.log(varVariable);     // undefined
varVariable = "Значення";     // Ініціалізація залишилась на місці
console.log(varVariable);     // "Значення"
*/

// ─────────────────────────────────────────
// 9.2. LET/CONST - TEMPORAL DEAD ZONE (TDZ)
// ─────────────────────────────────────────

/*
let та const ТЕОРЕТИЧНО хоститься, але знаходяться в TDZ
(Temporal Dead Zone) до моменту ініціалізації.

Доступ до них до ініціалізації → ReferenceError
*/

// console.log(letVariable); // ❌ ReferenceError: Cannot access before initialization
let letVariable = "Значення";
console.log(letVariable); // "Значення"

// console.log(constVariable); // ❌ ReferenceError
const constVariable = "Константа";

/*
TEMPORAL DEAD ZONE (TDZ):

┌─────────────────────────────────────┐
│ // Початок блоку                    │
│ ┌─────────────────────────────────┐ │
│ │  TDZ для letVariable            │ │ ← ReferenceError
│ │  (не можна використовувати)     │ │
│ └─────────────────────────────────┘ │
│ let letVariable = "Значення";       │ ← Ініціалізація (кінець TDZ)
│                                     │
│ console.log(letVariable);           │ ← ✅ Можна використовувати
└─────────────────────────────────────┘

ПАМ'ЯТЬ:
Stack виділяється при вході в область видимості,
але значення недоступне до ініціалізації.
*/

// ─────────────────────────────────────────
// 9.3. ФУНКЦІЇ - ПОВНИЙ ХОСТИНГ
// ─────────────────────────────────────────

// Function Declaration - повністю хоститься
greetHoisted(); // "Привіт!" ✅ Працює!

function greetHoisted() {
    console.log("Привіт!");
}

/*
Як JavaScript бачить:

function greetHoisted() {     // Вся функція піднялась
    console.log("Привіт!");
}
greetHoisted();               // Тепер виклик
*/

// Function Expression - НЕ хоститься (це змінна!)
// greetExpression(); // ❌ TypeError: greetExpression is not a function

var greetExpression = function() {
    console.log("Привіт!");
};

greetExpression(); // ✅ Працює після оголошення

/*
Як JavaScript бачить:

var greetExpression;          // Оголошення піднялось (undefined)
greetExpression();            // TypeError (undefined не є функцією)
greetExpression = function() {...}; // Присвоєння залишилось тут
*/

// Arrow Function - теж НЕ хоститься
// arrowGreet(); // ❌ ReferenceError (якщо let/const) або TypeError (якщо var)

const arrowGreet = () => {
    console.log("Привіт!");
};

// ─────────────────────────────────────────
// 9.4. ХОСТИНГ ТА ПАМ'ЯТЬ
// ─────────────────────────────────────────

/*
ФАЗИ ВИКОНАННЯ КОДУ:

1️⃣ CREATION PHASE (Фаза створення):
   - Створюється Execution Context
   - Сканується код на оголошення
   - var → Stack з undefined
   - let/const → Stack резервується, але TDZ
   - function → Stack з повним тілом функції
   - Створюється scope chain та this

2️⃣ EXECUTION PHASE (Фаза виконання):
   - Код виконується рядок за рядком
   - Змінні ініціалізуються
   - Функції викликаються
*/

// Приклад з різними типами
console.log(a);    // undefined (var хоститься)
// console.log(b); // ReferenceError (let в TDZ)
// console.log(c); // ReferenceError (const в TDZ)
test();            // "Функція працює!" (function хоститься)

var a = 10;
let b = 20;
const c = 30;

function test() {
    console.log("Функція працює!");
}

/*
Creation Phase (для цього коду):

Global Execution Context:
┌──────────────────────────────────┐
│ Variable Environment:            │
│ ┌──────────────────────────────┐ │
│ │ a: undefined       (var)     │ │
│ │ b: <uninitialized> (let)     │ │ ← TDZ
│ │ c: <uninitialized> (const)   │ │ ← TDZ
│ │ test: function() {...}       │ │
│ └──────────────────────────────┘ │
│                                  │
│ Scope chain: [Global]            │
│ this: window (браузер)           │
└──────────────────────────────────┘

Execution Phase:
Код виконується, змінні отримують значення
*/

// ═══════════════════════════════════════════════
// 10. GARBAGE COLLECTION (ЗБИРАННЯ СМІТТЯ)
// ═══════════════════════════════════════════════

console.log('--- GARBAGE COLLECTION ---');

/*
GARBAGE COLLECTOR (GC) - автоматично звільняє пам'ять від
об'єктів, на які не залишилось посилань.

STACK - автоматичне управління
HEAP - Garbage Collector
*/

// Приклад: об'єкт стає недоступним
let obj10 = { data: "Важливі дані" };  // Створено об'єкт в Heap
obj10 = null;                           // Посилання видалено

// Тепер об'єкт { data: "Важливі дані" } більше недоступний
// Garbage Collector видалить його з Heap

// Циклічні посилання (раніше були проблемою)
let obj11 = {};
let obj12 = {};

obj11.ref = obj12;  // obj11 → obj12
obj12.ref = obj11;  // obj12 → obj11 (цикл!)

obj11 = null;
obj12 = null;

// Сучасні GC (Mark and Sweep) правильно обробляють циклічні посилання
// Обидва об'єкти будуть видалені

/*
АЛГОРИТМИ GARBAGE COLLECTION:

1. Mark and Sweep (Позначити та Змести) - основний в V8:
   - Позначає всі доступні об'єкти від "коренів" (глобальні змінні, стек)
   - Видаляє непозначені об'єкти
   
2. Generational GC (Поколіннєвий):
   - Молоде покоління (короткоживучі об'єкти) - часта перевірка
   - Старе покоління (довгоживуючі об'єкти) - рідка перевірка
   
3. Incremental GC (Інкрементальний):
   - GC виконується частинами (не блокує виконання надовго)

ВПЛИВ НА ПРОДУКТИВНІСТЬ:
✅ Звільняйте великі об'єкти: obj = null
✅ Уникайте витоків пам'яті (event listeners, timers)
✅ Використовуйте WeakMap/WeakSet для кешів
*/

// WeakMap - не перешкоджає GC
let weakMap = new WeakMap();
let key = { id: 1 };

weakMap.set(key, "value");

key = null; // Об'єкт { id: 1 } може бути видалений GC

// Map - утримує посилання (перешкоджає GC)
let map = new Map();
let key2 = { id: 2 };

map.set(key2, "value");

key2 = null; // Об'єкт ВСЕ ЩЕ в пам'яті (Map утримує посилання)

// ═══════════════════════════════════════════════
// 11. MEMORY LEAKS (ВИТОКИ ПАМ'ЯТІ)
// ═══════════════════════════════════════════════

console.log('--- ВИТОКИ ПАМ\'ЯТІ ---');

/*
MEMORY LEAK - коли пам'ять виділена, але не звільняється,
хоча вже не використовується.
*/

// ❌ 1. Забуті таймери
let intervalId = setInterval(() => {
    console.log("Працює...");
}, 1000);

// Правильно: очищайте таймери
clearInterval(intervalId);

// ❌ 2. Забуті event listeners
// let button = document.querySelector('#myButton');
// button.addEventListener('click', handleClick);

// Правильно: видаляйте listeners
// button.removeEventListener('click', handleClick);

// ❌ 3. Глобальні змінні (не очищаються)
// window.globalData = []; // Живе весь час

// ❌ 4. Замикання, що утримують великі об'єкти
function createClosure() {
    let largeData = new Array(1000000).fill("🐘");
    
    return function() {
        // Навіть якщо не використовуємо largeData,
        // замикання утримує її в пам'яті
        console.log("Замикання");
    };
}

let closure = createClosure(); // largeData в пам'яті!

// Правильно: звільняйте, коли не потрібно
closure = null;

// ❌ 5. Детачені DOM елементи
// let detached = document.createElement('div');
// document.body.appendChild(detached);
// document.body.removeChild(detached);
// detached = null; // ✅ Звільняємо посилання

/*
ЯК ЗНАЙТИ ВИТОКИ ПАМ'ЯТІ:

Chrome DevTools:
1. Performance tab → Memory
2. Memory tab → Heap snapshot
3. Порівняння snapshots
4. Allocation timeline

НАЙКРАЩІ ПРАКТИКИ:
✅ Очищайте таймери та listeners
✅ Уникайте глобальних змінних
✅ Використовуйте WeakMap/WeakSet
✅ Обнуляйте великі об'єкти: obj = null
✅ Будьте обережні з замиканнями
*/

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│                    ТИПИ ДАНИХ В JAVASCRIPT                     │
└────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ПРИМІТИВНІ ТИПИ (7)                                             │
├─────────────────┬───────────────────┬───────────────────────────┤
│ Тип             │ Приклад           │ Де зберігається           │
├─────────────────┼───────────────────┼───────────────────────────┤
│ Number          │ 42, 3.14          │ Stack (8 байтів)          │
│ String          │ "text"            │ Stack (ref) + Heap/Pool   │
│ Boolean         │ true, false       │ Stack (1 біт → 1 байт)    │
│ Undefined       │ undefined         │ Спеціальне значення       │
│ Null            │ null              │ Спеціальне значення       │
│ Symbol          │ Symbol()          │ Stack (ref) + Heap        │
│ BigInt          │ 123n              │ Stack (ref) + Heap        │
└─────────────────┴───────────────────┴───────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ОБ'ЄКТНІ ТИПИ (1)                                               │
├─────────────────┬───────────────────┬───────────────────────────┤
│ Тип             │ Приклад           │ Де зберігається           │
├─────────────────┼───────────────────┼───────────────────────────┤
│ Object          │ {}                │ Stack (ref) → Heap (data) │
│ Array           │ []                │ Stack (ref) → Heap (data) │
│ Function        │ function() {}     │ Stack (ref) → Heap (data) │
│ Date, Map, Set..│ new Date()        │ Stack (ref) → Heap (data) │
└─────────────────┴───────────────────┴───────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│                     КЛЮЧОВІ ВІДМІННОСТІ                        │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│ ПРИМІТИВИ                    │  ОБ'ЄКТИ                        │
│ ─────────────────────────────┼─────────────────────────────── │
│ ✅ Незмінні (immutable)      │  ❌ Змінні (mutable)            │
│ ✅ Копіюються за значенням   │  ❌ Копіюються за посиланням    │
│ ✅ Порівнюються за значенням │  ❌ Порівнюються за посиланням  │
│ ✅ Зберігаються в Stack      │  ❌ Зберігаються в Heap         │
│ ✅ Швидкий доступ            │  ⚡ Повільніший доступ          │
│ ✅ Фіксований розмір         │  📦 Динамічний розмір           │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│                          ХОСТИНГ                               │
├────────────────────────────────────────────────────────────────┤
│ var          → undefined (хоститься)                           │
│ let/const    → TDZ, ReferenceError (технічно хоститься)        │
│ function     → Повністю хоститься                              │
│ class        → TDZ, ReferenceError                             │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│                      КОПІЮВАННЯ                                │
├────────────────────────────────────────────────────────────────┤
│ Поверхневе (Shallow):                                          │
│   - Spread: { ...obj }, [ ...arr ]                             │
│   - Object.assign({}, obj)                                     │
│   - Array: slice(), Array.from()                               │
│                                                                │
│ Глибоке (Deep):                                                │
│   - structuredClone(obj) ✅ Рекомендовано                      │
│   - JSON.parse(JSON.stringify(obj)) ⚠️ Обмежений              │
│   - Бібліотеки (lodash _.cloneDeep)                            │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│                   GARBAGE COLLECTION                           │
├────────────────────────────────────────────────────────────────┤
│ ✅ Автоматичне в JavaScript                                    │
│ ✅ Mark and Sweep алгоритм                                     │
│ ✅ Generational GC (V8)                                        │
│ ⚠️ Уникайте витоків пам'яті:                                   │
│    - Очищайте таймери                                          │
│    - Видаляйте event listeners                                 │
│    - Обнуляйте великі об'єкти                                  │
│    - Використовуйте WeakMap/WeakSet                            │
└────────────────────────────────────────────────────────────────┘

ЗАПАМ'ЯТАЙТЕ:
1. Примітиви - Stack, значення
2. Об'єкти - Heap, посилання
3. Копіювання об'єктів - shallow vs deep
4. var хоститься, let/const - TDZ
5. GC автоматично очищає Heap
6. Уникайте витоків пам'яті

ЗОЛОТІ ПРАВИЛА:
✅ Використовуйте const за замовчуванням
✅ let - якщо потрібна зміна
✅ Уникайте var
✅ Будьте обережні з об'єктами (посилання!)
✅ Глибоке копіювання - structuredClone()
✅ Очищайте ресурси (таймери, listeners)
*/

console.log('--- КІНЕЦЬ ---');
