console.log('Start');

setTimeout(() => {
    console.log('Timeout 1');
}, 0);

Promise.resolve()
    .then(() => {
        console.log('Promise 1');
    }) .then(() => {
        console.log('Promise 2');
    });

Promise.reject(new Error('Promise 3'))
    .catch(error => {
        console.error('Caught:', error.message);
    }).then(() => {
        console.log('Promise 4');
    });

console.log('End');

// ============================================
// EVENT LOOP (Цикл Подій)
// ============================================

/*
EVENT LOOP - це механізм, який дозволяє JavaScript виконувати асинхронні операції,
незважаючи на те, що JavaScript є однопотоковою мовою.

СТРУКТУРА EVENT LOOP:

1. CALL STACK (Стек Викликів)
   - Тут виконується синхронний код
   - Працює за принципом LIFO (Last In, First Out)
   - Коли функція викликається, вона додається в стек
   - Коли функція завершується, вона видаляється зі стека

2. WEB APIs (Веб API)
   - setTimeout, setInterval
   - DOM events (click, scroll, etc.)
   - HTTP requests (fetch, XMLHttpRequest)
   - Ці API надаються браузером, не самим JavaScript

3. CALLBACK QUEUE (Черга Колбеків) - також звана Task Queue
   - Сюди потрапляють колбеки з setTimeout, setInterval, DOM events
   - Працює за принципом FIFO (First In, First Out)
   - Макрозадачі (Macrotasks)

4. MICROTASK QUEUE (Черга Мікрозадач)
   - Сюди потрапляють колбеки з Promise (.then, .catch, .finally)
   - Також queueMicrotask(), MutationObserver
   - МАЄ ВИЩИЙ ПРІОРИТЕТ ніж Callback Queue

ЯК ПРАЦЮЄ EVENT LOOP:

1. Виконується весь синхронний код у Call Stack
2. Коли Call Stack порожній, Event Loop перевіряє черги
3. Спочатку ПОВНІСТЮ очищає Microtask Queue (всі проміси)
4. Потім бере ОДНУ задачу з Callback Queue (setTimeout)
5. Після кожної макрозадачі знову перевіряє Microtask Queue
6. Цикл повторюється

ПРИКЛАД ВИКОНАННЯ коду вище:

Крок 1: console.log('Start') → Виведе: "Start"
Крок 2: setTimeout додається в Web API, колбек йде в Callback Queue
Крок 3: Promise.resolve() → колбек йде в Microtask Queue
Крок 4: Promise.reject() → catch колбек йде в Microtask Queue
Крок 5: console.log('End') → Виведе: "End"
Крок 6: Call Stack порожній → перевіряємо Microtask Queue
Крок 7: Виконуються всі проміси:
        - "Promise 1"
        - "Promise 2"
        - "Caught: Promise 3"
        - "Promise 4"
Крок 8: Microtask Queue порожня → беремо з Callback Queue
Крок 9: Виведе: "Timeout 1"

ПРАВИЛЬНИЙ ПОРЯДОК ВИВОДУ:
1. Start
2. End
3. Promise 1
4. Promise 2
5. Caught: Promise 3
6. Promise 4
7. Timeout 1
*/

// ============================================
// ТИПИ ДАНИХ В JAVASCRIPT
// ============================================

/*
JavaScript має 8 типів даних:

═══════════════════════════════════════════════
ПРИМІТИВНІ ТИПИ (7 типів)
═══════════════════════════════════════════════

1. NUMBER (Число)
   - Цілі числа та числа з плаваючою комою
   - Спеціальні значення: Infinity, -Infinity, NaN
*/
let age = 25;
let price = 99.99;
let infinity = Infinity;
let notANumber = NaN;
console.log(typeof age); // "number"

/*
2. STRING (Рядок)
   - Текстові дані
   - Можна створювати через '', "", ``
*/
let name = 'Андрій';
let greeting = "Привіт";
let template = `Привіт, ${name}!`; // Template literals
console.log(typeof name); // "string"

/*
3. BOOLEAN (Логічний)
   - Тільки два значення: true або false
*/
let isStudent = true;
let hasJob = false;
console.log(typeof isStudent); // "boolean"

/*
4. UNDEFINED (Невизначене)
   - Змінна оголошена, але не присвоєне значення
   - Значення за замовчуванням
*/
let notDefined;
console.log(notDefined); // undefined
console.log(typeof notDefined); // "undefined"

/*
5. NULL (Порожнє значення)
   - Спеціальне значення, що означає "нічого", "порожньо", "значення невідоме"
   - typeof null повертає "object" - це відома помилка в JavaScript
*/
let empty = null;
console.log(empty); // null
console.log(typeof empty); // "object" (помилка в JS)

/*
6. SYMBOL (Символ)
   - Унікальний ідентифікатор
   - Використовується для створення унікальних ключів об'єктів
*/
let id1 = Symbol('id');
let id2 = Symbol('id');
console.log(id1 === id2); // false (кожен Symbol унікальний)
console.log(typeof id1); // "symbol"

/*
7. BIGINT (Велике ціле число)
   - Для роботи з числами більше ніж Number.MAX_SAFE_INTEGER
   - Створюється додаванням n в кінці числа
*/
let bigNumber = 9007199254740991n;
let anotherBig = BigInt("9007199254740991");
console.log(typeof bigNumber); // "bigint"

/*
═══════════════════════════════════════════════
СКЛАДНИЙ ТИП (1 тип)
═══════════════════════════════════════════════

8. OBJECT (Об'єкт)
   - Колекція властивостей
   - Включає: Object, Array, Function, Date, RegExp, Map, Set тощо
*/

// Звичайний об'єкт
let user = {
    name: 'Андрій',
    age: 25,
    city: 'Київ'
};
console.log(typeof user); // "object"

// Масив (теж об'єкт)
let numbers = [1, 2, 3, 4, 5];
console.log(typeof numbers); // "object"
console.log(Array.isArray(numbers)); // true

// Функція (теж об'єкт, але typeof повертає "function")
function sayHello() {
    console.log('Привіт!');
}
console.log(typeof sayHello); // "function"

// Date
let now = new Date();
console.log(typeof now); // "object"

/*
═══════════════════════════════════════════════
ПЕРЕВІРКА ТИПІВ
═══════════════════════════════════════════════
*/

// typeof - оператор для перевірки типу
console.log(typeof "текст");      // "string"
console.log(typeof 42);            // "number"
console.log(typeof true);          // "boolean"
console.log(typeof undefined);     // "undefined"
console.log(typeof Symbol());      // "symbol"
console.log(typeof 123n);          // "bigint"
console.log(typeof {});            // "object"
console.log(typeof []);            // "object"
console.log(typeof null);          // "object" (помилка!)
console.log(typeof function(){}); // "function"

// Для null потрібна окрема перевірка
console.log(null === null); // true

// Для масивів
console.log(Array.isArray([])); // true

/*
═══════════════════════════════════════════════
ПРИМІТИВНІ vs СКЛАДНІ ТИПИ
═══════════════════════════════════════════════

ПРИМІТИВНІ ТИПИ:
- Зберігаються за значенням
- При копіюванні створюється нова копія значення
- Незмінні (immutable)
*/

let a = 10;
let b = a;  // Копіюється значення
b = 20;
console.log(a); // 10 (не змінилось)
console.log(b); // 20

/*
СКЛАДНІ ТИПИ (об'єкти):
- Зберігаються за посиланням
- При копіюванні копіюється посилання, а не сам об'єкт
- Змінні (mutable)
*/

let obj1 = { value: 10 };
let obj2 = obj1;  // Копіюється посилання
obj2.value = 20;
console.log(obj1.value); // 20 (змінилось!)
console.log(obj2.value); // 20

// Для створення копії об'єкта потрібно використовувати:
let obj3 = { ...obj1 };  // Поверхнева копія (shallow copy)
let obj4 = JSON.parse(JSON.stringify(obj1)); // Глибока копія (deep copy)
let obj5 = structuredClone(obj1); // Глибока копія (сучасний метод)

/*
═══════════════════════════════════════════════
ПРИВЕДЕННЯ ТИПІВ (Type Coercion)
═══════════════════════════════════════════════
*/

// Неявне приведення
console.log('5' + 3);      // "53" (число → рядок)
console.log('5' - 3);      // 2 (рядок → число)
console.log(true + 1);     // 2 (true → 1)
console.log(false + 1);    // 1 (false → 0)
console.log('5' * '2');    // 10 (обидва → числа)

// Явне приведення
console.log(Number('123'));     // 123
console.log(String(123));       // "123"
console.log(Boolean(1));        // true
console.log(Boolean(0));        // false
console.log(parseInt('123px')); // 123
console.log(parseFloat('12.5em')); // 12.5

/*
ВАЖЛИВІ ОСОБЛИВОСТІ:

1. Falsy значення (перетворюються в false):
   - false
   - 0, -0
   - 0n (BigInt нуль)
   - "", '', `` (порожній рядок)
   - null
   - undefined
   - NaN

2. Truthy значення - всі інші значення, включаючи:
   - true
   - будь-яке число крім 0
   - будь-який непорожній рядок
   - будь-який об'єкт (навіть порожній {})
   - будь-який масив (навіть порожній [])
*/

// Приклади перевірки
if (0) console.log('Не виведе'); // 0 - falsy
if ('') console.log('Не виведе'); // '' - falsy
if ([]) console.log('Виведе!'); // [] - truthy
if ({}) console.log('Виведе!'); // {} - truthy