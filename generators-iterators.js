// ============================================
// ІТЕРАТОРИ ТА ГЕНЕРАТОРИ В JAVASCRIPT
// ============================================

// ============================================
// 1. ІТЕРАТОРИ (ITERATORS)
// ============================================

// Ітератор - це об'єкт, який визначає послідовність і потенційно повертає значення після завершення.
// Ітератор повинен мати метод next(), який повертає об'єкт з двома властивостями:
// - value: наступне значення в послідовності
// - done: true якщо послідовність завершена, false якщо є ще значення

// Приклад простого ітератора
const simpleIterator = {
    current: 0,
    last: 5,
    next() {
        if (this.current <= this.last) {
            return { value: this.current++, done: false };
        } else {
            return { value: undefined, done: true };
        }
    }
};

console.log('=== Простий ітератор ===');
console.log(simpleIterator.next()); // { value: 0, done: false }
console.log(simpleIterator.next()); // { value: 1, done: false }
console.log(simpleIterator.next()); // { value: 2, done: false }

// Створення власного ітеруємого об'єкта через Symbol.iterator
const iterableObject = {
    from: 1,
    to: 5,
    
    [Symbol.iterator]() {
        let current = this.from;
        let last = this.to;
        
        return {
            next() {
                if (current <= last) {
                    return { value: current++, done: false };
                } else {
                    return { done: true };
                }
            }
        };
    }
};

console.log('\n=== Власний ітеруємий об\'єкт ===');
for (let num of iterableObject) {
    console.log(num); // 1, 2, 3, 4, 5
}

// Ітератор для рядків
const rangeIterator = {
    start: 1,
    end: 10,
    step: 2,
    
    [Symbol.iterator]() {
        let current = this.start;
        const end = this.end;
        const step = this.step;
        
        return {
            next() {
                if (current <= end) {
                    const value = current;
                    current += step;
                    return { value, done: false };
                }
                return { done: true };
            }
        };
    }
};

console.log('\n=== Range ітератор ===');
console.log([...rangeIterator]); // [1, 3, 5, 7, 9]

// ============================================
// 2. ГЕНЕРАТОРИ (GENERATORS)
// ============================================

// Генератор - це спеціальна функція, яка може повертати (yield) кілька значень.
// Позначається зірочкою * після ключового слова function
// Використовує yield для повернення значень

// Простий генератор
function* simpleGenerator() {
    yield 1;
    yield 2;
    yield 3;
}

console.log('\n=== Простий генератор ===');
const gen1 = simpleGenerator();
console.log(gen1.next()); // { value: 1, done: false }
console.log(gen1.next()); // { value: 2, done: false }
console.log(gen1.next()); // { value: 3, done: false }
console.log(gen1.next()); // { value: undefined, done: true }

// Генератор з циклом
function* numberGenerator(limit) {
    for (let i = 0; i < limit; i++) {
        yield i;
    }
}

console.log('\n=== Генератор з циклом ===');
for (let num of numberGenerator(5)) {
    console.log(num); // 0, 1, 2, 3, 4
}

// Генератор нескінченної послідовності
function* infiniteSequence() {
    let i = 0;
    while (true) {
        yield i++;
    }
}

console.log('\n=== Нескінченний генератор ===');
const infinite = infiniteSequence();
console.log(infinite.next().value); // 0
console.log(infinite.next().value); // 1
console.log(infinite.next().value); // 2

// Генератор діапазону
function* range(start, end, step = 1) {
    for (let i = start; i <= end; i += step) {
        yield i;
    }
}

console.log('\n=== Генератор діапазону ===');
console.log([...range(1, 10, 2)]); // [1, 3, 5, 7, 9]

// ============================================
// 3. ПЕРЕДАЧА ЗНАЧЕНЬ В ГЕНЕРАТОР
// ============================================

function* generatorWithInput() {
    const input1 = yield 'Дай мені першу відповідь';
    console.log('Отримано:', input1);
    
    const input2 = yield 'Дай мені другу відповідь';
    console.log('Отримано:', input2);
    
    return 'Готово!';
}

console.log('\n=== Передача значень в генератор ===');
const gen2 = generatorWithInput();
console.log(gen2.next());        // { value: 'Дай мені...', done: false }
console.log(gen2.next('Привіт')); // Отримано: Привіт
console.log(gen2.next('Світ'));   // Отримано: Світ

// ============================================
// 4. ДЕЛЕГУВАННЯ ГЕНЕРАТОРІВ (yield*)
// ============================================

function* gen1Helper() {
    yield 'a';
    yield 'b';
}

function* gen2Helper() {
    yield 'c';
    yield 'd';
}

function* combinedGenerator() {
    yield* gen1Helper();
    yield* gen2Helper();
    yield 'e';
}

console.log('\n=== Делегування генераторів ===');
console.log([...combinedGenerator()]); // ['a', 'b', 'c', 'd', 'e']

// ============================================
// 5. ПРАКТИЧНІ ПРИКЛАДИ
// ============================================

// Генератор Фібоначчі
function* fibonacci() {
    let [prev, curr] = [0, 1];
    
    while (true) {
        yield curr;
        [prev, curr] = [curr, prev + curr];
    }
}

console.log('\n=== Числа Фібоначчі ===');
const fib = fibonacci();
for (let i = 0; i < 10; i++) {
    console.log(fib.next().value);
}

// Генератор для обходу дерева
const tree = {
    value: 1,
    children: [
        {
            value: 2,
            children: [
                { value: 4, children: [] },
                { value: 5, children: [] }
            ]
        },
        {
            value: 3,
            children: [
                { value: 6, children: [] }
            ]
        }
    ]
};

function* traverseTree(node) {
    yield node.value;
    for (let child of node.children) {
        yield* traverseTree(child);
    }
}

console.log('\n=== Обхід дерева ===');
console.log([...traverseTree(tree)]); // [1, 2, 4, 5, 3, 6]

// Генератор для пагінації
function* paginate(items, pageSize) {
    for (let i = 0; i < items.length; i += pageSize) {
        yield items.slice(i, i + pageSize);
    }
}

console.log('\n=== Пагінація ===');
const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let page of paginate(items, 3)) {
    console.log(page);
}
// [1, 2, 3]
// [4, 5, 6]
// [7, 8, 9]
// [10]

// Генератор унікальних ID
function* idGenerator() {
    let id = 1;
    while (true) {
        yield `ID-${id++}`;
    }
}

console.log('\n=== Генератор ID ===');
const idGen = idGenerator();
console.log(idGen.next().value); // ID-1
console.log(idGen.next().value); // ID-2
console.log(idGen.next().value); // ID-3

// ============================================
// 6. АСИНХРОННІ ГЕНЕРАТОРИ
// ============================================

async function* asyncGenerator() {
    yield await Promise.resolve(1);
    yield await Promise.resolve(2);
    yield await Promise.resolve(3);
}

console.log('\n=== Асинхронний генератор ===');
(async () => {
    for await (let value of asyncGenerator()) {
        console.log(value); // 1, 2, 3
    }
})();

// Асинхронна пагінація даних
async function* fetchPages(totalPages) {
    for (let page = 1; page <= totalPages; page++) {
        // Імітація API запиту
        await new Promise(resolve => setTimeout(resolve, 100));
        yield { page, data: `Дані сторінки ${page}` };
    }
}

console.log('\n=== Асинхронна пагінація ===');
(async () => {
    for await (let pageData of fetchPages(3)) {
        console.log(pageData);
    }
})();

// ============================================
// 7. МЕТОДИ ГЕНЕРАТОРІВ
// ============================================

function* generatorMethods() {
    try {
        yield 1;
        yield 2;
        yield 3;
    } catch (error) {
        console.log('Помилка перехоплена:', error);
    } finally {
        console.log('Генератор завершено');
    }
}

console.log('\n=== Методи генераторів ===');

// next() - отримати наступне значення
const gen3 = generatorMethods();
console.log(gen3.next()); // { value: 1, done: false }

// throw() - кинути помилку в генератор
const gen4 = generatorMethods();
gen4.next();
gen4.throw(new Error('Тестова помилка'));

// return() - завершити генератор достроково
const gen5 = generatorMethods();
gen5.next();
console.log(gen5.return('Примусове завершення'));
console.log(gen5.next()); // { value: undefined, done: true }

// ============================================
// 8. ПЕРЕВАГИ ГЕНЕРАТОРІВ
// ============================================

/*
1. ЛІНИВЕ ОБЧИСЛЕННЯ (Lazy Evaluation)
   - Значення обчислюються тільки при виклику next()
   - Економія пам'яті для великих послідовностей

2. НЕСКІНЧЕННІ ПОСЛІДОВНОСТІ
   - Можна створювати нескінченні послідовності
   - Контроль споживання через next()

3. КЕРУВАННЯ ПОТОКОМ
   - Можливість призупиняти та відновлювати виконання
   - Двостороння комунікація через yield

4. АСИНХРОННІСТЬ
   - Зручна робота з асинхронним кодом
   - for await...of для async генераторів

5. ЗЧИТУВАНІСТЬ
   - Код стає більш читабельним
   - Природний спосіб опису послідовностей
*/

// ============================================
// 9. ПОРІВНЯННЯ: МАСИВ VS ГЕНЕРАТОР
// ============================================

// Масив - всі значення в пам'яті одразу
function createArrayRange(n) {
    const arr = [];
    for (let i = 0; i < n; i++) {
        arr.push(i);
    }
    return arr;
}

// Генератор - значення створюються на вимогу
function* createGeneratorRange(n) {
    for (let i = 0; i < n; i++) {
        yield i;
    }
}

console.log('\n=== Масив vs Генератор ===');

// Масив - вся пам'ять одразу
const arr = createArrayRange(1000000);
console.log('Масив створено (1000000 елементів у пам\'яті)');

// Генератор - пам'ять витрачається тільки на поточне значення
const gen = createGeneratorRange(1000000);
console.log('Генератор створено (пам\'ять на 1 елемент)');
console.log(gen.next().value); // 0
console.log(gen.next().value); // 1

// ============================================
// 10. ТИПОВІ ПОМИЛКИ
// ============================================

/*
❌ ПОМИЛКА 1: Спроба використати генератор як масив
*/
function* nums() {
    yield 1;
    yield 2;
}
// const length = nums().length; // undefined - генератор не масив!
// Правильно:
const numsArray = [...nums()];
console.log('\nДовжина:', numsArray.length);

/*
❌ ПОМИЛКА 2: Забути зірочку * при оголошенні
*/
// function myGenerator() { yield 1; } // SyntaxError!
// Правильно:
function* myGenerator() { yield 1; }

/*
❌ ПОМИЛКА 3: Спроба повторно використати генератор
*/
const gen6 = numberGenerator(3);
console.log([...gen6]); // [0, 1, 2]
console.log([...gen6]); // [] - генератор вичерпано!
// Правильно - створити новий:
console.log([...numberGenerator(3)]); // [0, 1, 2]

// ============================================
// ПІДСУМОК
// ============================================

/*
ІТЕРАТОРИ:
- Об'єкти з методом next()
- Повертають { value, done }
- Дають контроль над ітерацією

ГЕНЕРАТОРИ:
- Спрощують створення ітераторів
- Використовують yield для повернення значень
- Підтримують двосторонню комунікацію
- Можуть бути асинхронними
- Ідеальні для лінивих обчислень

КОЛИ ВИКОРИСТОВУВАТИ:
✅ Великі або нескінченні послідовності
✅ Ліниве обчислення значень
✅ Складні алгоритми обходу
✅ Асинхронні операції з послідовністю
✅ Кастомні ітерації
*/

const a = 255
2.toString(16) // 'ff' 

const b= "anna"
b.split('').reverse().join('') // 'anna'
const f = ()=>123+456 
  