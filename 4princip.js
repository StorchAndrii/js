// ============================================
// 4 ПРИНЦИПИ ФУНКЦІОНАЛЬНОГО ПРОГРАМУВАННЯ
// ============================================

/*
ФУНКЦІОНАЛЬНЕ ПРОГРАМУВАННЯ (FP) - це парадигма програмування,
яка базується на математичних функціях та уникає змінюваного стану
і побічних ефектів.

4 ОСНОВНІ ПРИНЦИПИ:

1. Pure Functions (Чисті функції)
2. Immutability (Незмінність)
3. Function Composition (Композиція функцій)
4. Higher-Order Functions (Функції вищого порядку)
*/

// ═══════════════════════════════════════════════
// 1. PURE FUNCTIONS (Чисті функції)
// ═══════════════════════════════════════════════

console.log('--- PURE FUNCTIONS ---');

/*
ЧИСТА ФУНКЦІЯ - це функція, яка:
1. Завжди повертає однаковий результат для однакових вхідних даних
2. Не має побічних ефектів (side effects)

ПОБІЧНІ ЕФЕКТИ:
- Зміна зовнішніх змінних
- Зміна вхідних аргументів
- Виклик API
- Зміна DOM
- Виведення в консоль
- Зміна файлів
- Випадкові числа
*/

// ❌ НЕЧИСТА ФУНКЦІЯ - має побічні ефекти
let counter = 0;

function impureIncrement() {
    counter++; // Змінює зовнішню змінну (побічний ефект!)
    return counter;
}

console.log(impureIncrement()); // 1
console.log(impureIncrement()); // 2 (різний результат!)

// ❌ НЕЧИСТА ФУНКЦІЯ - змінює вхідний аргумент
function impureAddToArray(arr, item) {
    arr.push(item); // Змінює оригінальний масив!
    return arr;
}

let myArray = [1, 2, 3];
impureAddToArray(myArray, 4);
console.log(myArray); // [1, 2, 3, 4] - змінився!

// ✅ ЧИСТА ФУНКЦІЯ - без побічних ефектів
function pureIncrement(value) {
    return value + 1; // Не змінює зовнішні змінні
}

console.log(pureIncrement(5)); // 6
console.log(pureIncrement(5)); // 6 (завжди однаковий результат!)

// ✅ ЧИСТА ФУНКЦІЯ - створює новий масив
function pureAddToArray(arr, item) {
    return [...arr, item]; // Повертає новий масив
}

let originalArray = [1, 2, 3];
let newArray = pureAddToArray(originalArray, 4);
console.log(originalArray); // [1, 2, 3] - не змінився!
console.log(newArray);      // [1, 2, 3, 4] - новий масив

// ✅ ПРИКЛАДИ ЧИСТИХ ФУНКЦІЙ

// Математичні операції
function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

console.log(add(2, 3));      // 5
console.log(multiply(4, 5)); // 20

// Робота з масивами (без мутації)
function filterEven(numbers) {
    return numbers.filter(n => n % 2 === 0);
}

function doubleNumbers(numbers) {
    return numbers.map(n => n * 2);
}

let nums = [1, 2, 3, 4, 5];
console.log(filterEven(nums));   // [2, 4]
console.log(doubleNumbers(nums)); // [2, 4, 6, 8, 10]
console.log(nums);                // [1, 2, 3, 4, 5] - оригінал не змінився

// Робота з об'єктами (без мутації)
function updateUserAge(user, newAge) {
    return {
        ...user,
        age: newAge
    };
}

let user = { name: 'Олег', age: 25 };
let updatedUser = updateUserAge(user, 26);
console.log(user);        // { name: 'Олег', age: 25 } - не змінився
console.log(updatedUser); // { name: 'Олег', age: 26 } - новий об'єкт

/*
ПЕРЕВАГИ ЧИСТИХ ФУНКЦІЙ:

✅ Легше тестувати (немає залежностей)
✅ Легше відлагоджувати
✅ Передбачуваність (одні входи = один вихід)
✅ Можна кешувати результати (мемоізація)
✅ Паралельне виконання (немає race conditions)
✅ Легше розуміти код
*/

// ═══════════════════════════════════════════════
// 2. IMMUTABILITY (Незмінність)
// ═══════════════════════════════════════════════

console.log('--- IMMUTABILITY ---');

/*
IMMUTABILITY - принцип, згідно з яким дані після створення
не можна змінювати. Замість зміни створюється нова копія з новим значенням.

ЧОМУ ЦЕ ВАЖЛИВО:
- Уникнення несподіваних змін
- Легше відстежувати зміни стану
- Немає побічних ефектів
- Безпека в багатопотоковому середовищі
*/

// ❌ MUTABLE (Змінюваний підхід)
let mutableUser = { name: 'Марія', age: 30 };
mutableUser.age = 31; // Змінюємо оригінал
console.log(mutableUser); // { name: 'Марія', age: 31 }

let mutableArray = [1, 2, 3];
mutableArray.push(4); // Змінюємо оригінал
console.log(mutableArray); // [1, 2, 3, 4]

// ✅ IMMUTABLE (Незмінний підхід)
const immutableUser = { name: 'Марія', age: 30 };
const olderUser = { ...immutableUser, age: 31 }; // Створюємо новий об'єкт
console.log(immutableUser); // { name: 'Марія', age: 30 } - не змінився
console.log(olderUser);     // { name: 'Марія', age: 31 } - новий

const immutableArray = [1, 2, 3];
const extendedArray = [...immutableArray, 4]; // Створюємо новий масив
console.log(immutableArray); // [1, 2, 3] - не змінився
console.log(extendedArray);  // [1, 2, 3, 4] - новий

// МЕТОДИ ДЛЯ РОБОТИ З МАСИВАМИ (IMMUTABLE)

const numbers = [1, 2, 3, 4, 5];

// ✅ Не змінюють оригінал
const mapped = numbers.map(n => n * 2);      // [2, 4, 6, 8, 10]
const filtered = numbers.filter(n => n > 2); // [3, 4, 5]
const sliced = numbers.slice(1, 3);          // [2, 3]
const concatenated = numbers.concat([6, 7]); // [1, 2, 3, 4, 5, 6, 7]
const reduced = numbers.reduce((sum, n) => sum + n, 0); // 15

console.log(numbers); // [1, 2, 3, 4, 5] - оригінал не змінився

// ❌ Змінюють оригінал (уникайте в FP)
// push, pop, shift, unshift, splice, reverse, sort

// НЕЗМІННІ ОПЕРАЦІЇ З МАСИВАМИ

const fruits = ['яблуко', 'банан', 'апельсин'];

// Додати елемент на початок
const addToStart = ['груша', ...fruits];
console.log(addToStart); // ['груша', 'яблуко', 'банан', 'апельсин']

// Додати в кінець
const addToEnd = [...fruits, 'виноград'];
console.log(addToEnd); // ['яблуко', 'банан', 'апельсин', 'виноград']

// Видалити елемент за індексом
const removeAt = (arr, index) => [
    ...arr.slice(0, index),
    ...arr.slice(index + 1)
];
console.log(removeAt(fruits, 1)); // ['яблуко', 'апельсин']

// Замінити елемент
const replaceAt = (arr, index, newValue) => [
    ...arr.slice(0, index),
    newValue,
    ...arr.slice(index + 1)
];
console.log(replaceAt(fruits, 1, 'ківі')); // ['яблуко', 'ківі', 'апельсин']

// НЕЗМІННІ ОПЕРАЦІЇ З ОБ'ЄКТАМИ

const person = {
    name: 'Олег',
    age: 25,
    city: 'Київ'
};

// Оновити властивість
const updatedPerson = { ...person, age: 26 };
console.log(updatedPerson); // { name: 'Олег', age: 26, city: 'Київ' }

// Додати властивість
const personWithEmail = { ...person, email: 'oleg@example.com' };
console.log(personWithEmail);

// Видалити властивість
const { city, ...personWithoutCity } = person;
console.log(personWithoutCity); // { name: 'Олег', age: 25 }

// Глибоке копіювання (для вкладених об'єктів)
const userWithAddress = {
    name: 'Марія',
    address: {
        city: 'Львів',
        street: 'Шевченка'
    }
};

// ❌ Поверхнева копія - address все ще спільний
const shallowCopy = { ...userWithAddress };
shallowCopy.address.city = 'Одеса';
console.log(userWithAddress.address.city); // 'Одеса' - змінився!

// ✅ Глибока копія
const deepCopy = {
    ...userWithAddress,
    address: { ...userWithAddress.address }
};
deepCopy.address.city = 'Харків';
console.log(userWithAddress.address.city); // 'Одеса' - не змінився

// Або використовувати structuredClone
const deepCopy2 = structuredClone(userWithAddress);

/*
ПЕРЕВАГИ НЕЗМІННОСТІ:

✅ Передбачуваність коду
✅ Легше відстежувати зміни
✅ Безпека в багатопотоковому середовищі
✅ Простіше debugging (можна зберігати історію станів)
✅ Можливість undo/redo
✅ Оптимізація в React (shouldComponentUpdate)
*/

// ═══════════════════════════════════════════════
// 3. FUNCTION COMPOSITION (Композиція функцій)
// ═══════════════════════════════════════════════

console.log('--- FUNCTION COMPOSITION ---');

/*
КОМПОЗИЦІЯ ФУНКЦІЙ - це об'єднання простих функцій
для створення більш складної функції.

Ідея: f(g(x)) або f ∘ g

ПЕРЕВАГИ:
- Модульність (маленькі, переповторювані функції)
- Читабельність
- Тестування окремих частин
*/

// Прості функції
const multiplyBy2 = x => x * 2;
const add10 = x => x + 10;
const subtract5 = x => x - 5;

// ❌ Без композиції - важко читати
const result1 = subtract5(add10(multiplyBy2(5)));
console.log(result1); // (5 * 2 + 10 - 5) = 15

// ✅ З композицією - читабельніше

// compose - виконує справа наліво (як в математиці)
function compose(...functions) {
    return function(x) {
        return functions.reduceRight((acc, fn) => fn(acc), x);
    };
}

const calculate = compose(subtract5, add10, multiplyBy2);
console.log(calculate(5)); // 15

// pipe - виконує зліва направо (більш природно для читання)
function pipe(...functions) {
    return function(x) {
        return functions.reduce((acc, fn) => fn(acc), x);
    };
}

const calculatePipe = pipe(multiplyBy2, add10, subtract5);
console.log(calculatePipe(5)); // 15

// ПРАКТИЧНИЙ ПРИКЛАД: Обробка тексту

const toLowerCase = str => str.toLowerCase();
const trim = str => str.trim();
const removeSpaces = str => str.replace(/\s+/g, '-');
const addPrefix = str => `slug-${str}`;

// Створення slug з тексту
const createSlug = pipe(
    toLowerCase,
    trim,
    removeSpaces,
    addPrefix
);

console.log(createSlug('  Привіт Світ  ')); // "slug-привіт-світ"

// ПРИКЛАД З ДАНИМИ: Обробка користувачів

const users = [
    { name: 'Олег', age: 17, active: true },
    { name: 'Марія', age: 25, active: true },
    { name: 'Петро', age: 30, active: false },
    { name: 'Анна', age: 22, active: true }
];

// Окремі функції для обробки
const filterActive = users => users.filter(u => u.active);
const filterAdults = users => users.filter(u => u.age >= 18);
const getNames = users => users.map(u => u.name);
const sortByName = names => [...names].sort();

// Композиція для отримання відсортованих імен активних дорослих
const getActiveAdultNames = pipe(
    filterActive,
    filterAdults,
    getNames,
    sortByName
);

console.log(getActiveAdultNames(users)); // ["Анна", "Марія"]

// КАРРУВАННЯ (CURRY) - допоміжна техніка для композиції

// Без каррування
function addNormal(a, b) {
    return a + b;
}

// З каррюванням
const addCurried = a => b => a + b;

const add5 = addCurried(5);
console.log(add5(10)); // 15
console.log(add5(20)); // 25

// Використання в композиції
const multiply = a => b => a * b;
const divide = a => b => b / a;

const calculateValue = pipe(
    multiply(2),  // помножити на 2
    add10,        // додати 10
    divide(2)     // поділити на 2
);

console.log(calculateValue(5)); // ((5 * 2) + 10) / 2 = 10

// Універсальна функція каррування
function curry(func) {
    return function curried(...args) {
        if (args.length >= func.length) {
            return func.apply(this, args);
        } else {
            return function(...args2) {
                return curried.apply(this, args.concat(args2));
            };
        }
    };
}

function multiplyThree(a, b, c) {
    return a * b * c;
}

const curriedMultiply = curry(multiplyThree);
console.log(curriedMultiply(2)(3)(4));    // 24
console.log(curriedMultiply(2, 3)(4));    // 24
console.log(curriedMultiply(2)(3, 4));    // 24

/*
ПЕРЕВАГИ КОМПОЗИЦІЇ:

✅ Модульність коду
✅ Переповторюваність функцій
✅ Легше тестувати
✅ Декларативний стиль
✅ Менше помилок
*/

// ═══════════════════════════════════════════════
// 4. HIGHER-ORDER FUNCTIONS (Функції вищого порядку)
// ═══════════════════════════════════════════════

console.log('--- HIGHER-ORDER FUNCTIONS ---');

/*
ФУНКЦІЯ ВИЩОГО ПОРЯДКУ (HOF) - це функція, яка:
1. Приймає іншу функцію як аргумент
2. Повертає функцію як результат
3. Або обидва варіанти

СТАНДАРТНІ HOF в JavaScript:
- map, filter, reduce
- forEach, find, findIndex
- some, every
- sort
*/

// ПРИКЛАД 1: Функція приймає функцію

// ✅ HOF - приймає функцію як аргумент
function repeat(n, action) {
    for (let i = 0; i < n; i++) {
        action(i);
    }
}

repeat(3, index => {
    console.log(`Ітерація ${index}`);
});

// ПРИКЛАД 2: Функція повертає функцію

// ✅ HOF - повертає функцію
function multiplyBy(factor) {
    return function(number) {
        return number * factor;
    };
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

// ПРИКЛАД 3: Обидва варіанти

// ✅ HOF - приймає і повертає функцію
function withLogging(fn) {
    return function(...args) {
        console.log(`Виклик з аргументами: ${args}`);
        const result = fn(...args);
        console.log(`Результат: ${result}`);
        return result;
    };
}

const addWithLogging = withLogging((a, b) => a + b);
addWithLogging(3, 5);
// Виклик з аргументами: 3,5
// Результат: 8

// MAP - Трансформація даних

const numbersArray = [1, 2, 3, 4, 5];

// Використання вбудованого map
const doubled = numbersArray.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// Власна реалізація map
function myMap(array, transformFn) {
    const result = [];
    for (let item of array) {
        result.push(transformFn(item));
    }
    return result;
}

const tripled = myMap(numbersArray, n => n * 3);
console.log(tripled); // [3, 6, 9, 12, 15]

// FILTER - Фільтрація даних

const allNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Використання вбудованого filter
const evenNumbers = allNumbers.filter(n => n % 2 === 0);
console.log(evenNumbers); // [2, 4, 6, 8, 10]

// Власна реалізація filter
function myFilter(array, predicateFn) {
    const result = [];
    for (let item of array) {
        if (predicateFn(item)) {
            result.push(item);
        }
    }
    return result;
}

const oddNumbers = myFilter(allNumbers, n => n % 2 !== 0);
console.log(oddNumbers); // [1, 3, 5, 7, 9]

// REDUCE - Агрегація даних

const values = [1, 2, 3, 4, 5];

// Сума
const sum = values.reduce((acc, n) => acc + n, 0);
console.log(sum); // 15

// Добуток
const product = values.reduce((acc, n) => acc * n, 1);
console.log(product); // 120

// Власна реалізація reduce
function myReduce(array, reducerFn, initialValue) {
    let accumulator = initialValue;
    for (let item of array) {
        accumulator = reducerFn(accumulator, item);
    }
    return accumulator;
}

const max = myReduce(values, (acc, n) => n > acc ? n : acc, values[0]);
console.log(max); // 5

// ПРАКТИЧНІ ПРИКЛАДИ HOF

// 1. Retry (повторення при помилці)
function retry(fn, maxAttempts = 3) {
    return async function(...args) {
        for (let i = 0; i < maxAttempts; i++) {
            try {
                return await fn(...args);
            } catch (error) {
                if (i === maxAttempts - 1) throw error;
                console.log(`Спроба ${i + 1} не вдалась, повторюємо...`);
            }
        }
    };
}

// 2. Memoization (кешування результатів)
function memoize(fn) {
    const cache = new Map();
    
    return function(...args) {
        const key = JSON.stringify(args);
        
        if (cache.has(key)) {
            console.log('Взято з кешу');
            return cache.get(key);
        }
        
        const result = fn(...args);
        cache.set(key, result);
        return result;
    };
}

const expensiveOperation = memoize((n) => {
    console.log('Обчислення...');
    return n * n;
});

console.log(expensiveOperation(5)); // Обчислення... 25
console.log(expensiveOperation(5)); // Взято з кешу 25

// 3. Debounce (затримка виконання)
function debounce(fn, delay) {
    let timeoutId;
    
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
    };
}

const search = debounce((query) => {
    console.log('Пошук:', query);
}, 1000);

// 4. Throttle (обмеження частоти)
function throttle(fn, delay) {
    let lastCall = 0;
    
    return function(...args) {
        const now = Date.now();
        if (now - lastCall >= delay) {
            lastCall = now;
            fn(...args);
        }
    };
}

// 5. Once (виконання тільки один раз)
function once(fn) {
    let called = false;
    let result;
    
    return function(...args) {
        if (!called) {
            called = true;
            result = fn(...args);
        }
        return result;
    };
}

const initialize = once(() => {
    console.log('Ініціалізація');
    return { initialized: true };
});

initialize(); // "Ініціалізація"
initialize(); // (нічого не виводить)

// КОМБІНУВАННЯ HOF

const products = [
    { name: 'Ноутбук', price: 25000, category: 'Електроніка', inStock: true },
    { name: 'Телефон', price: 15000, category: 'Електроніка', inStock: true },
    { name: 'Книга', price: 300, category: 'Книги', inStock: false },
    { name: 'Навушники', price: 2000, category: 'Електроніка', inStock: true }
];

// Знайти загальну вартість товарів в наявності
const totalValue = products
    .filter(p => p.inStock)
    .map(p => p.price)
    .reduce((sum, price) => sum + price, 0);

console.log('Загальна вартість:', totalValue); // 42000

// Згрупувати за категоріями
const byCategory = products.reduce((acc, product) => {
    const { category } = product;
    if (!acc[category]) {
        acc[category] = [];
    }
    acc[category].push(product);
    return acc;
}, {});

console.log('За категоріями:', byCategory);

/*
ПЕРЕВАГИ HOF:

✅ Абстракція логіки
✅ Переповторюваність коду
✅ Декларативний стиль
✅ Композиція функцій
✅ Менше коду
✅ Легше тестувати
*/

// ═══════════════════════════════════════════════
// ПРАКТИЧНИЙ ПРИКЛАД: ВСІ 4 ПРИНЦИПИ РАЗОМ
// ═══════════════════════════════════════════════

console.log('--- ВСІ 4 ПРИНЦИПИ ---');

/*
Створимо систему обробки замовлень, використовуючи всі 4 принципи:
1. Pure Functions
2. Immutability
3. Function Composition
4. Higher-Order Functions
*/

// ЧИСТІ ФУНКЦІЇ для обробки замовлень

const addTax = taxRate => order => ({
    ...order,
    total: order.subtotal * (1 + taxRate)
});

const addDiscount = discountPercent => order => ({
    ...order,
    subtotal: order.subtotal * (1 - discountPercent / 100)
});

const addShipping = shippingCost => order => ({
    ...order,
    total: (order.total || order.subtotal) + shippingCost
});

const markAsProcessed = order => ({
    ...order,
    status: 'processed',
    processedAt: new Date()
});

// КОМПОЗИЦІЯ функцій для обробки замовлення
const processOrder = pipe(
    addDiscount(10),      // 10% знижка
    addTax(0.2),          // 20% податок
    addShipping(50),      // 50 грн доставка
    markAsProcessed       // позначити як оброблене
);

// Вихідне замовлення (IMMUTABLE)
const order = {
    id: 1,
    items: ['товар1', 'товар2'],
    subtotal: 1000,
    status: 'pending'
};

// Обробка замовлення
const processedOrder = processOrder(order);

console.log('Оригінальне замовлення:', order);
console.log('Оброблене замовлення:', processedOrder);

// HOF для обробки множини замовлень
const processOrders = orders => orders.map(processOrder);

const orders = [
    { id: 1, items: ['A'], subtotal: 1000, status: 'pending' },
    { id: 2, items: ['B'], subtotal: 2000, status: 'pending' },
    { id: 3, items: ['C'], subtotal: 1500, status: 'pending' }
];

const processedOrders = processOrders(orders);
console.log('Оброблені замовлення:', processedOrders);

// Фільтрація та агрегація (HOF + Pure Functions)
const getTotalRevenue = orders => orders
    .filter(o => o.status === 'processed')
    .map(o => o.total)
    .reduce((sum, total) => sum + total, 0);

console.log('Загальна виручка:', getTotalRevenue(processedOrders));

// ═══════════════════════════════════════════════
// ПОРІВНЯННЯ: ІМПЕРАТИВНИЙ vs ФУНКЦІОНАЛЬНИЙ СТИЛЬ
// ═══════════════════════════════════════════════

console.log('--- ІМПЕРАТИВНИЙ vs ФУНКЦІОНАЛЬНИЙ ---');

const data = [
    { name: 'Олег', age: 17, score: 85 },
    { name: 'Марія', age: 25, score: 92 },
    { name: 'Петро', age: 30, score: 78 },
    { name: 'Анна', age: 22, score: 95 }
];

// ❌ ІМПЕРАТИВНИЙ СТИЛЬ (як робити)
console.log('Імперативний стиль:');
let adultNamesImperative = [];
for (let i = 0; i < data.length; i++) {
    if (data[i].age >= 18 && data[i].score >= 80) {
        adultNamesImperative.push(data[i].name);
    }
}
adultNamesImperative.sort();
console.log(adultNamesImperative);

// ✅ ФУНКЦІОНАЛЬНИЙ СТИЛЬ (що робити)
console.log('Функціональний стиль:');
const adultNamesFunctional = data
    .filter(person => person.age >= 18)
    .filter(person => person.score >= 80)
    .map(person => person.name)
    .sort();

console.log(adultNamesFunctional);

/*
ПЕРЕВАГИ ФУНКЦІОНАЛЬНОГО СТИЛЮ:

✅ Читабельніше (що робиться, а не як)
✅ Менше коду
✅ Немає мутацій
✅ Легше тестувати
✅ Менше помилок
✅ Можна переповторювати частини
*/

// ═══════════════════════════════════════════════
// НАЙКРАЩІ ПРАКТИКИ
// ═══════════════════════════════════════════════

/*
✅ РЕКОМЕНДАЦІЇ:

1. PURE FUNCTIONS:
   - Уникайте побічних ефектів
   - Не змінюйте вхідні дані
   - Повертайте нові значення
   - Робіть функції детермінованими

2. IMMUTABILITY:
   - Використовуйте const замість let
   - Spread operator (...) для копіювання
   - Array methods: map, filter, reduce
   - Object.freeze() для захисту
   - Бібліотеки: Immer, Immutable.js

3. FUNCTION COMPOSITION:
   - Створюйте маленькі, специфічні функції
   - Використовуйте pipe/compose
   - Каррування для гнучкості
   - Тестуйте кожну функцію окремо

4. HIGHER-ORDER FUNCTIONS:
   - Використовуйте вбудовані HOF (map, filter, reduce)
   - Створюйте власні для переповторюваної логіки
   - Декоратори для додавання функціональності
   - Мемоізація для оптимізації

❌ ЧОГО УНИКАТИ:

1. Мутації глобального стану
2. Побічні ефекти в функціях
3. Змінення вхідних параметрів
4. Використання циклів (замість map/filter/reduce)
5. Імперативний стиль там, де можна функціональний
6. Складні вкладені функції (розділяйте)

⚡ ОПТИМІЗАЦІЯ:

1. Мемоізація для тяжких обчислень
2. Lazy evaluation (відкладене обчислення)
3. Transducers для великих колекцій
4. Використання бібліотек (Lodash/FP, Ramda)
*/

// ═══════════════════════════════════════════════
// ДОДАТКОВІ ПАТТЕРНИ ФП
// ═══════════════════════════════════════════════

console.log('--- ДОДАТКОВІ ПАТТЕРНИ ---');

// 1. POINT-FREE STYLE (Програмування без точок)
// Не вказуємо явно параметри

// ❌ З параметрами
const addOne1 = x => x + 1;
const mapAddOne1 = arr => arr.map(x => addOne1(x));

// ✅ Point-free
const addOne = x => x + 1;
const mapAddOne = arr => arr.map(addOne);

// 2. PARTIAL APPLICATION (Часткове застосування)
const greet = (greeting, name) => `${greeting}, ${name}!`;

const sayHello = greeting => name => greet(greeting, name);
const sayHiTo = sayHello('Привіт');

console.log(sayHiTo('Олег')); // "Привіт, Олег!"

// 3. FUNCTION CHAINING (Ланцюжок викликів)
class Calculator {
    constructor(value = 0) {
        this.value = value;
    }
    
    add(n) {
        return new Calculator(this.value + n);
    }
    
    multiply(n) {
        return new Calculator(this.value * n);
    }
    
    divide(n) {
        return new Calculator(this.value / n);
    }
    
    getResult() {
        return this.value;
    }
}

const calc = new Calculator(10)
    .add(5)
    .multiply(2)
    .divide(3)
    .getResult();

console.log(calc); // 10

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
4 ПРИНЦИПИ ФУНКЦІОНАЛЬНОГО ПРОГРАМУВАННЯ:

┌────────────────────────────────────────────────┐
│ 1. PURE FUNCTIONS (Чисті функції)              │
│    - Без побічних ефектів                      │
│    - Детерміновані                              │
│    - Не змінюють зовнішній стан                │
├────────────────────────────────────────────────┤
│ 2. IMMUTABILITY (Незмінність)                  │
│    - Дані не змінюються                         │
│    - Створюються нові копії                     │
│    - Spread operator, map, filter, reduce       │
├────────────────────────────────────────────────┤
│ 3. FUNCTION COMPOSITION (Композиція)           │
│    - Об'єднання простих функцій                │
│    - pipe/compose                               │
│    - Модульність та переповторюваність          │
├────────────────────────────────────────────────┤
│ 4. HIGHER-ORDER FUNCTIONS (Функції вищого      │
│    порядку)                                     │
│    - Приймають функції як аргументи            │
│    - Повертають функції                         │
│    - map, filter, reduce, etc.                  │
└────────────────────────────────────────────────┘

ПЕРЕВАГИ ФП:

✅ Передбачуваність
✅ Легше тестувати
✅ Менше помилок
✅ Паралелізм
✅ Читабельність
✅ Підтримуваність

ВИКОРИСТОВУЙТЕ:

✅ Pure functions для бізнес-логіки
✅ Immutable дані в Redux/React
✅ Композицію для складної логіки
✅ HOF для абстракції
✅ map/filter/reduce замість циклів

JavaScript НЕ чисто функціональна мова,
але підтримує функціональний стиль програмування!
*/

console.log('--- КІНЕЦЬ ---');



