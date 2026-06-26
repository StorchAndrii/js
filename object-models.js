// ============================================
// ВАРІАНТИ МОДЕЛЮВАННЯ ОБ'ЄКТІВ В JAVASCRIPT
// ============================================

/*
У JavaScript об'єкт можна створити і описати кількома способами.

Коли кажуть "модель об'єкта", зазвичай мають на увазі:
1. як створюється об'єкт
2. де зберігаються його методи
3. як організоване повторне використання логіки
4. чи зручно цей підхід масштабувати

Нижче - основні варіанти.
*/

// ═══════════════════════════════════════════════
// 1. OBJECT LITERAL (ЛІТЕРАЛ ОБ'ЄКТА)
// ═══════════════════════════════════════════════

console.log('--- OBJECT LITERAL ---');

const userLiteral = {
    name: 'Олег',
    age: 25,
    greet() {
        console.log(`Привіт, я ${this.name}`);
    }
};

userLiteral.greet();

/*
Це найпростіший спосіб.

КОЛИ ПІДХОДИТЬ:
✅ один конкретний об'єкт
✅ конфігурація
✅ тестові дані
✅ прості структури даних

МІНУС:
Якщо треба створити 100 схожих об'єктів, доведеться дублювати код.
*/

// ═══════════════════════════════════════════════
// 2. NEW OBJECT()
// ═══════════════════════════════════════════════

console.log('--- NEW OBJECT() ---');

const userViaConstructor = new Object();
userViaConstructor.name = 'Марія';
userViaConstructor.age = 28;
userViaConstructor.greet = function() {
    console.log(`Привіт, я ${this.name}`);
};

userViaConstructor.greet();

/*
Працює, але майже завжди гірше за літерал.

Замість:
const obj = new Object();

Зазвичай пишуть:
const obj = {};
*/

// ═══════════════════════════════════════════════
// 3. FACTORY FUNCTION (ФУНКЦІЯ-ФАБРИКА)
// ═══════════════════════════════════════════════

console.log('--- FACTORY FUNCTION ---');

function createUser(name, age) {
    return {
        name,
        age,
        greet() {
            console.log(`Привіт, я ${this.name}, мені ${this.age}`);
        }
    };
}

const factoryUser1 = createUser('Ірина', 22);
const factoryUser2 = createUser('Петро', 31);

factoryUser1.greet();
factoryUser2.greet();

/*
ІДЕЯ:
Функція повертає новий об'єкт за шаблоном.

ПЕРЕВАГИ:
✅ просто читати
✅ не треба new
✅ легко приховувати дані через closure

НЕДОЛІК:
Методи часто створюються заново для кожного об'єкта,
якщо не винести їх окремо.
*/

// ═══════════════════════════════════════════════
// 4. CONSTRUCTOR FUNCTION
// ═══════════════════════════════════════════════

console.log('--- CONSTRUCTOR FUNCTION ---');

function User(name, age) {
    this.name = name;
    this.age = age;
}

User.prototype.greet = function() {
    console.log(`Привіт, я ${this.name}`);
};

const constructorUser1 = new User('Анна', 27);
const constructorUser2 = new User('Дмитро', 35);

constructorUser1.greet();
constructorUser2.greet();

console.log(constructorUser1 instanceof User); // true

/*
ІДЕЯ:
Функція працює як шаблон, а методи живуть у prototype.

ПЕРЕВАГИ:
✅ економія пам'яті, бо методи спільні
✅ основа класичної моделі до ES6

НЕДОЛІК:
Синтаксис менш очевидний, ніж class.
*/

// ═══════════════════════════════════════════════
// 5. Object.create()
// ═══════════════════════════════════════════════

console.log('--- OBJECT.CREATE() ---');

const personProto = {
    greet() {
        console.log(`Привіт, я ${this.name}`);
    }
};

const objectCreateUser = Object.create(personProto);
objectCreateUser.name = 'Світлана';
objectCreateUser.age = 24;

objectCreateUser.greet();
console.log(Object.getPrototypeOf(objectCreateUser) === personProto); // true

/*
ІДЕЯ:
Створюємо новий об'єкт і явно задаємо йому прототип.

ПЕРЕВАГИ:
✅ добре показує прототипну природу JavaScript
✅ зручно для чистого prototypal inheritance

НЕДОЛІК:
Для більшості прикладних задач class читається простіше.
*/

// ═══════════════════════════════════════════════
// 6. CLASS (СУЧАСНИЙ ПІДХІД)
// ═══════════════════════════════════════════════

console.log('--- CLASS ---');

class ModernUser {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Привіт, я ${this.name}`);
    }
}

const modernUser1 = new ModernUser('Назар', 20);
const modernUser2 = new ModernUser('Оксана', 29);

modernUser1.greet();
modernUser2.greet();

console.log(modernUser1 instanceof ModernUser); // true

/*
ВАЖЛИВО:
class у JavaScript - це не окрема магія,
а зручний синтаксис над прототипами.

ПЕРЕВАГИ:
✅ найчитабельніший синтаксис
✅ зручно для OOP
✅ є extends, super, static, private поля

НЕДОЛІК:
Іноді використовують class там, де достатньо простого об'єкта або фабрики.
*/

// ═══════════════════════════════════════════════
// 7. ПОРІВНЯННЯ МОДЕЛЕЙ
// ═══════════════════════════════════════════════

/*
1. Літерал об'єкта
Підійде для одного простого об'єкта.

2. Factory function
Підійде, коли треба зручно генерувати багато схожих об'єктів без new.

3. Constructor function
Старий, але важливий варіант для розуміння prototype.

4. Object.create()
Підійде, коли хочете явно керувати прототипом.

5. Class
Найзручніший варіант для великих і структурованих моделей.
*/

// ═══════════════════════════════════════════════
// 8. ЩО ОБРАТИ НА ПРАКТИЦІ
// ═══════════════════════════════════════════════

/*
ЯКЩО ПОТРІБЕН:

Простий об'єкт даних:
- object literal

Кілька однотипних об'єктів без складного наслідування:
- factory function

Сучасна OOP-модель:
- class

Низькорівнева робота з прототипами:
- Object.create()

Вивчення старого JavaScript або prototype chain:
- constructor function
*/

// ═══════════════════════════════════════════════
// 9. ГОЛОВНА ІДЕЯ
// ═══════════════════════════════════════════════

/*
У JavaScript немає лише одного правильного способу моделювати об'єкти.

Є правило:
чим простіша задача, тим простіша модель повинна бути.

Не треба використовувати class для простого config-об'єкта.
І не треба плодити літерали, якщо у вас вже є повноцінна сутність
з поведінкою, станом і багатьма екземплярами.
*/