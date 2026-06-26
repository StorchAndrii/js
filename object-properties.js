// ============================================
// ВЛАСТИВОСТІ ОБ'ЄКТІВ В JAVASCRIPT
// ============================================

/*
Властивість об'єкта - це пара "ключ: значення", де:
- Ключ (ім'я властивості) - рядок або Symbol
- Значення - будь-який тип даних JavaScript
*/

// ============================================
// 1. СТВОРЕННЯ ТА ДОСТУП ДО ВЛАСТИВОСТЕЙ
// ============================================

const user = {
    name: "Іван",
    age: 30,
    isAdmin: true
};

// Доступ через крапку (найпоширеніше)
console.log(user.name);        // "Іван"

// Доступ через квадратні дужки
console.log(user["age"]);      // 30

// Квадратні дужки дозволяють використовувати змінні
const property = "isAdmin";
console.log(user[property]);   // true

// Додавання нової властивості
user.email = "ivan@example.com";
user["phone"] = "+380501234567";

// Зміна існуючої властивості
user.age = 31;

// ============================================
// 2. ОБЧИСЛЮВАНІ ВЛАСТИВОСТІ (COMPUTED PROPERTIES)
// ============================================

// Ім'я властивості може обчислюватись динамічно
const propertyName = "color";

const car = {
    brand: "Tesla",
    [propertyName]: "red",              // обчислювана властивість
    ["year" + "Built"]: 2024,           // "yearBuilt": 2024
    [`model_${Date.now()}`]: "Model 3"  // з шаблонним рядком
};

console.log(car.color);                 // "red"
console.log(car.yearBuilt);             // 2024

// ============================================
// 3. СКОРОЧЕНИЙ СИНТАКСИС ВЛАСТИВОСТЕЙ
// ============================================

const firstName = "Марія";
const lastName = "Коваленко";

// Старий спосіб
const person1 = {
    firstName: firstName,
    lastName: lastName
};

// Скорочений синтаксис (ES6+)
const person2 = {
    firstName,    // автоматично firstName: firstName
    lastName      // автоматично lastName: lastName
};

console.log(person2.firstName);  // "Марія"

// ============================================
// 4. ПЕРЕВІРКА ІСНУВАННЯ ВЛАСТИВОСТІ
// ============================================

const product = {
    name: "Ноутбук",
    price: 25000,
    inStock: true
};

// Спосіб 1: Оператор in
console.log("name" in product);      // true
console.log("discount" in product);  // false

// Спосіб 2: hasOwnProperty (тільки власні властивості)
console.log(product.hasOwnProperty("price"));  // true
console.log(product.hasOwnProperty("toString")); // false (успадкована)

// Спосіб 3: Порівняння з undefined
console.log(product.name !== undefined);  // true
console.log(product.discount !== undefined);  // false

// ⚠️ Увага: цей спосіб може дати помилковий результат
const obj = { value: undefined };
console.log(obj.value !== undefined);  // false, хоча властивість є!
console.log("value" in obj);           // true ✅

// ============================================
// 5. ВИДАЛЕННЯ ВЛАСТИВОСТЕЙ
// ============================================

const book = {
    title: "JavaScript для початківців",
    author: "Іван Петренко",
    year: 2024,
    publisher: "Видавництво"
};

// Оператор delete
delete book.publisher;
console.log(book.publisher);  // undefined
console.log("publisher" in book);  // false

// ⚠️ delete не працює з властивостями в прототипі
delete book.toString;  // поверне true, але не видалить
console.log(book.toString);  // [Function: toString] - все ще є

// ============================================
// 6. ПЕРЕБІР ВЛАСТИВОСТЕЙ
// ============================================

const student = {
    name: "Олена",
    age: 22,
    course: 3,
    university: "КНУ"
};

// for...in - перебирає всі перелічувані властивості
console.log("\n=== for...in ===");
for (let key in student) {
    console.log(`${key}: ${student[key]}`);
}

// Object.keys() - масив власних ключів
console.log("\n=== Object.keys() ===");
const keys = Object.keys(student);
console.log(keys);  // ["name", "age", "course", "university"]

// Object.values() - масив власних значень
console.log("\n=== Object.values() ===");
const values = Object.values(student);
console.log(values);  // ["Олена", 22, 3, "КНУ"]

// Object.entries() - масив пар [ключ, значення]
console.log("\n=== Object.entries() ===");
const entries = Object.entries(student);
console.log(entries);
// [["name", "Олена"], ["age", 22], ["course", 3], ["university", "КНУ"]]

// Використання з деструктуризацією
for (let [key, value] of Object.entries(student)) {
    console.log(`${key}: ${value}`);
}

// ============================================
// 7. ДЕСКРИПТОРИ ВЛАСТИВОСТЕЙ
// ============================================

/*
Кожна властивість об'єкта має не тільки значення, але й 
спеціальні атрибути (дескриптори):
- value - значення властивості
- writable - чи можна змінювати (за замовчуванням true)
- enumerable - чи з'являється при переборі (за замовчуванням true)
- configurable - чи можна видаляти/змінювати дескриптори (за замовчуванням true)
*/

const employee = {};

// Детальне визначення властивості
Object.defineProperty(employee, "name", {
    value: "Петро Сидоренко",
    writable: true,      // можна змінювати
    enumerable: true,    // буде в for...in
    configurable: true   // можна видалити
});

// Отримання дескриптора властивості
const descriptor = Object.getOwnPropertyDescriptor(employee, "name");
console.log(descriptor);
// {
//   value: 'Петро Сидоренко',
//   writable: true,
//   enumerable: true,
//   configurable: true
// }

// ============================================
// 8. НЕЗМІННІ ВЛАСТИВОСТІ
// ============================================

const config = {};

// writable: false - властивість тільки для читання
Object.defineProperty(config, "apiKey", {
    value: "secret-key-123",
    writable: false,
    enumerable: true,
    configurable: true
});

console.log(config.apiKey);  // "secret-key-123"
config.apiKey = "new-key";   // ⚠️ В strict mode - помилка, інакше просто ігнорується
console.log(config.apiKey);  // "secret-key-123" - не змінилось

// ============================================
// 9. НЕПЕРЕЛІЧУВАНІ ВЛАСТИВОСТІ
// ============================================

const account = {
    login: "user123",
    email: "user@example.com"
};

// enumerable: false - властивість не з'явиться при переборі
Object.defineProperty(account, "password", {
    value: "hashed_password",
    writable: true,
    enumerable: false,  // не з'явиться в for...in та Object.keys()
    configurable: true
});

console.log("\n=== Перебір властивостей ===");
for (let key in account) {
    console.log(key);  // "login", "email" - password не виведеться
}

console.log(Object.keys(account));  // ["login", "email"]
console.log(account.password);      // "hashed_password" - властивість є!

// ============================================
// 10. НЕКОНФІГУРОВАНІ ВЛАСТИВОСТІ
// ============================================

const settings = {};

// configurable: false - властивість не можна видалити чи змінити дескриптори
Object.defineProperty(settings, "version", {
    value: "1.0.0",
    writable: true,
    enumerable: true,
    configurable: false  // не можна видалити чи змінити атрибути
});

delete settings.version;
console.log(settings.version);  // "1.0.0" - не видалилось

// ⚠️ Не можна змінити configurable з false на true
// Object.defineProperty(settings, "version", {
//     configurable: true  // Error!
// });

// Але можна змінити value (якщо writable: true)
settings.version = "2.0.0";
console.log(settings.version);  // "2.0.0"

// ============================================
// 11. ГЕТТЕРИ ТА СЕТТЕРИ
// ============================================

// Геттер та сеттер - це спеціальні властивості-функції

const person = {
    firstName: "Андрій",
    lastName: "Шевченко",
    
    // Геттер - викликається при читанні властивості
    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    },
    
    // Сеттер - викликається при записі властивості
    set fullName(value) {
        [this.firstName, this.lastName] = value.split(" ");
    }
};

console.log(person.fullName);  // "Андрій Шевченко" (геттер)

person.fullName = "Тарас Григоренко";  // сеттер
console.log(person.firstName);  // "Тарас"
console.log(person.lastName);   // "Григоренко"

// Визначення геттера/сеттера через defineProperty
const circle = {
    radius: 5
};

Object.defineProperty(circle, "area", {
    get() {
        return Math.PI * this.radius ** 2;
    },
    enumerable: true,
    configurable: true
});

console.log(circle.area);      // 78.53981633974483
circle.radius = 10;
console.log(circle.area);      // 314.1592653589793

// ============================================
// 12. ВЛАСТИВОСТІ-СИМВОЛИ
// ============================================

// Symbol дозволяє створювати унікальні ключі властивостей

const id = Symbol("id");
const name = Symbol("name");

const user2 = {
    [id]: 12345,
    [name]: "Користувач",
    email: "user@example.com"
};

console.log(user2[id]);         // 12345
console.log(user2[name]);       // "Користувач"

// Symbol-властивості не з'являються в звичайному переборі
console.log(Object.keys(user2));  // ["email"] - без символів
console.log(Object.getOwnPropertySymbols(user2));  // [Symbol(id), Symbol(name)]

// Використання для "прихованих" властивостей
const privateData = Symbol("privateData");

const instance = {
    publicProperty: "Доступно всім",
    [privateData]: "Приховані дані"
};

// ============================================
// 13. МНОЖИННЕ ВИЗНАЧЕННЯ ВЛАСТИВОСТЕЙ
// ============================================

const laptop = {};

// Object.defineProperties - визначення кількох властивостей
Object.defineProperties(laptop, {
    brand: {
        value: "Dell",
        writable: true,
        enumerable: true,
        configurable: true
    },
    model: {
        value: "XPS 15",
        writable: true,
        enumerable: true,
        configurable: true
    },
    serialNumber: {
        value: "SN123456",
        writable: false,     // не можна змінити
        enumerable: false,   // не з'явиться в переборі
        configurable: false  // не можна видалити
    }
});

// ============================================
// 14. КОПІЮВАННЯ ВЛАСТИВОСТЕЙ
// ============================================

const source = {
    name: "Джерело",
    value: 100
};

// Object.assign - поверхневе копіювання
const target1 = Object.assign({}, source);
console.log(target1);  // { name: "Джерело", value: 100 }

// Spread оператор - також поверхневе копіювання
const target2 = { ...source };
console.log(target2);  // { name: "Джерело", value: 100 }

// Об'єднання об'єктів
const defaults = { theme: "light", language: "uk" };
const userSettings = { theme: "dark" };
const finalSettings = { ...defaults, ...userSettings };
console.log(finalSettings);  // { theme: "dark", language: "uk" }

// ⚠️ Поверхневе копіювання не копіює вкладені об'єкти
const original = {
    name: "Оригінал",
    nested: { value: 42 }
};

const copy = { ...original };
copy.nested.value = 100;

console.log(original.nested.value);  // 100 ⚠️ Також змінилось!

// Глибоке копіювання
const deepCopy = JSON.parse(JSON.stringify(original));
// Або використовувати structuredClone() (сучасніші браузери)
const deepCopy2 = structuredClone(original);

// ============================================
// 15. ЗАМОРОЖУВАННЯ ТА ЗАПЕЧАТУВАННЯ
// ============================================

// Object.freeze() - об'єкт стає повністю незмінним
const frozenObj = Object.freeze({
    name: "Заморожений",
    value: 123
});

frozenObj.name = "Новий";      // ігнорується
frozenObj.newProp = "test";    // ігнорується
delete frozenObj.value;        // ігнорується

console.log(Object.isFrozen(frozenObj));  // true

// Object.seal() - не можна додавати/видаляти, але можна змінювати
const sealedObj = Object.seal({
    name: "Запечатаний",
    value: 456
});

sealedObj.name = "Змінений";   // ✅ працює
sealedObj.newProp = "test";    // ігнорується
delete sealedObj.value;        // ігнорується

console.log(Object.isSealed(sealedObj));  // true

// Object.preventExtensions() - не можна додавати нові властивості
const restrictedObj = Object.preventExtensions({
    name: "Обмежений"
});

restrictedObj.name = "Змінений";  // ✅ працює
restrictedObj.newProp = "test";   // ігнорується
delete restrictedObj.name;        // ✅ працює

console.log(Object.isExtensible(restrictedObj));  // false

// ============================================
// 16. ПРАКТИЧНІ ПРИКЛАДИ
// ============================================

// Приклад 1: Валідація при встановленні властивості
const bankAccount = {
    _balance: 1000,  // "приватна" властивість (конвенція)
    
    get balance() {
        return this._balance;
    },
    
    set balance(value) {
        if (value < 0) {
            throw new Error("Баланс не може бути від'ємним");
        }
        this._balance = value;
    },
    
    deposit(amount) {
        this.balance += amount;
    },
    
    withdraw(amount) {
        this.balance -= amount;
    }
};

console.log(bankAccount.balance);  // 1000
bankAccount.deposit(500);
console.log(bankAccount.balance);  // 1500

// bankAccount.balance = -100;  // Error: Баланс не може бути від'ємним

// Приклад 2: Лічильник звернень до властивості
function trackAccess(obj, prop) {
    let value = obj[prop];
    let accessCount = 0;
    
    Object.defineProperty(obj, prop, {
        get() {
            accessCount++;
            console.log(`Властивість ${prop} прочитана ${accessCount} раз(ів)`);
            return value;
        },
        set(newValue) {
            value = newValue;
        }
    });
}

const data = { message: "Привіт" };
trackAccess(data, "message");

console.log(data.message);  // Властивість message прочитана 1 раз(ів)
console.log(data.message);  // Властивість message прочитана 2 раз(ів)

// Приклад 3: Обчислювані властивості з кешуванням
const expensiveCalculation = {
    _cache: null,
    
    get result() {
        if (this._cache === null) {
            console.log("Виконується складне обчислення...");
            this._cache = Math.random() * 1000;  // складна операція
        }
        return this._cache;
    },
    
    clearCache() {
        this._cache = null;
    }
};

console.log(expensiveCalculation.result);  // Виконується обчислення
console.log(expensiveCalculation.result);  // Повертає кешоване значення
expensiveCalculation.clearCache();
console.log(expensiveCalculation.result);  // Знову виконується обчислення

// ============================================
// 17. ПРОТОТИПИ ТА ВЛАСТИВОСТІ
// ============================================

// Object.create() - створення об'єкта з заданим прототипом
const animal = {
    type: "Тварина",
    eat() {
        console.log(`${this.name} їсть`);
    }
};

// Створення об'єкта з прототипом animal
const dog = Object.create(animal);
dog.name = "Рекс";
dog.bark = function() {
    console.log("Гав!");
};

console.log(dog.type);  // "Тварина" (з прототипу)
dog.eat();              // "Рекс їсть"

// Object.getPrototypeOf() - отримання прототипу об'єкта
const proto = Object.getPrototypeOf(dog);
console.log(proto === animal);  // true

// Object.setPrototypeOf() - зміна прототипу (⚠️ повільна операція!)
const cat = { name: "Мурчик" };
Object.setPrototypeOf(cat, animal);
cat.eat();  // "Мурчик їсть"

// Створення об'єкта без прототипу (чистий об'єкт)
const pureObject = Object.create(null);
pureObject.name = "Чистий";
console.log(pureObject.toString);  // undefined (немає методів з Object.prototype)

// ============================================
// 18. ОТРИМАННЯ ІНФОРМАЦІЇ ПРО ВЛАСТИВОСТІ
// ============================================

const smartphone = {
    brand: "Samsung",
    model: "Galaxy S24"
};

Object.defineProperty(smartphone, "serialNumber", {
    value: "SN789456",
    enumerable: false
});

// Object.getOwnPropertyNames() - всі власні властивості (включно з неперелічуваними)
const allProps = Object.getOwnPropertyNames(smartphone);
console.log(allProps);  // ["brand", "model", "serialNumber"]

// Object.keys() - тільки перелічувані властивості
const enumerableProps = Object.keys(smartphone);
console.log(enumerableProps);  // ["brand", "model"]

// Object.getOwnPropertyDescriptor() - дескриптор конкретної властивості
const brandDescriptor = Object.getOwnPropertyDescriptor(smartphone, "brand");
console.log(brandDescriptor);
// {
//   value: 'Samsung',
//   writable: true,
//   enumerable: true,
//   configurable: true
// }

// Object.getOwnPropertyDescriptors() - всі дескриптори об'єкта
const allDescriptors = Object.getOwnPropertyDescriptors(smartphone);
console.log(allDescriptors);

// ============================================
// 19. ПОРІВНЯННЯ ОБ'ЄКТІВ
// ============================================

// Object.is() - точне порівняння значень (краще за ===)
console.log(Object.is(25, 25));         // true
console.log(Object.is("text", "text")); // true
console.log(Object.is(NaN, NaN));       // true ✅ (на відміну від NaN === NaN)
console.log(NaN === NaN);               // false
console.log(Object.is(+0, -0));         // false ✅ (на відміну від +0 === -0)
console.log(+0 === -0);                 // true

// Порівняння об'єктів (за посиланням)
const obj1 = { x: 1 };
const obj2 = { x: 1 };
const obj3 = obj1;

console.log(Object.is(obj1, obj2));  // false (різні об'єкти)
console.log(Object.is(obj1, obj3));  // true (те саме посилання)

// ============================================
// 20. СТВОРЕННЯ ОБ'ЄКТІВ З МАСИВІВ
// ============================================

// Object.fromEntries() - створення об'єкта з масиву пар [ключ, значення]
const entries1 = [
    ["apple", 10],
    ["orange", 15],
    ["banana", 20]
];

const prices = Object.fromEntries(entries1);
console.log(prices);  // { apple: 10, orange: 15, banana: 20 }

// Приклад: перетворення Map в об'єкт
const map = new Map([
    ["name", "Олександр"],
    ["age", 28],
    ["city", "Київ"]
]);

const objFromMap = Object.fromEntries(map);
console.log(objFromMap);  // { name: "Олександр", age: 28, city: "Київ" }

// Приклад: фільтрація властивостей об'єкта
const allData = {
    name: "Товар",
    price: 100,
    discount: 10,
    inStock: true
};

const filtered = Object.fromEntries(
    Object.entries(allData).filter(([key, value]) => typeof value === "number")
);
console.log(filtered);  // { price: 100, discount: 10 }

// Приклад: перетворення властивостей
const numbers = { a: 1, b: 2, c: 3 };
const doubled = Object.fromEntries(
    Object.entries(numbers).map(([key, value]) => [key, value * 2])
);
console.log(doubled);  // { a: 2, b: 4, c: 6 }

// ============================================
// 21. СУЧАСНІ МЕТОДИ ПЕРЕВІРКИ ВЛАСТИВОСТЕЙ
// ============================================

// Object.hasOwn() - сучасна заміна hasOwnProperty (ES2022)
const vehicle = {
    wheels: 4,
    engine: "V8"
};

// Старий спосіб
console.log(vehicle.hasOwnProperty("wheels"));  // true

// Новий спосіб (безпечніший)
console.log(Object.hasOwn(vehicle, "wheels"));  // true
console.log(Object.hasOwn(vehicle, "toString")); // false (не власна властивість)

// Чому Object.hasOwn() краще?
const nullProto = Object.create(null);
nullProto.prop = "value";
// nullProto.hasOwnProperty("prop");  // Error! (немає методу)
console.log(Object.hasOwn(nullProto, "prop"));  // true ✅

// ============================================
// 22. ВЛАСТИВОСТІ ТА ПРОТОТИПНИЙ ЛАНЦЮГ
// ============================================

const grandparent = {
    familyName: "Петренко"
};

const parent = Object.create(grandparent);
parent.profession = "Вчитель";

const child = Object.create(parent);
child.name = "Максим";
child.age = 10;

// Прототипний ланцюг
console.log(child.name);        // "Максим" (власна властивість)
console.log(child.profession);  // "Вчитель" (від parent)
console.log(child.familyName);  // "Петренко" (від grandparent)

// Перевірка власних властивостей
console.log(Object.hasOwn(child, "name"));        // true
console.log(Object.hasOwn(child, "profession"));  // false (в прототипі)
console.log(Object.hasOwn(child, "familyName"));  // false (в прототипі)

// in перевіряє всі властивості (включно з прототипом)
console.log("name" in child);        // true
console.log("profession" in child);  // true
console.log("familyName" in child);  // true

// ============================================
// 23. ВЛАСТИВОСТІ З АТРИБУТАМИ (ПРИКЛАДИ)
// ============================================

// Приклад 1: Константа (незмінна неперелічувана властивість)
const constants = {};

Object.defineProperty(constants, "PI", {
    value: 3.14159,
    writable: false,
    enumerable: false,
    configurable: false
});

console.log(constants.PI);  // 3.14159
// constants.PI = 3.14;  // Не працює (writable: false)
// delete constants.PI;  // Не працює (configurable: false)

// Приклад 2: Властивість з логуванням доступу
function createLoggableProperty(obj, propName, initialValue) {
    let value = initialValue;
    
    Object.defineProperty(obj, propName, {
        get() {
            console.log(`Читання ${propName}: ${value}`);
            return value;
        },
        set(newValue) {
            console.log(`Запис ${propName}: ${value} → ${newValue}`);
            value = newValue;
        },
        enumerable: true,
        configurable: true
    });
}

const trackedObj = {};
createLoggableProperty(trackedObj, "status", "active");

trackedObj.status;           // Логує: Читання status: active
trackedObj.status = "inactive";  // Логує: Запис status: active → inactive

// Приклад 3: Lazy-загрузка властивості
const heavyObject = {
    get data() {
        console.log("Завантаження даних...");
        const value = Array(1000000).fill(Math.random());
        
        // Замінюємо геттер на просту властивість після першого виклику
        Object.defineProperty(this, "data", {
            value: value,
            writable: false,
            enumerable: true,
            configurable: false
        });
        
        return value;
    }
};

// Дані завантажуються тільки при першому звертанні
console.log("Початок");
const result1 = heavyObject.data;  // Логує: Завантаження даних...
const result2 = heavyObject.data;  // Вже не логує (просто повертає)

// ============================================
// 24. PROXY ДЛЯ ВЛАСТИВОСТЕЙ
// ============================================

// Proxy дозволяє перехоплювати операції з властивостями

// Приклад 1: Валідація значень
const validatedUser = new Proxy({}, {
    set(target, property, value) {
        if (property === "age") {
            if (typeof value !== "number" || value < 0 || value > 150) {
                throw new Error("Некоректний вік");
            }
        }
        
        if (property === "email") {
            if (!value.includes("@")) {
                throw new Error("Некоректний email");
            }
        }
        
        target[property] = value;
        return true;
    }
});

validatedUser.name = "Ірина";
validatedUser.age = 25;
validatedUser.email = "irina@example.com";

// validatedUser.age = -5;  // Error: Некоректний вік
// validatedUser.email = "invalid";  // Error: Некоректний email

// Приклад 2: Значення за замовчуванням
const withDefaults = new Proxy({
    name: "Невідомий",
    age: 0
}, {
    get(target, property) {
        if (property in target) {
            return target[property];
        }
        return `Властивість ${property} не знайдена`;
    }
});

console.log(withDefaults.name);      // "Невідомий"
console.log(withDefaults.address);   // "Властивість address не знайдена"

// Приклад 3: Негативні індекси для масивів
function createArrayWithNegativeIndexes(arr) {
    return new Proxy(arr, {
        get(target, property) {
            const index = Number(property);
            
            if (index < 0) {
                return target[target.length + index];
            }
            
            return target[property];
        }
    });
}

const numbers1 = createArrayWithNegativeIndexes([10, 20, 30, 40, 50]);
console.log(numbers1[0]);   // 10
console.log(numbers1[-1]);  // 50 (останній елемент)
console.log(numbers1[-2]);  // 40 (передостанній елемент)

// Приклад 4: Автоматичне відстеження змін
function createObservable(obj, onChange) {
    return new Proxy(obj, {
        set(target, property, value) {
            const oldValue = target[property];
            target[property] = value;
            onChange(property, oldValue, value);
            return true;
        }
    });
}

const observedData = createObservable(
    { counter: 0 },
    (prop, oldVal, newVal) => {
        console.log(`${prop} змінилось: ${oldVal} → ${newVal}`);
    }
);

observedData.counter = 1;  // Логує: counter змінилось: 0 → 1
observedData.counter = 2;  // Логує: counter змінилось: 1 → 2

// ============================================
// 25. ПРИВАТНІ ВЛАСТИВОСТІ (СУЧАСНИЙ СИНТАКСИС)
// ============================================

// З ES2022 можна використовувати # для приватних властивостей
class BankAccount1 {
    #balance = 0;  // Приватна властивість
    
    constructor(initialBalance) {
        this.#balance = initialBalance;
    }
    
    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
        }
    }
    
    withdraw(amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
            return true;
        }
        return false;
    }
    
    getBalance() {
        return this.#balance;
    }
}

const account1 = new BankAccount1(1000);
console.log(account1.getBalance());  // 1000
account1.deposit(500);
console.log(account1.getBalance());  // 1500
// console.log(account1.#balance);  // SyntaxError: Private field

// ============================================
// 26. ДИНАМІЧНІ ВЛАСТИВОСТІ З WEAK COLLECTIONS
// ============================================

// WeakMap для зберігання приватних даних
const privateData1 = new WeakMap();

class SecureBox {
    constructor(secret) {
        privateData1.set(this, { secret });
    }
    
    getSecret(password) {
        if (password === "correct-password") {
            return privateData1.get(this).secret;
        }
        throw new Error("Неправильний пароль");
    }
}

const box = new SecureBox("Таємна інформація");
// console.log(box.secret);  // undefined (недоступно)
console.log(box.getSecret("correct-password"));  // "Таємна інформація"
// box.getSecret("wrong");  // Error: Неправильний пароль

// ============================================
// 27. ВЛАСТИВОСТІ ТА АСИНХРОННІСТЬ
// ============================================

// Асинхронні геттери (через Proxy)
const asyncData = new Proxy({
    async getUser(id) {
        // Симуляція API запиту
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({ id, name: "Користувач " + id });
            }, 100);
        });
    }
}, {
    get(target, property) {
        if (property === "user") {
            return async (id) => await target.getUser(id);
        }
        return target[property];
    }
});

// Використання
(async () => {
    const user = await asyncData.user(123);
    console.log(user);  // { id: 123, name: "Користувач 123" }
})();

// ============================================
// 28. ВЛАСТИВОСТІ ТА МЕТАДАНІ (REFLECT)
// ============================================

// Reflect API - сучасний спосіб роботи з властивостями

const metadata = {
    name: "Проект",
    version: "1.0.0"
};

// Reflect.get() - отримання значення властивості
console.log(Reflect.get(metadata, "name"));  // "Проект"

// Reflect.set() - встановлення значення властивості
Reflect.set(metadata, "author", "Андрій");
console.log(metadata.author);  // "Андрій"

// Reflect.has() - перевірка наявності властивості
console.log(Reflect.has(metadata, "version"));  // true

// Reflect.deleteProperty() - видалення властивості
Reflect.deleteProperty(metadata, "author");
console.log(Reflect.has(metadata, "author"));  // false

// Reflect.ownKeys() - всі власні ключі (включно з Symbol)
const mixedKeys = {
    regular: 1,
    [Symbol("hidden")]: 2
};
console.log(Reflect.ownKeys(mixedKeys));  // ["regular", Symbol(hidden)]

// Reflect.getOwnPropertyDescriptor()
const desc = Reflect.getOwnPropertyDescriptor(metadata, "name");
console.log(desc);

// ============================================
// ПОВНИЙ ПІДСУМОК
// ============================================

/*
ВЛАСТИВОСТІ ОБ'ЄКТІВ - ПОВНИЙ ОГЛЯД:

1. ОСНОВИ:
   ✓ Доступ: крапка, квадратні дужки
   ✓ Додавання, зміна, видалення
   ✓ Обчислювані властивості
   ✓ Скорочений синтаксис

2. ДЕСКРИПТОРИ:
   ✓ value - значення
   ✓ writable - можливість зміни
   ✓ enumerable - видимість
   ✓ configurable - можливість налаштування

3. ГЕТТЕРИ/СЕТТЕРИ:
   ✓ get / set синтаксис
   ✓ Валідація
   ✓ Обчислювані значення
   ✓ Lazy-завантаження

4. ПЕРЕБІР ВЛАСТИВОСТЕЙ:
   ✓ for...in
   ✓ Object.keys() / values() / entries()
   ✓ Object.getOwnPropertyNames()
   ✓ Object.getOwnPropertySymbols()

5. МЕТОДИ OBJECT:
   Створення:
   ✓ Object.create() - з прототипом
   ✓ Object.fromEntries() - з масиву пар
   
   Копіювання:
   ✓ Object.assign()
   ✓ spread оператор {...}
   ✓ structuredClone()
   
   Захист:
   ✓ Object.freeze() - заморожування
   ✓ Object.seal() - запечатування
   ✓ Object.preventExtensions() - без розширень
   
   Інформація:
   ✓ Object.getOwnPropertyDescriptor()
   ✓ Object.getOwnPropertyDescriptors()
   ✓ Object.getPrototypeOf()
   ✓ Object.setPrototypeOf()
   
   Перевірка:
   ✓ Object.hasOwn() - сучасна
   ✓ Object.is() - точне порівняння
   ✓ Object.isFrozen()
   ✓ Object.isSealed()
   ✓ Object.isExtensible()

6. СПЕЦІАЛЬНІ ТЕХНІКИ:
   ✓ Symbol-властивості
   ✓ Приватні властивості (#)
   ✓ WeakMap для приватних даних
   ✓ Proxy для перехоплення операцій
   ✓ Reflect API

7. ВЛАСТИВОСТІ В ПРОТОТИПАХ:
   ✓ Власні vs успадковані
   ✓ Прототипний ланцюг
   ✓ Object.hasOwn() vs in

8. ПРАКТИЧНЕ ЗАСТОСУВАННЯ:
   ✓ Валідація даних
   ✓ Відстеження змін
   ✓ Кешування обчислень
   ✓ Lazy-завантаження
   ✓ Метадані та конфігурація

КЛЮЧОВІ МОМЕНТИ:
- Властивості - це пари ключ-значення
- Дескриптори контролюють поведінку
- Геттери/сеттери додають логіку
- Object API надає потужні інструменти
- Proxy дозволяє повний контроль
- # створює справжні приватні властивості

Властивості - серце JavaScript об'єктів! 🚀
*/
