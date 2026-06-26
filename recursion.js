// ==================== РЕКУРСІЯ (RECURSION) ====================

// Рекурсія - це коли функція викликає сама себе
// Кожна рекурсивна функція має:
// 1. Базовий випадок (base case) - умова виходу
// 2. Рекурсивний випадок (recursive case) - виклик функції

console.log('=== БАЗОВИЙ ПРИКЛАД ===');

// Зворотній відлік
function countdown(n) {
  // Базовий випадок
  if (n <= 0) {
    console.log('Готово!');
    return;
  }
  
  // Рекурсивний випадок
  console.log(n);
  countdown(n - 1);
}

countdown(5);
// 5, 4, 3, 2, 1, Готово!

console.log('\n=== ФАКТОРІАЛ ===');

// Факторіал: n! = n * (n-1) * (n-2) * ... * 1
// 5! = 5 * 4 * 3 * 2 * 1 = 120

function factorial(n) {
  // Базовий випадок
  if (n === 0 || n === 1) {
    return 1;
  }
  
  // Рекурсивний випадок
  return n * factorial(n - 1);
}

console.log('5! =', factorial(5)); // 120
console.log('3! =', factorial(3)); // 6

// Як це працює:
// factorial(5)
//   5 * factorial(4)
//     4 * factorial(3)
//       3 * factorial(2)
//         2 * factorial(1)
//           1  ← базовий випадок
//         2 * 1 = 2
//       3 * 2 = 6
//     4 * 6 = 24
//   5 * 24 = 120

console.log('\n=== ЧИСЛА ФІБОНАЧЧІ ===');

// Послідовність Фібоначчі: 0, 1, 1, 2, 3, 5, 8, 13, 21...
// F(n) = F(n-1) + F(n-2)

function fibonacci(n) {
  // Базові випадки
  if (n === 0) return 0;
  if (n === 1) return 1;
  
  // Рекурсивний випадок
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log('Fibonacci(6):', fibonacci(6)); // 8
console.log('Fibonacci(10):', fibonacci(10)); // 55

// Візуалізація для fibonacci(5):
//                    fib(5)
//                  /        \
//             fib(4)          fib(3)
//            /      \        /      \
//        fib(3)   fib(2)  fib(2)   fib(1)
//       /    \    /   \    /   \
//   fib(2) fib(1) ... ...  ...  ...

console.log('\n=== СУМА ЧИСЕЛ МАСИВУ ===');

function sumArray(arr) {
  // Базовий випадок - порожній масив
  if (arr.length === 0) {
    return 0;
  }
  
  // Рекурсивний випадок
  return arr[0] + sumArray(arr.slice(1));
}

console.log('Сума [1,2,3,4,5]:', sumArray([1, 2, 3, 4, 5])); // 15

console.log('\n=== СТЕПІНЬ ЧИСЛА ===');

// power(2, 3) = 2 * 2 * 2 = 8
function power(base, exponent) {
  // Базовий випадок
  if (exponent === 0) {
    return 1;
  }
  
  // Рекурсивний випадок
  return base * power(base, exponent - 1);
}

console.log('2^3 =', power(2, 3)); // 8
console.log('5^4 =', power(5, 4)); // 625

console.log('\n=== ПЕРЕВЕРНУТИ РЯДОК ===');

function reverseString(str) {
  // Базовий випадок
  if (str === '') {
    return '';
  }
  
  // Рекурсивний випадок
  return reverseString(str.slice(1)) + str[0];
}

console.log(reverseString('hello')); // olleh
console.log(reverseString('JavaScript')); // tpircSavaJ

// Покрокова візуалізація для 'abc':
// reverseString('abc')
//   reverseString('bc') + 'a'
//     reverseString('c') + 'b' + 'a'
//       reverseString('') + 'c' + 'b' + 'a'
//         '' + 'c' + 'b' + 'a' = 'cba'

console.log('\n=== ПАЛІНДРОМ ===');

function isPalindrome(str) {
  // Очистка рядка
  str = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  // Базові випадки
  if (str.length <= 1) {
    return true;
  }
  
  // Перевірка першого та останнього символів
  if (str[0] !== str[str.length - 1]) {
    return false;
  }
  
  // Рекурсивна перевірка середини
  return isPalindrome(str.slice(1, -1));
}

console.log('racecar:', isPalindrome('racecar')); // true
console.log('hello:', isPalindrome('hello')); // false
console.log('A man a plan a canal Panama:', isPalindrome('A man a plan a canal Panama')); // true

console.log('\n=== ОБХІД ДЕРЕВА (TREE TRAVERSAL) ===');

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
        { value: 6, children: [] },
        { value: 7, children: [] }
      ]
    }
  ]
};

// Глибинний обхід (DFS)
function traverseTree(node) {
  console.log(node.value);
  
  // Рекурсивно обходимо всі дочірні вузли
  for (let child of node.children) {
    traverseTree(child);
  }
}

console.log('Обхід дерева:');
traverseTree(tree); // 1, 2, 4, 5, 3, 6, 7

console.log('\n=== FLATTEN ARRAY (СПЛОЩЕННЯ) ===');

// Сплощення вкладених масивів
function flatten(arr) {
  let result = [];
  
  for (let item of arr) {
    if (Array.isArray(item)) {
      // Рекурсивно сплощуємо вкладений масив
      result = result.concat(flatten(item));
    } else {
      result.push(item);
    }
  }
  
  return result;
}

const nested = [1, [2, 3, [4, 5]], 6, [7, [8, 9]]];
console.log('Вкладений:', nested);
console.log('Сплощений:', flatten(nested)); // [1, 2, 3, 4, 5, 6, 7, 8, 9]

console.log('\n=== СУМА ЗАДАНОГО ЧИСЛА ===');

// Перевірка чи можна отримати target з елементів масиву
function canSum(target, numbers) {
  // Базові випадки
  if (target === 0) return true;
  if (target < 0) return false;
  
  // Пробуємо кожне число
  for (let num of numbers) {
    if (canSum(target - num, numbers)) {
      return true;
    }
  }
  
  return false;
}

console.log('canSum(7, [2,3]):', canSum(7, [2, 3])); // true (3+2+2)
console.log('canSum(7, [5,3,4,7]):', canSum(7, [5, 3, 4, 7])); // true
console.log('canSum(7, [2,4]):', canSum(7, [2, 4])); // false

console.log('\n=== BINARY SEARCH (БІНАРНИЙ ПОШУК) ===');

function binarySearch(arr, target, left = 0, right = arr.length - 1) {
  // Базовий випадок - не знайдено
  if (left > right) {
    return -1;
  }
  
  const mid = Math.floor((left + right) / 2);
  
  // Базовий випадок - знайдено
  if (arr[mid] === target) {
    return mid;
  }
  
  // Рекурсивні випадки
  if (arr[mid] > target) {
    return binarySearch(arr, target, left, mid - 1);
  } else {
    return binarySearch(arr, target, mid + 1, right);
  }
}

const sortedArr = [1, 3, 5, 7, 9, 11, 13, 15];
console.log('Індекс 7:', binarySearch(sortedArr, 7)); // 3
console.log('Індекс 15:', binarySearch(sortedArr, 15)); // 7
console.log('Індекс 4:', binarySearch(sortedArr, 4)); // -1

console.log('\n=== RECURSION vs ITERATION ===');

// Рекурсія
function sumRecursive(n) {
  if (n === 0) return 0;
  return n + sumRecursive(n - 1);
}

// Ітерація
function sumIterative(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

console.log('Рекурсія sum(100):', sumRecursive(100));
console.log('Ітерація sum(100):', sumIterative(100));

// Переваги рекурсії:
// - Чистіший код для деяких задач (дерева, графи)
// - Легше для зрозуміння математичних формул

// Недоліки рекурсії:
// - Використовує більше пам'яті (call stack)
// - Може призвести до stack overflow
// - Повільніше за ітерацію

console.log('\n=== МЕМОІЗАЦІЯ (Оптимізація рекурсії) ===');

// Неоптимізована версія
function fibSlow(n) {
  if (n <= 1) return n;
  return fibSlow(n - 1) + fibSlow(n - 2);
}

// Оптимізована з мемоізацією
function fibFast(n, memo = {}) {
  // Перевірка в кеші
  if (n in memo) return memo[n];
  
  // Базові випадки
  if (n <= 1) return n;
  
  // Зберігаємо результат
  memo[n] = fibFast(n - 1, memo) + fibFast(n - 2, memo);
  return memo[n];
}

console.time('Fibonacci slow');
console.log('fibSlow(30):', fibSlow(30));
console.timeEnd('Fibonacci slow');

console.time('Fibonacci fast');
console.log('fibFast(30):', fibFast(30));
console.timeEnd('Fibonacci fast');

console.log('\n=== ГЛИБОКЕ КЛОНУВАННЯ ОБ\'ЄКТА ===');

function deepClone(obj) {
  // Базові випадки
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  // Масив
  if (Array.isArray(obj)) {
    return obj.map(item => deepClone(item));
  }
  
  // Об'єкт
  const cloned = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  
  return cloned;
}

const original = {
  name: 'John',
  address: {
    city: 'Kyiv',
    country: 'Ukraine'
  },
  hobbies: ['reading', 'coding']
};

const cloned = deepClone(original);
cloned.address.city = 'Lviv';

console.log('Original city:', original.address.city); // Kyiv
console.log('Cloned city:', cloned.address.city); // Lviv

console.log('\n=== ПЕРМУТАЦІЇ (PERМUTATIONS) ===');

// Всі можливі комбінації елементів масиву
function permutations(arr) {
  // Базовий випадок
  if (arr.length === 0) return [[]];
  if (arr.length === 1) return [arr];
  
  const result = [];
  
  for (let i = 0; i < arr.length; i++) {
    const current = arr[i];
    const remaining = arr.slice(0, i).concat(arr.slice(i + 1));
    const remainingPerms = permutations(remaining);
    
    for (let perm of remainingPerms) {
      result.push([current, ...perm]);
    }
  }
  
  return result;
}

console.log('Пермутації [1,2,3]:');
console.log(permutations([1, 2, 3]));
// [[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]]

console.log('\n=== ПОРАДИ ПРИ РОБОТІ З РЕКУРСІЄЮ ===');
console.log(`
1. Завжди визначайте базовий випадок
2. Кожен рекурсивний виклик має наближатися до базового випадку
3. Використовуйте мемоізацію для оптимізації
4. Стежте за глибиною рекурсії (stack overflow)
5. Для простих циклів краще використовувати ітерацію
6. Рекурсія ідеальна для:
   - Обробки деревоподібних структур
   - Алгоритмів "розділяй і володарюй"
   - Задач з природною рекурсивною структурою
`);
