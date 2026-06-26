// ==================== MAP ====================

// Map - колекція пар ключ-значення, де ключі можуть бути будь-якого типу
// (на відміну від Object, де ключі тільки string або Symbol)

console.log('=== MAP BASICS ===');

// Створення Map
const map = new Map();

// Додавання елементів
map.set('name', 'Андрій');
map.set('age', 25);
map.set(1, 'number key');
map.set(true, 'boolean key');

console.log(map); // Map(4) { 'name' => 'Андрій', 'age' => 25, 1 => 'number key', true => 'boolean key' }

// Отримання значень
console.log(map.get('name')); // Андрій
console.log(map.get(1)); // number key

// Перевірка наявності ключа
console.log(map.has('age')); // true
console.log(map.has('city')); // false

// Видалення елемента
map.delete('age');
console.log(map.has('age')); // false

// Розмір Map
console.log(map.size); // 3

// Очистка Map
// map.clear();

console.log('\n=== MAP WITH OBJECT KEYS ===');

// Використання об'єктів як ключів
const user1 = { id: 1 };
const user2 = { id: 2 };

const userRoles = new Map();
userRoles.set(user1, 'admin');
userRoles.set(user2, 'user');

console.log(userRoles.get(user1)); // admin
console.log(userRoles.get(user2)); // user

console.log('\n=== MAP ITERATION ===');

const fruits = new Map([
  ['apple', 10],
  ['banana', 5],
  ['orange', 8]
]);

// Перебір через for...of (ключ-значення)
for (let [key, value] of fruits) {
  console.log(`${key}: ${value}`);
}

// Перебір ключів
console.log('\nКлючі:');
for (let key of fruits.keys()) {
  console.log(key);
}

// Перебір значень
console.log('\nЗначення:');
for (let value of fruits.values()) {
  console.log(value);
}

// forEach
console.log('\nforEach:');
fruits.forEach((value, key) => {
  console.log(`${key} => ${value}`);
});

console.log('\n=== MAP vs OBJECT ===');

// Object
const objPrices = {
  apple: 10,
  banana: 5
};

// Map
const mapPrices = new Map([
  ['apple', 10],
  ['banana', 5]
]);

// Переваги Map:
// 1. Ключі будь-якого типу
// 2. Розмір легко отримати через .size
// 3. Частіше перебір у порядку додавання
// 4. Краща продуктивність при частих додаваннях/видаленнях

console.log('Object keys:', Object.keys(objPrices).length);
console.log('Map size:', mapPrices.size);

console.log('\n=== MAP PRACTICAL EXAMPLE ===');

// Підрахунок частоти слів
function countWords(text) {
  const words = text.toLowerCase().split(/\s+/);
  const wordCount = new Map();
  
  for (let word of words) {
    wordCount.set(word, (wordCount.get(word) || 0) + 1);
  }
  
  return wordCount;
}

const text = 'hello world hello JavaScript world';
const result = countWords(text);
console.log(result); // Map(3) { 'hello' => 2, 'world' => 2, 'javascript' => 1 }

// ==================== SET ====================

console.log('\n\n=== SET BASICS ===');

// Set - колекція унікальних значень

// Створення Set
const set = new Set();

// Додавання елементів
set.add(1);
set.add(2);
set.add(3);
set.add(2); // Дублікат - не додасться

console.log(set); // Set(3) { 1, 2, 3 }
console.log(set.size); // 3

// Перевірка наявності
console.log(set.has(2)); // true
console.log(set.has(5)); // false

// Видалення
set.delete(2);
console.log(set); // Set(2) { 1, 3 }

console.log('\n=== SET WITH ARRAY ===');

// Створення Set з масиву
const numbers = [1, 2, 3, 2, 4, 3, 5];
const uniqueNumbers = new Set(numbers);

console.log(uniqueNumbers); // Set(5) { 1, 2, 3, 4, 5 }

// Конвертація назад у масив
const arrayFromSet = [...uniqueNumbers];
console.log(arrayFromSet); // [1, 2, 3, 4, 5]

// Або
const arrayFromSet2 = Array.from(uniqueNumbers);
console.log(arrayFromSet2); // [1, 2, 3, 4, 5]

console.log('\n=== SET ITERATION ===');

const colors = new Set(['red', 'green', 'blue']);

// for...of
for (let color of colors) {
  console.log(color);
}

// forEach
console.log('\nforEach:');
colors.forEach(color => {
  console.log(color);
});

console.log('\n=== SET OPERATIONS ===');

const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

// Об'єднання (Union)
const union = new Set([...setA, ...setB]);
console.log('Union:', union); // Set(6) { 1, 2, 3, 4, 5, 6 }

// Перетин (Intersection)
const intersection = new Set([...setA].filter(x => setB.has(x)));
console.log('Intersection:', intersection); // Set(2) { 3, 4 }

// Різниця (Difference)
const difference = new Set([...setA].filter(x => !setB.has(x)));
console.log('Difference:', difference); // Set(2) { 1, 2 }

console.log('\n=== SET PRACTICAL EXAMPLES ===');

// 1. Видалення дублікатів
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

const duplicates = [1, 2, 2, 3, 4, 4, 5];
console.log('Original:', duplicates);
console.log('Unique:', removeDuplicates(duplicates));

// 2. Перевірка унікальності
function hasUniqueElements(arr) {
  return arr.length === new Set(arr).size;
}

console.log('\nHas unique [1,2,3]:', hasUniqueElements([1, 2, 3])); // true
console.log('Has unique [1,2,2]:', hasUniqueElements([1, 2, 2])); // false

// 3. Підрахунок унікальних значень
const items = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const uniqueItems = new Set(items);
console.log('\nУнікальні фрукти:', uniqueItems.size); // 3

console.log('\n=== WEAKMAP & WEAKSET ===');

// WeakMap - ключі тільки об'єкти, слабкі посилання (збирається garbage collector)
const weakMap = new WeakMap();
let obj = { name: 'test' };
weakMap.set(obj, 'metadata');
console.log(weakMap.get(obj)); // metadata

// Коли obj буде видалено, запис з WeakMap також буде видалено автоматично
// obj = null; 

// WeakSet - тільки об'єкти, слабкі посилання
const weakSet = new WeakSet();
let person = { name: 'John' };
weakSet.add(person);
console.log(weakSet.has(person)); // true

// Використання WeakMap для приватних даних
console.log('\n=== WEAKMAP PRIVATE DATA ===');

const privateData = new WeakMap();

class User {
  constructor(name) {
    privateData.set(this, { name });
  }
  
  getName() {
    return privateData.get(this).name;
  }
}

const user = new User('Андрій');
console.log(user.getName()); // Андрій
// console.log(user.name); // undefined (приватне)
