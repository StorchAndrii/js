// ============================================
// КОРТЕЖІ (TUPLES) в TypeScript
// ============================================

// Кортеж - це масив фіксованої довжини, де кожен елемент має свій тип
// На відміну від звичайних масивів, кортежі мають чітко визначену структуру

// ============================================
// 1. БАЗОВІ КОРТЕЖІ
// ============================================

// Простий кортеж з двох елементів
let user: [string, number];
user = ["Alice", 25]; // ✅ Правильно
// user = [25, "Alice"]; // ❌ Помилка: типи не відповідають порядку

// Кортеж з різними типами
let response: [number, string, boolean];
response = [200, "OK", true];

// Доступ до елементів
console.log(user[0]); // "Alice" - TypeScript знає що це string
console.log(user[1]); // 25 - TypeScript знає що це number

// ============================================
// 2. READONLY КОРТЕЖІ
// ============================================

// Readonly кортежі не можна змінювати після створення
const coordinates: readonly [number, number] = [10, 20];
// coordinates[0] = 30; // ❌ Помилка: не можна змінювати
// coordinates.push(40); // ❌ Помилка: не можна додавати

// Альтернативний синтаксис
type Point = readonly [number, number];
const point: Point = [5, 15];

// ============================================
// 3. OPTIONAL ЕЛЕМЕНТИ
// ============================================

// Елементи кортежу можуть бути опціональними
type UserInfo = [string, number, string?]; // третій елемент опціональний

const user1: UserInfo = ["Bob", 30, "bob@example.com"];
const user2: UserInfo = ["Charlie", 25]; // email опціональний

// ============================================
// 4. REST ЕЛЕМЕНТИ
// ============================================

// Кортежі можуть мати rest елементи
type StringNumberBooleans = [string, number, ...boolean[]];

const a: StringNumberBooleans = ["hello", 1];
const b: StringNumberBooleans = ["world", 2, true];
const c: StringNumberBooleans = ["test", 3, true, false, true];

// Rest елемент може бути в середині
type RestInMiddle = [string, ...number[], boolean];
const d: RestInMiddle = ["start", true]; 
const e: RestInMiddle = ["start", 1, 2, 3, true];

// ============================================
// 5. NAMED TUPLES (TypeScript 4.0+)
// ============================================

// Іменовані кортежі покращують читабельність
type User = [name: string, age: number, email?: string];
type Range = [start: number, end: number];

const userNamed: User = ["Diana", 28, "diana@example.com"];
const range: Range = [0, 100];

// ============================================
// 6. ПРАКТИЧНІ ПРИКЛАДИ
// ============================================

// Повернення декількох значень з функції
function getUser(): [string, number, boolean] {
  return ["John", 30, true];
}

const [name, age, isActive] = getUser();
console.log(`${name} is ${age} years old`);

// Координати
type Coordinates = [latitude: number, longitude: number];
function getLocation(): Coordinates {
  return [50.4501, 30.5234]; // Київ
}

// Пара ключ-значення
type Entry<K, V> = [key: K, value: V];
const entries: Entry<string, number>[] = [
  ["apples", 5],
  ["oranges", 10],
  ["bananas", 3]
];

// ============================================
// 7. ДЕСТРУКТУРИЗАЦІЯ КОРТЕЖІВ
// ============================================

const person: [string, number, string] = ["Emily", 27, "engineer"];

// Повна деструктуризація
const [personName, personAge, personJob] = person;

// Часткова деструктуризація
const [firstName, ...rest] = person;
console.log(firstName); // "Emily"
console.log(rest); // [27, "engineer"]

// Пропуск елементів
const [, , job] = person;
console.log(job); // "engineer"

// ============================================
// 8. КОРТЕЖІ VS МАСИВИ
// ============================================

// Масив - однорідна колекція, довжина змінна
const numbers: number[] = [1, 2, 3];
numbers.push(4); // ✅ OK

// Кортеж - гетерогенна колекція, довжина фіксована
const tuple: [number, string] = [1, "one"];
// tuple.push("two"); // ⚠️ TypeScript дозволяє, але не рекомендується

// ============================================
// 9. ТИПОВІ ПАТТЕРНИ ВИКОРИСТАННЯ
// ============================================

// 1. Стан React (useState повертає кортеж)
type State<T> = [T, (value: T) => void];
function useState<T>(initial: T): State<T> {
  let value = initial;
  const setValue = (newValue: T) => { value = newValue; };
  return [value, setValue];
}

// 2. Результат з помилкою (паттерн Go)
type Result<T, E> = [data: T | null, error: E | null];

function divide(a: number, b: number): Result<number, string> {
  if (b === 0) {
    return [null, "Division by zero"];
  }
  return [a / b, null];
}

const [result, error] = divide(10, 2);
if (error) {
  console.error(error);
} else {
  console.log(result);
}

// 3. Діапазон/Range
type DateRange = [startDate: Date, endDate: Date];
const vacationRange: DateRange = [
  new Date("2026-07-01"),
  new Date("2026-07-14")
];

// 4. RGB колір
type RGB = [red: number, green: number, blue: number];
const primaryBlue: RGB = [0, 123, 255];

// ============================================
// 10. GENERIC КОРТЕЖІ
// ============================================

// Кортеж з generic типами
type Pair<T, U> = [first: T, second: U];

const stringNumber: Pair<string, number> = ["age", 30];
const booleanString: Pair<boolean, string> = [true, "active"];

// Функція що працює з generic кортежами
function swap<T, U>(pair: [T, U]): [U, T] {
  return [pair[1], pair[0]];
}

const original: [string, number] = ["hello", 42];
const swapped = swap(original); // [42, "hello"]

// ============================================
// 11. СКЛАДНІ КОРТЕЖІ
// ============================================

// Вкладені кортежі
type Matrix = [[number, number], [number, number]];
const matrix: Matrix = [
  [1, 2],
  [3, 4]
];

// Кортеж з об'єктами
type UserTuple = [
  id: number,
  profile: { name: string; email: string },
  active: boolean
];

const userData: UserTuple = [
  1,
  { name: "Frank", email: "frank@example.com" },
  true
];

// ============================================
// 12. LABELLED TUPLES В UNION TYPES
// ============================================

type SuccessResponse = [success: true, data: any];
type ErrorResponse = [success: false, error: string];
type ApiResponse = SuccessResponse | ErrorResponse;

function handleResponse(response: ApiResponse) {
  if (response[0]) {
    console.log("Success:", response[1]);
  } else {
    console.error("Error:", response[1]);
  }
}

// ============================================
// 13. КОРИСНІ ТИПИ ДЛЯ РОБОТИ З КОРТЕЖАМИ
// ============================================

// Отримати перший елемент
type First<T extends any[]> = T extends [infer F, ...any[]] ? F : never;
type FirstOfUser = First<[string, number, boolean]>; // string

// Отримати останній елемент
type Last<T extends any[]> = T extends [...any[], infer L] ? L : never;
type LastOfUser = Last<[string, number, boolean]>; // boolean

// Довжина кортежу
type Length<T extends any[]> = T["length"];
type UserLength = Length<[string, number, boolean]>; // 3

// ============================================
// 14. ПРАКТИЧНИЙ ПРИКЛАД: HOOK ДЛЯ ФОРМИ
// ============================================

type FormState<T> = [
  value: T,
  setValue: (value: T) => void,
  reset: () => void
];

function useFormField<T>(initialValue: T): FormState<T> {
  let value = initialValue;
  
  const setValue = (newValue: T) => {
    value = newValue;
  };
  
  const reset = () => {
    value = initialValue;
  };
  
  return [value, setValue, reset];
}

// Використання
const [email, setEmail, resetEmail] = useFormField("");
setEmail("test@example.com");
console.log(email);
resetEmail();

// ============================================
// ВИСНОВКИ
// ============================================

/*
ПЕРЕВАГИ КОРТЕЖІВ:
✅ Чітко визначена структура
✅ Типобезпека для кожного елемента
✅ Зручні для повернення декількох значень
✅ Добре працюють з деструктуризацією
✅ Іменовані кортежі покращують читабельність

КОЛИ ВИКОРИСТОВУВАТИ:
✅ Повернення декількох значень з функції
✅ Фіксована кількість елементів різних типів
✅ Координати, RGB, діапазони
✅ Пари ключ-значення
✅ Результати операцій з помилками

КОЛИ НЕ ВИКОРИСТОВУВАТИ:
❌ Коли потрібна динамічна довжина → використовуйте масиви
❌ Коли структура складна → використовуйте об'єкти
❌ Коли потрібно багато елементів → об'єкт буде читабельнішим
*/
