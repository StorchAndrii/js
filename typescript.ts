// ============================================
// TYPESCRIPT - ТИПИ, GENERICS, UTILITY TYPES
// ============================================


/*
TYPESCRIPT - надмножина JavaScript з статичною типізацією.

ПЕРЕВАГИ:
✅ Виявлення помилок на етапі компіляції
✅ Автодоповнення в IDE
✅ Самодокументування коду
✅ Краща підтримка великих проектів
✅ Refactoring без страху
*/

// ═══════════════════════════════════════════════
// 1. БАЗОВІ ТИПИ
// ═══════════════════════════════════════════════

// Примітивні типи
let isDone: boolean = false;
let age: number = 25;
let username: string = "Олег";
let notDefined: undefined = undefined;
let empty: null = null;

// Symbol та BigInt
let sym: symbol = Symbol("key");
let big: bigint = 100n;

// Масиви
let numbers: number[] = [1, 2, 3];
let strings: Array<string> = ["a", "b", "c"]; // Альтернативний синтаксис

// Tuple (кортеж) - масив з фіксованою кількістю та типами
let tuple: [string, number] = ["Олег", 25];
let tuple2: [string, number, boolean] = ["Марія", 30, true];

// Enum (перелічення)
enum Color {
    Red,      // 0
    Green,    // 1
    Blue      // 2
}

enum Status {
    Pending = "PENDING",
    Approved = "APPROVED",
    Rejected = "REJECTED"
}

let color: Color = Color.Red;
let status: Status = Status.Pending;

// Any - будь-який тип (УНИКАЙТЕ!)
let anything: any = 42;
anything = "text";
anything = true; // Все OK, але втрачається типізація

// Unknown - безпечна альтернатива any
let userInput: unknown;
userInput = 5;
userInput = "hello";

// Потрібна перевірка перед використанням
if (typeof userInput === "string") {
    console.log(userInput.toUpperCase()); // ✅ OK
}

// Void - відсутність значення (для функцій)
function logMessage(message: string): void {
    console.log(message);
    // Нічого не повертає
}

// Never - функція ніколи не завершується
function throwError(message: string): never {
    throw new Error(message);
    // Ніколи не повертає значення
}

function infiniteLoop(): never {
    while (true) {
        // Нескінченний цикл
    }
}

// ═══════════════════════════════════════════════
// 2. OBJECT TYPES (ОБ'ЄКТНІ ТИПИ)
// ═══════════════════════════════════════════════

// Інлайн тип об'єкта
let user: { name: string; age: number } = {
    name: "Олег",
    age: 25
};

// Interface (інтерфейс) - описує форму об'єкта
interface User {
    id: number;
    name: string;
    email: string;
    age?: number;          // Опціональна властивість
    readonly role: string; // Тільки для читання
}

const user1: User = {
    id: 1,
    name: "Олег",
    email: "oleg@example.com",
    role: "admin"
};

// user1.role = "user"; // ❌ Error: Cannot assign to 'role' because it is a read-only property

// Type Alias (псевдонім типу)
type Point = {
    x: number;
    y: number;
};

type ID = string | number; // Union type

const point: Point = { x: 10, y: 20 };
const id: ID = 123; // або "abc123"

// INTERFACE vs TYPE

/*
┌────────────────────────────────────────────────────────┐
│ INTERFACE                  │ TYPE                      │
├────────────────────────────┼───────────────────────────┤
│ ✅ Може бути розширений    │ ❌ Не може бути розширений│
│ ✅ Declaration merging     │ ❌ Без merging            │
│ ✅ Implements в класах     │ ✅ Implements в класах    │
│ ❌ Тільки об'єкти          │ ✅ Union, Tuple, Primitive│
└────────────────────────────┴───────────────────────────┘

РЕКОМЕНДАЦІЯ: Interface для об'єктів, Type для всього іншого
*/

// Розширення Interface
interface Animal {
    name: string;
}

interface Dog extends Animal {
    breed: string;
}

const dog: Dog = {
    name: "Рекс",
    breed: "Лабрадор"
};

// Declaration Merging (об'єднання декларацій)
interface Window {
    myCustomProperty: string;
}

interface Window {
    anotherProperty: number;
}

// Обидва властивості є в Window

// Index Signature (індексна сигнатура)
interface Dictionary {
    [key: string]: number;
}

const scores: Dictionary = {
    math: 95,
    english: 87,
    science: 92
};

// ═══════════════════════════════════════════════
// 3. UNION ТА INTERSECTION TYPES
// ═══════════════════════════════════════════════

// UNION (об'єднання) - "або"
type StringOrNumber = string | number;

let value: StringOrNumber;
value = "hello";  // ✅
value = 42;       // ✅
// value = true;  // ❌ Error

// Літеральні типи
type Direction = "left" | "right" | "up" | "down";
type Status2 = "pending" | "approved" | "rejected";

let direction: Direction = "left";   // ✅
// direction = "forward";  // ❌ Error

// Union з об'єктами
type Success = {
    success: true;
    data: any;
};

type Error = {
    success: false;
    error: string;
};

type Response = Success | Error;

function handleResponse(response: Response) {
    if (response.success) {
        console.log(response.data); // Type narrowing
    } else {
        console.log(response.error);
    }
}

// INTERSECTION (перетин) - "і"
type HasName = {
    name: string;
};

type HasAge = {
    age: number;
};

type Person = HasName & HasAge;

const person: Person = {
    name: "Олег",  // ✅ Потрібно обидва
    age: 25
};

// Комбінація
type Admin = User & {
    permissions: string[];
};

// ═══════════════════════════════════════════════
// 4. FUNCTIONS (ФУНКЦІЇ)
// ═══════════════════════════════════════════════

// Типізація параметрів та повернення
function add(a: number, b: number): number {
    return a + b;
}

// Опціональні параметри
function greet(name: string, greeting?: string): string {
    return `${greeting || "Привіт"}, ${name}!`;
}

// Параметри за замовчуванням
function createUser(name: string, age: number = 18): User {
    return { id: 1, name, email: "", age, role: "user" };
}

// Rest параметри
function sum(...numbers: number[]): number {
    return numbers.reduce((acc, n) => acc + n, 0);
}

// Function Type (тип функції)
type MathOperation = (a: number, b: number) => number;

const multiply: MathOperation = (a, b) => a * b;
const divide: MathOperation = (a, b) => a / b;

// Overloading (перевантаження)
function getValue(id: number): User;
function getValue(email: string): User;
function getValue(idOrEmail: number | string): User {
    // Реалізація
    return { id: 1, name: "", email: "", role: "user" };
}

const user2 = getValue(123);       // User
const user3 = getValue("a@b.com"); // User

// ═══════════════════════════════════════════════
// 5. GENERICS (УЗАГАЛЬНЕНІ ТИПИ)
// ═══════════════════════════════════════════════

/*
GENERICS - дозволяють створювати компоненти, які працюють
з різними типами, зберігаючи типобезпеку.

Синтаксис: <T> - де T це параметр типу
*/

// Проста generic функція
function identity<T>(value: T): T {
    return value;
}

const num = identity<number>(42);       // number
const str = identity<string>("hello");  // string
const bool = identity(true);            // boolean (автовиведення)

// Generic масив
function firstElement<T>(arr: T[]): T | undefined {
    return arr[0];
}

const first = firstElement([1, 2, 3]);      // number
const firstStr = firstElement(["a", "b"]); // string

// Generic з множинними параметрами
function pair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

const p1 = pair<string, number>("age", 25);     // [string, number]
const p2 = pair("name", "Олег");                // ["name", "Олег"] автовиведення

// Generic Interface
interface Box<T> {
    value: T;
}

const numberBox: Box<number> = { value: 42 };
const stringBox: Box<string> = { value: "hello" };

// Generic Class
class Container<T> {
    private value: T;
    
    constructor(value: T) {
        this.value = value;
    }
    
    getValue(): T {
        return this.value;
    }
    
    setValue(value: T): void {
        this.value = value;
    }
}

const numContainer = new Container<number>(100);
console.log(numContainer.getValue()); // 100

const strContainer = new Container("hello");
strContainer.setValue("world");

// Generic Constraints (обмеження)
interface HasLength {
    length: number;
}

function logLength<T extends HasLength>(item: T): void {
    console.log(item.length);
}

logLength("hello");        // ✅ string має length
logLength([1, 2, 3]);      // ✅ array має length
// logLength(123);         // ❌ Error: number не має length

// Використання параметру типу в обмеженні
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const person2 = { name: "Олег", age: 25 };
const name = getProperty(person2, "name");  // "Олег": string
const age2 = getProperty(person2, "age");   // 25: number
// getProperty(person2, "email");  // ❌ Error

// ═══════════════════════════════════════════════
// 6. UTILITY TYPES (ДОПОМІЖНІ ТИПИ)
// ═══════════════════════════════════════════════

/*
TypeScript надає вбудовані utility types для трансформації типів
*/

interface Todo {
    title: string;
    description: string;
    completed: boolean;
    createdAt: Date;
}

// Partial<T> - всі властивості стають опціональними
type PartialTodo = Partial<Todo>;
// {
//     title?: string;
//     description?: string;
//     completed?: boolean;
//     createdAt?: Date;
// }

function updateTodo(todo: Todo, updates: Partial<Todo>): Todo {
    return { ...todo, ...updates };
}

// Required<T> - всі властивості стають обов'язковими
type RequiredTodo = Required<PartialTodo>; // Назад до Todo

// Readonly<T> - всі властивості тільки для читання
type ReadonlyTodo = Readonly<Todo>;

const todo: ReadonlyTodo = {
    title: "Learn TS",
    description: "Study",
    completed: false,
    createdAt: new Date()
};

// todo.completed = true; // ❌ Error: readonly

// Pick<T, K> - вибрати певні властивості
type TodoPreview = Pick<Todo, "title" | "completed">;
// {
//     title: string;
//     completed: boolean;
// }

// Omit<T, K> - виключити певні властивості
type TodoWithoutDate = Omit<Todo, "createdAt">;
// {
//     title: string;
//     description: string;
//     completed: boolean;
// }

// Record<K, T> - створити об'єкт з ключами K та значеннями T
type PageInfo = {
    title: string;
    url: string;
};

type Pages = Record<"home" | "about" | "contact", PageInfo>;
// {
//     home: PageInfo;
//     about: PageInfo;
//     contact: PageInfo;
// }

const pages: Pages = {
    home: { title: "Головна", url: "/" },
    about: { title: "Про нас", url: "/about" },
    contact: { title: "Контакти", url: "/contact" }
};

// Exclude<T, U> - виключити типи з union
type T1 = "a" | "b" | "c";
type T2 = Exclude<T1, "a">;  // "b" | "c"

// Extract<T, U> - вибрати типи з union
type T3 = Extract<T1, "a" | "f">;  // "a"

// NonNullable<T> - виключити null та undefined
type T4 = string | number | null | undefined;
type T5 = NonNullable<T4>;  // string | number

// ReturnType<T> - тип повернення функції
function getUser() {
    return { name: "Олег", age: 25 };
}

type UserReturnType = ReturnType<typeof getUser>;
// { name: string; age: number; }

// Parameters<T> - типи параметрів функції
function createUser2(name: string, age: number) {
    return { name, age };
}

type CreateUserParams = Parameters<typeof createUser2>;
// [name: string, age: number]

// Awaited<T> - розгортає Promise
type PromiseString = Promise<string>;
type AwaitedString = Awaited<PromiseString>;  // string

type NestedPromise = Promise<Promise<number>>;
type AwaitedNumber = Awaited<NestedPromise>;  // number

// ═══════════════════════════════════════════════
// 7. NEVER ТА UNKNOWN
// ═══════════════════════════════════════════════

/*
NEVER - тип, який ніколи не може мати значення

Використовується для:
1. Функцій, що ніколи не повертають значення
2. Exhaustive checks (перевірка всіх варіантів)
3. Type guards
*/

// Функція що кидає помилку
function fail(message: string): never {
    throw new Error(message);
}

// Нескінченний цикл
function loop(): never {
    while (true) {}
}

// Exhaustive check (витяжна перевірка)
type Shape = 
    | { kind: "circle"; radius: number }
    | { kind: "square"; size: number }
    | { kind: "rectangle"; width: number; height: number };

function getArea(shape: Shape): number {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "square":
            return shape.size ** 2;
        case "rectangle":
            return shape.width * shape.height;
        default:
            // Якщо додали новий тип фігури, але забули case,
            // TS викличе помилку тут
            const _exhaustiveCheck: never = shape;
            return _exhaustiveCheck;
    }
}

// never в Union Types
type NonEmptyString = string & { __brand: "NonEmptyString" };

function assertNever(value: never): never {
    throw new Error(`Unexpected value: ${value}`);
}

/*
UNKNOWN - безпечна альтернатива any

Відмінності:
- any - можна робити що завгодно (НЕБЕЗПЕЧНО)
- unknown - потрібна перевірка типу перед використанням (БЕЗПЕЧНО)
*/

// any - все дозволено
let anyValue: any;
anyValue.foo.bar;           // ✅ OK (помилка в runtime)
anyValue();                 // ✅ OK
anyValue[0];                // ✅ OK

// unknown - потрібна перевірка
let unknownValue: unknown;
// unknownValue.foo;        // ❌ Error
// unknownValue();          // ❌ Error

// Type narrowing (звуження типу)
if (typeof unknownValue === "string") {
    console.log(unknownValue.toUpperCase()); // ✅ OK
}

if (typeof unknownValue === "number") {
    console.log(unknownValue.toFixed(2)); // ✅ OK
}

// Type guards (захисники типу)
function isString(value: unknown): value is string {
    return typeof value === "string";
}

if (isString(unknownValue)) {
    console.log(unknownValue.toUpperCase()); // ✅ OK
}

// Unknown в funkcjach
function processValue(value: unknown): string {
    if (typeof value === "string") {
        return value;
    } else if (typeof value === "number") {
        return value.toString();
    } else if (typeof value === "boolean") {
        return value ? "true" : "false";
    } else {
        return "Unknown";
    }
}

// ═══════════════════════════════════════════════
// 8. ADVANCED TYPES (ПРОСУНУТІ ТИПИ)
// ═══════════════════════════════════════════════

// Mapped Types (відображувані типи)
type Nullable<T> = {
    [P in keyof T]: T[P] | null;
};

interface User2 {
    name: string;
    age: number;
}

type NullableUser = Nullable<User2>;
// {
//     name: string | null;
//     age: number | null;
// }

// Conditional Types (умовні типи)
type IsString<T> = T extends string ? true : false;

type Test1 = IsString<string>;  // true
type Test2 = IsString<number>;  // false

// Практичний приклад
type TypeName<T> = 
    T extends string ? "string" :
    T extends number ? "number" :
    T extends boolean ? "boolean" :
    T extends undefined ? "undefined" :
    T extends Function ? "function" :
    "object";

type T6 = TypeName<string>;    // "string"
type T7 = TypeName<"hello">;   // "string"
type T8 = TypeName<() => void>; // "function"

// infer keyword (виведення типу)
type GetReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function foo(): string {
    return "hello";
}

type FooReturn = GetReturnType<typeof foo>; // string

// Template Literal Types (шаблонні літеральні типи)
type EventName = "click" | "focus" | "blur";
type HandlerName = `on${Capitalize<EventName>}`;
// "onClick" | "onFocus" | "onBlur"

type Getters<T> = {
    [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]
};

interface Person3 {
    name: string;
    age: number;
}

type PersonGetters = Getters<Person3>;
// {
//     getName: () => string;
//     getAge: () => number;
// }

// ═══════════════════════════════════════════════
// 9. TYPE NARROWING (ЗВУЖЕННЯ ТИПУ)
// ═══════════════════════════════════════════════

// typeof guards
function printValue(value: string | number) {
    if (typeof value === "string") {
        console.log(value.toUpperCase()); // value: string
    } else {
        console.log(value.toFixed(2)); // value: number
    }
}

// instanceof guards
class Dog2 {
    bark() { console.log("Гав!"); }
}

class Cat {
    meow() { console.log("Мяу!"); }
}

function makeSound(animal: Dog2 | Cat) {
    if (animal instanceof Dog2) {
        animal.bark(); // animal: Dog
    } else {
        animal.meow(); // animal: Cat
    }
}

// in operator
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
    if ("swim" in animal) {
        animal.swim(); // animal: Fish
    } else {
        animal.fly(); // animal: Bird
    }
}

// Discriminated Unions (дискримінантні об'єднання)
type ActionType =
    | { type: "ADD_TODO"; text: string }
    | { type: "REMOVE_TODO"; id: number }
    | { type: "TOGGLE_TODO"; id: number };

function reducer(state: any, action: ActionType) {
    switch (action.type) {
        case "ADD_TODO":
            // action.text доступний
            return { ...state, todos: [...state.todos, action.text] };
        case "REMOVE_TODO":
            // action.id доступний
            return { ...state, todos: state.todos.filter((t: any) => t.id !== action.id) };
        case "TOGGLE_TODO":
            // action.id доступний
            return state;
    }
}

// Custom type guards
interface Admin2 {
    role: "admin";
    permissions: string[];
}

interface User4 {
    role: "user";
}

type Person4 = Admin2 | User4;

function isAdmin(person: Person4): person is Admin2 {
    return person.role === "admin";
}

function checkPermissions(person: Person4) {
    if (isAdmin(person)) {
        console.log(person.permissions); // person: Admin
    } else {
        // person: User
    }
}

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│                    TYPESCRIPT ТИПИ                             │
└────────────────────────────────────────────────────────────────┘

БАЗОВІ ТИПИ:
- boolean, number, string, null, undefined
- symbol, bigint
- array, tuple
- enum
- void, never, unknown, any

OБ'ЄКТНІ ТИПИ:
- interface - для опису об'єктів
- type - для всього (union, intersection, тощо)
- class - для ООП

КОМПОЗИЦІЯ ТИПІВ:
- Union (|) - "або"
- Intersection (&) - "і"
- Literal types - конкретні значення

GENERICS:
- <T> - параметр типу
- Constraints - обмеження (<T extends Type>)
- Multiple parameters - <T, U, V>

UTILITY TYPES:
- Partial, Required, Readonly
- Pick, Omit, Record
- Exclude, Extract, NonNullable
- ReturnType, Parameters, Awaited

СПЕЦІАЛЬНІ ТИПИ:
- never - ніколи не має значення
- unknown - безпечний any
- any - будь-який тип (УНИКАЙТЕ!)

ADVANCED:
- Mapped Types - трансформація типів
- Conditional Types - умовні типи
- Template Literal Types - шаблонні типи
- Discriminated Unions - дискримінантні об'єднання

TYPE NARROWING:
- typeof guards
- instanceof guards
- in operator
- Custom type guards (is keyword)

BEST PRACTICES:
✅ Використовуйте strict mode (tsconfig.json)
✅ Уникайте any (використовуйте unknown)
✅ Використовуйте літеральні типи
✅ Створюйте utility types для повторюваних патернів
✅ Використовуйте generics для переповторюваності
✅ Документуйте складні типи коментарями
✅ Використовуйте type guards для звуження
✅ Prefer interface для публічних API
✅ Prefer type для complex types

АНТИПАТЕРНИ:
❌ Зловживання any
❌ Ігнорування помилок (@ts-ignore)
❌ Дублювання типів (DRY!)
❌ Overcomplicated generic types
❌ Type assertions без потреби (as Type)

REACT + TYPESCRIPT:

// Props
interface Props {
    name: string;
    age?: number;
    onClick: (e: React.MouseEvent) => void;
}

function Component({ name, age, onClick }: Props) {
    return <button onClick={onClick}>{name}, {age}</button>;
}

// State
const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User | null>(null);

// Generics
function useLocalStorage<T>(key: string, initialValue: T) {
    // ...
}

ІНСТРУМЕНТИ:
- TypeScript Compiler (tsc)
- ts-node для запуску TS файлів
- @types/* для типів бібліотек
- DefinitelyTyped - репозиторій типів
*/

console.log('--- КІНЕЦЬ ---');
