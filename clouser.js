// ============================================
// CLOSURE (ЗАМИКАННЯ) В JAVASCRIPT
// ============================================

/*
CLOSURE (Замикання) - це функція, яка "запам'ятовує" змінні з свого
зовнішнього лексичного оточення, навіть коли виконується поза ним.

ПРОСТИМИ СЛОВАМИ:
Closure - це коли внутрішня функція має доступ до змінних
зовнішньої функції, навіть після того, як зовнішня функція завершилась.

Всі функції в JavaScript - це замикання!
*/

// ═══════════════════════════════════════════════
// 1. БАЗОВИЙ ПРИКЛАД CLOSURE
// ═══════════════════════════════════════════════

console.log('--- БАЗОВИЙ ПРИКЛАД ---');

function outerFunction() {
    let outerVariable = 'Я зовні!';
    
    function innerFunction() {
        console.log(outerVariable); // Доступ до зовнішньої змінної
    }
    
    return innerFunction;
}

let myFunction = outerFunction(); // outerFunction виконалась і завершилась
myFunction(); // "Я зовні!" - але змінна все ще доступна!

/*
Як це працює?

1. outerFunction() створює змінну outerVariable
2. innerFunction "запам'ятовує" своє лексичне оточення
3. outerFunction повертає innerFunction
4. outerFunction завершується, але outerVariable НЕ видаляється з пам'яті
5. myFunction все ще має доступ до outerVariable через closure
*/

// ═══════════════════════════════════════════════
// 2. CLOSURE З ПАРАМЕТРАМИ
// ═══════════════════════════════════════════════

console.log('--- CLOSURE З ПАРАМЕТРАМИ ---');

function createGreeting(greeting) {
    // greeting зберігається в замиканні
    
    return function(name) {
        return `${greeting}, ${name}!`;
    };
}

let sayHello = createGreeting('Привіт');
let sayHi = createGreeting('Вітаю');
let sayGoodbye = createGreeting('До побачення');

console.log(sayHello('Олег'));    // "Привіт, Олег!"
console.log(sayHi('Марія'));      // "Вітаю, Марія!"
console.log(sayGoodbye('Анна'));  // "До побачення, Анна!"
console.log(sayHello('Петро'));   // "Привіт, Петро!" - greeting все ще "Привіт"

/*
Кожен виклик createGreeting створює НОВЕ замикання
з власним значенням greeting.
*/

// ═══════════════════════════════════════════════
// 3. ПРАКТИЧНИЙ ПРИКЛАД: ЛІЧИЛЬНИК
// ═══════════════════════════════════════════════

console.log('--- ЛІЧИЛЬНИК ---');

function createCounter() {
    let count = 0; // Приватна змінна
    
    return {
        increment() {
            count++;
            console.log('Поточне значення:', count);
            return count;
        },
        
        decrement() {
            count--;
            console.log('Поточне значення:', count);
            return count;
        },
        
        getValue() {
            return count;
        },
        
        reset() {
            count = 0;
            console.log('Скинуто до 0');
        }
    };
}

let counter1 = createCounter();
counter1.increment(); // 1
counter1.increment(); // 2
counter1.increment(); // 3
console.log('Значення:', counter1.getValue()); // 3

let counter2 = createCounter(); // Новий лічильник з новим count
counter2.increment(); // 1
console.log('Counter1:', counter1.getValue()); // 3 (не змінився!)
console.log('Counter2:', counter2.getValue()); // 1

// НЕ можна напряму змінити count
console.log(counter1.count); // undefined - приватна змінна!

/*
ПЕРЕВАГИ:
✅ count - приватна змінна (інкапсуляція)
✅ Можна змінювати тільки через методи
✅ Кожен лічильник незалежний
*/

// ═══════════════════════════════════════════════
// 4. CLOSURE В ЦИКЛАХ (КЛАСИЧНА ПРОБЛЕМА)
// ═══════════════════════════════════════════════

console.log('--- ПРОБЛЕМА З VAR В ЦИКЛІ ---');

// ❌ НЕПРАВИЛЬНО - всі функції виведуть 3
var arr1 = [];

for (var i = 0; i < 3; i++) {
    arr1.push(function() {
        console.log('var i:', i);
    });
}

arr1[0](); // 3 (не 0!)
arr1[1](); // 3 (не 1!)
arr1[2](); // 3 (не 2!)

/*
Проблема: Всі функції "дивляться" на ТУ САМУ змінну i,
яка після циклу дорівнює 3.
*/

// ✅ РІШЕННЯ 1: Використати let
console.log('--- РІШЕННЯ З LET ---');
var arr2 = [];

for (let j = 0; j < 3; j++) {
    arr2.push(function() {
        console.log('let j:', j);
    });
}

arr2[0](); // 0 ✅
arr2[1](); // 1 ✅
arr2[2](); // 2 ✅

/*
let створює НОВУ змінну для КОЖНОЇ ітерації.
Кожне замикання отримує свою власну копію j.
*/

// ✅ РІШЕННЯ 2: IIFE (Immediately Invoked Function Expression)
console.log('--- РІШЕННЯ З IIFE ---');
var arr3 = [];

for (var k = 0; k < 3; k++) {
    (function(index) {
        arr3.push(function() {
            console.log('IIFE index:', index);
        });
    })(k); // Передаємо k як параметр
}

arr3[0](); // 0 ✅
arr3[1](); // 1 ✅
arr3[2](); // 2 ✅

/*
IIFE створює нову область видимості з параметром index,
який зберігає поточне значення k.
*/

// ═══════════════════════════════════════════════
// 5. ПРИВАТНІ ЗМІННІ ТА МЕТОДИ
// ═══════════════════════════════════════════════

console.log('--- ПРИВАТНІ ЗМІННІ ---');

function Person(name, age) {
    // Приватні змінні
    let _name = name;
    let _age = age;
    let _secret = 'Секретна інформація';
    
    // Приватний метод
    function validateAge(newAge) {
        return newAge >= 0 && newAge <= 150;
    }
    
    // Публічні методи (через замикання мають доступ до приватних)
    this.getName = function() {
        return _name;
    };
    
    this.getAge = function() {
        return _age;
    };
    
    this.setAge = function(newAge) {
        if (validateAge(newAge)) {
            _age = newAge;
            console.log(`Вік змінено на ${_age}`);
        } else {
            console.log('Невірний вік!');
        }
    };
    
    this.introduce = function() {
        console.log(`Привіт! Мене звати ${_name}, мені ${_age} років.`);
    };
    
    // _secret недоступний ззовні!
}

let person = new Person('Олег', 25);
person.introduce(); // "Привіт! Мене звати Олег, мені 25 років."
console.log(person.getName()); // "Олег"
person.setAge(30); // "Вік змінено на 30"
person.setAge(-5); // "Невірний вік!"

// Приватні дані недоступні
console.log(person._name);   // undefined
console.log(person._age);    // undefined
console.log(person._secret); // undefined

// ═══════════════════════════════════════════════
// 6. MODULE PATTERN (Модульний патерн)
// ═══════════════════════════════════════════════

console.log('--- MODULE PATTERN ---');

const BankAccount = (function() {
    // Приватні змінні (спільні для всіх рахунків)
    let accountCount = 0;
    
    // Приватна функція
    function generateAccountNumber() {
        return `ACC-${++accountCount}`;
    }
    
    // Повертаємо конструктор
    return function(owner, initialBalance) {
        // Приватні змінні конкретного рахунку
        let balance = initialBalance;
        let accountNumber = generateAccountNumber();
        let transactions = [];
        
        // Публічні методи
        return {
            deposit(amount) {
                if (amount > 0) {
                    balance += amount;
                    transactions.push({ type: 'deposit', amount, date: new Date() });
                    console.log(`Поповнено на ${amount}. Баланс: ${balance}`);
                }
            },
            
            withdraw(amount) {
                if (amount > 0 && amount <= balance) {
                    balance -= amount;
                    transactions.push({ type: 'withdraw', amount, date: new Date() });
                    console.log(`Знято ${amount}. Баланс: ${balance}`);
                } else {
                    console.log('Недостатньо коштів або невірна сума!');
                }
            },
            
            getBalance() {
                return balance;
            },
            
            getAccountInfo() {
                return {
                    owner,
                    accountNumber,
                    balance,
                    transactionsCount: transactions.length
                };
            },
            
            getTransactionHistory() {
                return [...transactions]; // Повертаємо копію
            }
        };
    };
})();

let account1 = new BankAccount('Олег', 1000);
let account2 = new BankAccount('Марія', 2000);

account1.deposit(500);  // Поповнено на 500. Баланс: 1500
account1.withdraw(300); // Знято 300. Баланс: 1200

console.log(account1.getAccountInfo()); 
// { owner: 'Олег', accountNumber: 'ACC-1', balance: 1200, transactionsCount: 2 }

console.log(account2.getAccountInfo());
// { owner: 'Марія', accountNumber: 'ACC-2', balance: 2000, transactionsCount: 0 }

// ═══════════════════════════════════════════════
// 7. CURRY (Каррування) ТА ЧАСТИЧНЕ ЗАСТОСУВАННЯ
// ═══════════════════════════════════════════════

console.log('--- CURRY ---');

// Звичайна функція
function add(a, b, c) {
    return a + b + c;
}

console.log(add(1, 2, 3)); // 6

// Каррована версія (через closure)
function curriedAdd(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        };
    };
}

console.log(curriedAdd(1)(2)(3)); // 6

// Або зі стрілочними функціями
const curriedAdd2 = a => b => c => a + b + c;
console.log(curriedAdd2(1)(2)(3)); // 6

// Практичне використання
const add5 = curriedAdd(5);      // a = 5
const add5and3 = add5(3);        // b = 3
console.log(add5and3(2));        // c = 2, результат: 10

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

function multiply(a, b, c) {
    return a * b * c;
}

let curriedMultiply = curry(multiply);
console.log(curriedMultiply(2)(3)(4));     // 24
console.log(curriedMultiply(2, 3)(4));     // 24
console.log(curriedMultiply(2)(3, 4));     // 24

// ═══════════════════════════════════════════════
// 8. МЕМОІЗАЦІЯ (Кешування через closure)
// ═══════════════════════════════════════════════

console.log('--- МЕМОІЗАЦІЯ ---');

function memoize(func) {
    const cache = {}; // Зберігається в замиканні
    
    return function(...args) {
        const key = JSON.stringify(args);
        
        if (key in cache) {
            console.log('Взято з кешу:', key);
            return cache[key];
        }
        
        console.log('Обчислюється:', key);
        const result = func.apply(this, args);
        cache[key] = result;
        return result;
    };
}

// Тяжка функція (наприклад, обчислення Фібоначчі)
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

const memoizedFib = memoize(fibonacci);

console.log(memoizedFib(10)); // Обчислюється (повільно)
console.log(memoizedFib(10)); // Взято з кешу (швидко)
console.log(memoizedFib(10)); // Взято з кешу (швидко)

// Приклад з іншою функцією
function expensiveOperation(a, b) {
    // Симуляція важкої операції
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
        result += a * b;
    }
    return result;
}

const memoizedOp = memoize(expensiveOperation);
console.time('Перший виклик');
memoizedOp(5, 10);
console.timeEnd('Перший виклик');

console.time('Другий виклик (з кешу)');
memoizedOp(5, 10);
console.timeEnd('Другий виклик (з кешу)');

// ═══════════════════════════════════════════════
// 9. DEBOUNCE ТА THROTTLE
// ═══════════════════════════════════════════════

console.log('--- DEBOUNCE ---');

/*
DEBOUNCE - затримує виконання функції до тих пір,
поки не пройде певний час після останнього виклику.

Використовується для: пошук при наборі, зміна розміру вікна, тощо.
*/

function debounce(func, delay) {
    let timeoutId; // Зберігається в замиканні
    
    return function(...args) {
        clearTimeout(timeoutId); // Скасовуємо попередній таймер
        
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

// Приклад використання
function search(query) {
    console.log('Пошук:', query);
}

const debouncedSearch = debounce(search, 1000);

// Симуляція набору тексту
debouncedSearch('a');
debouncedSearch('ab');
debouncedSearch('abc'); 
// Виведе "Пошук: abc" тільки через 1 секунду після останнього виклику

console.log('--- THROTTLE ---');

/*
THROTTLE - обмежує частоту виконання функції.
Функція виконується не частіше, ніж раз в delay мс.

Використовується для: scroll events, mousemove, тощо.
*/

function throttle(func, delay) {
    let lastCall = 0;
    
    return function(...args) {
        const now = Date.now();
        
        if (now - lastCall >= delay) {
            lastCall = now;
            func.apply(this, args);
        }
    };
}

// Приклад використання
function onScroll(position) {
    console.log('Скрол на позиції:', position);
}

const throttledScroll = throttle(onScroll, 1000);

// Симуляція скролу (виконається не частіше ніж раз на секунду)
throttledScroll(100);
throttledScroll(200);
throttledScroll(300);

// ═══════════════════════════════════════════════
// 10. FACTORY FUNCTIONS (Функції-фабрики)
// ═══════════════════════════════════════════════

console.log('--- FACTORY FUNCTIONS ---');

function createPet(name, species) {
    // Приватний стан
    let energy = 100;
    let happiness = 50;
    
    return {
        play() {
            if (energy >= 20) {
                energy -= 20;
                happiness += 10;
                console.log(`${name} грається! Енергія: ${energy}, Щастя: ${happiness}`);
            } else {
                console.log(`${name} занадто втомлений!`);
            }
        },
        
        feed() {
            energy += 30;
            happiness += 5;
            if (energy > 100) energy = 100;
            console.log(`${name} поїв! Енергія: ${energy}, Щастя: ${happiness}`);
        },
        
        sleep() {
            energy = 100;
            console.log(`${name} виспався! Енергія відновлена.`);
        },
        
        getStatus() {
            return {
                name,
                species,
                energy,
                happiness
            };
        },
        
        speak() {
            const sounds = {
                'dog': 'Гав-гав!',
                'cat': 'Мяу!',
                'bird': 'Чирік-чирік!'
            };
            console.log(`${name} каже: ${sounds[species] || 'Хм...'}`);
        }
    };
}

let myDog = createPet('Рекс', 'dog');
let myCat = createPet('Мурчик', 'cat');

myDog.speak();  // "Рекс каже: Гав-гав!"
myDog.play();   // "Рекс грається! Енергія: 80, Щастя: 60"
myDog.play();   // "Рекс грається! Енергія: 60, Щастя: 70"
myDog.feed();   // "Рекс поїв! Енергія: 90, Щастя: 75"

console.log(myDog.getStatus());
// { name: 'Рекс', species: 'dog', energy: 90, happiness: 75 }

// ═══════════════════════════════════════════════
// 11. ФУНКЦІОНАЛЬНЕ ПРОГРАМУВАННЯ З CLOSURE
// ═══════════════════════════════════════════════

console.log('--- ФУНКЦІОНАЛЬНЕ ПРОГРАМУВАННЯ ---');

// Композиція функцій
function compose(...functions) {
    return function(x) {
        return functions.reduceRight((acc, fn) => fn(acc), x);
    };
}

const multiplyBy2 = x => x * 2;
const add10 = x => x + 10;
const subtract5 = x => x - 5;

const combined = compose(subtract5, add10, multiplyBy2);
console.log(combined(5)); // (5 * 2 + 10 - 5) = 15

// Pipe (зворотна композиція)
function pipe(...functions) {
    return function(x) {
        return functions.reduce((acc, fn) => fn(acc), x);
    };
}

const piped = pipe(multiplyBy2, add10, subtract5);
console.log(piped(5)); // (5 * 2 + 10 - 5) = 15

// Часткове застосування
function partial(func, ...fixedArgs) {
    return function(...remainingArgs) {
        return func(...fixedArgs, ...remainingArgs);
    };
}

function greet(greeting, name, punctuation) {
    return `${greeting}, ${name}${punctuation}`;
}

const sayHelloTo = partial(greet, 'Привіт');
console.log(sayHelloTo('Олег', '!')); // "Привіт, Олег!"
console.log(sayHelloTo('Марія', '.')); // "Привіт, Марія."

// ═══════════════════════════════════════════════
// 12. SINGLETON PATTERN (Одинак)
// ═══════════════════════════════════════════════

console.log('--- SINGLETON ---');

const Singleton = (function() {
    let instance; // Приватна змінна
    
    function createInstance() {
        // Приватні дані
        let privateData = 'Приватна інформація';
        let count = 0;
        
        return {
            publicMethod() {
                console.log('Публічний метод викликано');
            },
            
            increment() {
                count++;
                console.log('Count:', count);
            },
            
            getData() {
                return privateData;
            }
        };
    }
    
    return {
        getInstance() {
            if (!instance) {
                instance = createInstance();
                console.log('Створено новий екземпляр');
            } else {
                console.log('Повернуто існуючий екземпляр');
            }
            return instance;
        }
    };
})();

let singleton1 = Singleton.getInstance(); // "Створено новий екземпляр"
let singleton2 = Singleton.getInstance(); // "Повернуто існуючий екземпляр"

console.log(singleton1 === singleton2); // true (той самий об'єкт!)

singleton1.increment(); // Count: 1
singleton2.increment(); // Count: 2 (той самий лічильник!)

// ═══════════════════════════════════════════════
// 13. ПРОБЛЕМИ З CLOSURE ТА GARBAGE COLLECTION
// ═══════════════════════════════════════════════

console.log('--- УПРАВЛІННЯ ПАМ\'ЯТТЮ ---');

// ❌ ПРОБЛЕМА: Витік пам'яті
function problematicClosure() {
    let bigArray = new Array(1000000).fill('Багато даних');
    
    return function() {
        // Навіть якщо не використовуємо bigArray,
        // вона зберігається в пам'яті через замикання!
        console.log('Функція виконана');
    };
}

// ✅ РІШЕННЯ 1: Зберігати тільки потрібні дані
function betterClosure() {
    let bigArray = new Array(1000000).fill('Багато даних');
    let dataLength = bigArray.length; // Зберігаємо тільки довжину
    bigArray = null; // Явно звільняємо пам'ять
    
    return function() {
        console.log('Довжина була:', dataLength);
    };
}

// ✅ РІШЕННЯ 2: Використовувати WeakMap для слабких посилань
const weakMap = new WeakMap();

function createWithWeakMap(obj) {
    let data = { value: 'Дані прив\'язані до об\'єкта' };
    weakMap.set(obj, data);
    
    return function() {
        return weakMap.get(obj);
    };
}

// Коли obj видаляється, дані в WeakMap також очищаються

// ═══════════════════════════════════════════════
// 14. ПРАКТИЧНІ ЗАСТОСУВАННЯ
// ═══════════════════════════════════════════════

console.log('--- ПРАКТИЧНІ ЗАСТОСУВАННЯ ---');

// 1. Event Handler з приватним станом
function createButton(label) {
    let clickCount = 0;
    
    return {
        label,
        onClick() {
            clickCount++;
            console.log(`Кнопка "${label}" натиснута ${clickCount} раз(ів)`);
        },
        getClickCount() {
            return clickCount;
        }
    };
}

let submitButton = createButton('Відправити');
submitButton.onClick(); // Кнопка "Відправити" натиснута 1 раз(ів)
submitButton.onClick(); // Кнопка "Відправити" натиснута 2 раз(ів)

// 2. Timer з контролем
function createTimer() {
    let seconds = 0;
    let intervalId = null;
    
    return {
        start() {
            if (!intervalId) {
                intervalId = setInterval(() => {
                    seconds++;
                    console.log(`Таймер: ${seconds} сек`);
                }, 1000);
                console.log('Таймер запущено');
            }
        },
        
        stop() {
            if (intervalId) {
                clearInterval(intervalId);
                intervalId = null;
                console.log('Таймер зупинено');
            }
        },
        
        reset() {
            this.stop();
            seconds = 0;
            console.log('Таймер скинуто');
        },
        
        getTime() {
            return seconds;
        }
    };
}

// let timer = createTimer();
// timer.start();
// setTimeout(() => timer.stop(), 3000);

// 3. State Management (просте управління станом)
function createStore(initialState) {
    let state = initialState;
    let listeners = [];
    
    return {
        getState() {
            return { ...state }; // Повертаємо копію
        },
        
        setState(newState) {
            state = { ...state, ...newState };
            listeners.forEach(listener => listener(state));
        },
        
        subscribe(listener) {
            listeners.push(listener);
            
            // Повертаємо функцію для відписки
            return function unsubscribe() {
                listeners = listeners.filter(l => l !== listener);
            };
        }
    };
}

let store = createStore({ count: 0, message: 'Привіт' });

const unsubscribe = store.subscribe(state => {
    console.log('Стан змінився:', state);
});

store.setState({ count: 1 }); // Стан змінився: { count: 1, message: 'Привіт' }
store.setState({ message: 'Нове повідомлення' }); 
// Стан змінився: { count: 1, message: 'Нове повідомлення' }

unsubscribe(); // Відписка
store.setState({ count: 2 }); // Не виведе (відписались)

// ═══════════════════════════════════════════════
// 15. НАЙКРАЩІ ПРАКТИКИ
// ═══════════════════════════════════════════════

/*
✅ КОЛИ ВИКОРИСТОВУВАТИ CLOSURE:

1. Інкапсуляція даних (приватні змінні)
2. Factory functions
3. Мемоізація та кешування
4. Каррування та часткове застосування
5. Event handlers з приватним станом
6. Module pattern
7. Callbacks та асинхронний код

❌ КОЛИ УНИКАТИ:

1. Якщо це призводить до витоку пам'яті
2. Коли можна обійтись без замикання
3. В циклах з var (використовуйте let)
4. Якщо це ускладнює читабельність коду

🎯 РЕКОМЕНДАЦІЇ:

1. Зберігайте в замиканні тільки необхідні дані
2. Звільняйте пам'ять явно (= null) коли можливо
3. Використовуйte WeakMap для слабких посилань
4. Документуйте складні замикання
5. Тестуйте на витоки пам'яті
6. Використовуйте const/let замість var
7. Не створюйте зайвих замикань у циклах

⚠️ ПОШИРЕНІ ПОМИЛКИ:

1. Використання var в циклах з замиканнями
2. Зберігання великих об'єктів у замиканнях
3. Створення замикань всередині циклів (performance)
4. Забування про область видимості
*/

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
CLOSURE (ЗАМИКАННЯ):

┌────────────────────────────────────────────────┐
│ Функція + Lexical Environment                 │
│                                                │
│ = Доступ до зовнішніх змінних                 │
│   навіть після завершення зовнішньої функції  │
└────────────────────────────────────────────────┘

КЛЮЧОВІ КОНЦЕПЦІЇ:

1. Lexical Scope - лексична область видимості
2. Scope Chain - ланцюжок областей
3. Environment Record - запис оточення
4. Garbage Collection - збір сміття

ВИКОРИСТАННЯ:

✅ Інкапсуляція (приватні дані)
✅ Factory functions
✅ Module pattern
✅ Callbacks та event handlers
✅ Мемоізація
✅ Каррування
✅ State management

ПЕРЕВАГИ:

+ Інкапсуляція даних
+ Приватні змінні та методи
+ Функціональне програмування
+ Гнучкість та повторне використання

НЕДОЛІКИ:

- Можливі витоки пам'яті
- Додаткове використання пам'яті
- Може ускладнити читабельність

ПАМ'ЯТАЙТЕ:
Всі функції в JavaScript - це замикання!
*/

console.log('--- КІНЕЦЬ ---');
