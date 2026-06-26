// ============================================
// SOLID ПРИНЦИПИ В JAVASCRIPT/TYPESCRIPT
// ============================================

/*
SOLID - це 5 фундаментальних принципів об'єктно-орієнтованого програмування:

S - Single Responsibility Principle (Принцип єдиної відповідальності)
O - Open/Closed Principle (Принцип відкритості/закритості)
L - Liskov Substitution Principle (Принцип підстановки Лісков)
I - Interface Segregation Principle (Принцип розділення інтерфейсу)
D - Dependency Inversion Principle (Принцип інверсії залежностей)

Автор: Robert C. Martin (Uncle Bob)
*/

// ═══════════════════════════════════════════════
// 1. SINGLE RESPONSIBILITY PRINCIPLE (SRP)
// ═══════════════════════════════════════════════

console.log('--- SINGLE RESPONSIBILITY PRINCIPLE ---');

/*
ПРИНЦИП ЄДИНОЇ ВІДПОВІДАЛЬНОСТІ:
"Клас повинен мати тільки одну причину для зміни"

Кожен клас/модуль/функція відповідає за ОДНУ річ.
*/

// ❌ ПОГАНО: клас робить занадто багато
class UserBad {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    
    // Відповідальність 1: Управління даними користувача
    getName() {
        return this.name;
    }
    
    // Відповідальність 2: Валідація email ❌
    validateEmail() {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email);
    }
    
    // Відповідальність 3: Збереження в БД ❌
    save() {
        console.log(`Збереження ${this.name} в базу даних...`);
        // SQL запит...
    }
    
    // Відповідальність 4: Відправка email ❌
    sendEmail(message) {
        console.log(`Відправка email на ${this.email}: ${message}`);
        // SMTP логіка...
    }
}

// ✅ ДОБРЕ: розділення відповідальностей
class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    
    getName() {
        return this.name;
    }
    
    getEmail() {
        return this.email;
    }
}

class EmailValidator {
    static validate(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
}

class UserRepository {
    save(user) {
        console.log(`Збереження ${user.getName()} в базу даних...`);
        // SQL запит...
    }
    
    findById(id) {
        // Пошук в БД...
    }
}

class EmailService {
    send(email, message) {
        console.log(`Відправка email на ${email}: ${message}`);
        // SMTP логіка...
    }
}

// Використання
const user = new User('Олег', 'oleg@example.com');

if (EmailValidator.validate(user.getEmail())) {
    const userRepo = new UserRepository();
    userRepo.save(user);
    
    const emailService = new EmailService();
    emailService.send(user.getEmail(), 'Вітаємо!');
}

/*
ПЕРЕВАГИ SRP:
✅ Легше тестувати (кожен клас окремо)
✅ Легше розуміти (одна відповідальність)
✅ Легше змінювати (зміна в одному місці)
✅ Переповторюване використання
*/

// ═══════════════════════════════════════════════
// 2. OPEN/CLOSED PRINCIPLE (OCP)
// ═══════════════════════════════════════════════

console.log('--- OPEN/CLOSED PRINCIPLE ---');

/*
ПРИНЦИП ВІДКРИТОСТІ/ЗАКРИТОСТІ:
"Програмні сутності повинні бути відкриті для розширення,
але закриті для модифікації"

Можна ДОДАВАТИ нову функціональність БЕЗ ЗМІНИ існуючого коду.
*/

// ❌ ПОГАНО: потрібно змінювати код при додаванні нового типу
class AreaCalculatorBad {
    calculate(shapes) {
        let totalArea = 0;
        
        for (const shape of shapes) {
            if (shape.type === 'circle') {
                totalArea += Math.PI * shape.radius ** 2;
            } else if (shape.type === 'rectangle') {
                totalArea += shape.width * shape.height;
            } else if (shape.type === 'triangle') {
                // ❌ Додали новий тип - потрібно змінювати цей клас!
                totalArea += (shape.base * shape.height) / 2;
            }
            // ❌ Кожен новий тип вимагає зміни тут!
        }
        
        return totalArea;
    }
}

// ✅ ДОБРЕ: відкрито для розширення, закрито для модифікації
class Shape {
    calculateArea() {
        throw new Error('Метод calculateArea() має бути реалізований');
    }
}

class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }
    
    calculateArea() {
        return Math.PI * this.radius ** 2;
    }
}

class Rectangle extends Shape {
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    
    calculateArea() {
        return this.width * this.height;
    }
}

class Triangle extends Shape {
    constructor(base, height) {
        super();
        this.base = base;
        this.height = height;
    }
    
    calculateArea() {
        return (this.base * this.height) / 2;
    }
}

// ✅ Цей клас НЕ потрібно змінювати при додаванні нових фігур!
class AreaCalculator {
    calculate(shapes) {
        return shapes.reduce((total, shape) => {
            return total + shape.calculateArea();
        }, 0);
    }
}

// Використання
const shapes = [
    new Circle(5),
    new Rectangle(4, 6),
    new Triangle(3, 4)
];

const calculator = new AreaCalculator();
console.log('Загальна площа:', calculator.calculate(shapes));

// Додавання нової фігури без зміни AreaCalculator
class Pentagon extends Shape {
    constructor(side, apothem) {
        super();
        this.side = side;
        this.apothem = apothem;
    }
    
    calculateArea() {
        return (5 * this.side * this.apothem) / 2;
    }
}

shapes.push(new Pentagon(6, 4.13));
console.log('З п\'ятикутником:', calculator.calculate(shapes));

/*
ПЕРЕВАГИ OCP:
✅ Стабільність коду (не змінюємо існуючий)
✅ Легко додавати нову функціональність
✅ Менше багів (існуючий код не чіпаємо)
*/

// ═══════════════════════════════════════════════
// 3. LISKOV SUBSTITUTION PRINCIPLE (LSP)
// ═══════════════════════════════════════════════

console.log('--- LISKOV SUBSTITUTION PRINCIPLE ---');

/*
ПРИНЦИП ПІДСТАНОВКИ ЛІСКОВ:
"Об'єкти в програмі можуть бути замінені їх нащадками
без зміни властивостей програми"

Якщо S - підтип T, то об'єкти типу T можна замінити на S
без порушення коректності програми.
*/

// ❌ ПОГАНО: порушення LSP
class Bird {
    fly() {
        console.log('Птах летить');
    }
}

class Duck extends Bird {
    fly() {
        console.log('Качка летить');
    }
}

class Penguin extends Bird {
    fly() {
        // ❌ Пінгвіни не літають!
        throw new Error('Пінгвіни не можуть літати!');
    }
}

// Функція очікує, що всі Bird можуть літати
function makeBirdFly(bird) {
    bird.fly(); // ❌ Викине помилку для Penguin!
}

// makeBirdFly(new Penguin()); // Error!

// ✅ ДОБРЕ: правильна ієрархія
class Animal {
    constructor(name) {
        this.name = name;
    }
}

class FlyingBird extends Animal {
    fly() {
        console.log(`${this.name} летить`);
    }
}

class NonFlyingBird extends Animal {
    walk() {
        console.log(`${this.name} ходить`);
    }
}

class Duck2 extends FlyingBird {
    fly() {
        console.log(`Качка ${this.name} летить`);
    }
}

class Penguin2 extends NonFlyingBird {
    swim() {
        console.log(`Пінгвін ${this.name} плаває`);
    }
}

// Тепер функція працює тільки з літаючими птахами
function makeFlyingBirdFly(bird) {
    if (bird instanceof FlyingBird) {
        bird.fly(); // ✅ Завжди працює
    }
}

makeFlyingBirdFly(new Duck2('Дональд'));
// makeFlyingBirdFly(new Penguin2('Пінгі')); // TypeScript/перевірка запобіжить

// ІНШИЙ ПРИКЛАД: Rectangle vs Square

// ❌ ПОГАНО
class Rectangle2 {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    
    setWidth(width) {
        this.width = width;
    }
    
    setHeight(height) {
        this.height = height;
    }
    
    getArea() {
        return this.width * this.height;
    }
}

class Square extends Rectangle2 {
    setWidth(width) {
        this.width = width;
        this.height = width; // ❌ Порушує очікування Rectangle
    }
    
    setHeight(height) {
        this.width = height; // ❌ Порушує очікування Rectangle
        this.height = height;
    }
}

function testRectangle(rectangle) {
    rectangle.setWidth(5);
    rectangle.setHeight(4);
    
    console.log('Очікувана площа: 20');
    console.log('Фактична площа:', rectangle.getArea());
    // Для Rectangle: 20 ✅
    // Для Square: 16 ❌ Порушує LSP!
}

testRectangle(new Rectangle2(0, 0)); // 20
testRectangle(new Square(0, 0));     // 16 ❌

// ✅ ДОБРЕ: окремі класи без наслідування
class Rectangle3 {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    
    getArea() {
        return this.width * this.height;
    }
}

class Square2 {
    constructor(side) {
        this.side = side;
    }
    
    getArea() {
        return this.side ** 2;
    }
}

/*
ПЕРЕВАГИ LSP:
✅ Передбачувана поведінка
✅ Безпечна підстановка
✅ Правильна ієрархія класів
*/

// ═══════════════════════════════════════════════
// 4. INTERFACE SEGREGATION PRINCIPLE (ISP)
// ═══════════════════════════════════════════════

console.log('--- INTERFACE SEGREGATION PRINCIPLE ---');

/*
ПРИНЦИП РОЗДІЛЕННЯ ІНТЕРФЕЙСУ:
"Клієнти не повинні залежати від інтерфейсів, які вони не використовують"

Краще мати багато маленьких інтерфейсів, ніж один великий.
*/

// ❌ ПОГАНО: "товстий" інтерфейс
class Worker {
    work() {
        throw new Error('Має бути реалізовано');
    }
    
    eat() {
        throw new Error('Має бути реалізовано');
    }
    
    sleep() {
        throw new Error('Має бути реалізовано');
    }
}

class HumanWorker extends Worker {
    work() {
        console.log('Людина працює');
    }
    
    eat() {
        console.log('Людина їсть');
    }
    
    sleep() {
        console.log('Людина спить');
    }
}

class RobotWorker extends Worker {
    work() {
        console.log('Робот працює');
    }
    
    eat() {
        // ❌ Роботи не їдять! Але змушені реалізувати метод
        throw new Error('Роботи не їдять');
    }
    
    sleep() {
        // ❌ Роботи не сплять! Але змушені реалізувати метод
        throw new Error('Роботи не сплять');
    }
}

// ✅ ДОБРЕ: розділені інтерфейси
class Workable {
    work() {
        throw new Error('Має бути реалізовано');
    }
}

class Eatable {
    eat() {
        throw new Error('Має бути реалізовано');
    }
}

class Sleepable {
    sleep() {
        throw new Error('Має бути реалізовано');
    }
}

// Композиція через множинне "наслідування" (mixins)
function mixin(target, ...sources) {
    Object.assign(target.prototype, ...sources.map(s => s.prototype));
}

class HumanWorker2 extends Workable {}
mixin(HumanWorker2, Eatable, Sleepable);

HumanWorker2.prototype.work = function() {
    console.log('Людина працює');
};

HumanWorker2.prototype.eat = function() {
    console.log('Людина їсть');
};

HumanWorker2.prototype.sleep = function() {
    console.log('Людина спить');
};

class RobotWorker2 extends Workable {
    work() {
        console.log('Робот працює');
    }
    // ✅ Не потрібно реалізовувати eat() та sleep()
}

// ПРИКЛАД З ПРИНТЕРОМ

// ❌ ПОГАНО
class MultiFunctionPrinter {
    print() {}
    scan() {}
    fax() {}
    staple() {}
}

class SimplePrinter extends MultiFunctionPrinter {
    print() {
        console.log('Друк...');
    }
    
    scan() {
        // ❌ Простий принтер не сканує
        throw new Error('Не підтримується');
    }
    
    fax() {
        // ❌ Простий принтер не має факсу
        throw new Error('Не підтримується');
    }
    
    staple() {
        // ❌ Простий принтер не зшиває
        throw new Error('Не підтримується');
    }
}

// ✅ ДОБРЕ
class Printer {
    print() {
        throw new Error('Має бути реалізовано');
    }
}

class Scanner {
    scan() {
        throw new Error('Має бути реалізовано');
    }
}

class FaxMachine {
    fax() {
        throw new Error('Має бути реалізовано');
    }
}

class SimplePrinter2 extends Printer {
    print() {
        console.log('Друк документа...');
    }
}

class AllInOnePrinter extends Printer {
    constructor() {
        super();
        this.scanner = new Scanner();
        this.faxMachine = new FaxMachine();
    }
    
    print() {
        console.log('Друк документа...');
    }
    
    scan() {
        this.scanner.scan();
    }
    
    fax() {
        this.faxMachine.fax();
    }
}

/*
ПЕРЕВАГИ ISP:
✅ Менші інтерфейси
✅ Класи не залежать від непотрібних методів
✅ Більша гнучкість
✅ Легше розуміти та підтримувати
*/

// ═══════════════════════════════════════════════
// 5. DEPENDENCY INVERSION PRINCIPLE (DIP)
// ═══════════════════════════════════════════════

console.log('--- DEPENDENCY INVERSION PRINCIPLE ---');

/*
ПРИНЦИП ІНВЕРСІЇ ЗАЛЕЖНОСТЕЙ:
"Високорівневі модулі не повинні залежати від низькорівневих.
Обидва повинні залежати від абстракцій.
Абстракції не повинні залежати від деталей.
Деталі повинні залежати від абстракцій."

Простіше: Залежте від інтерфейсів, а не від конкретних класів.
*/

// ❌ ПОГАНО: пряма залежність від конкретного класу
class MySQLDatabase {
    save(data) {
        console.log('Збереження в MySQL:', data);
    }
}

class UserService {
    constructor() {
        this.database = new MySQLDatabase(); // ❌ Пряма залежність!
    }
    
    saveUser(user) {
        this.database.save(user);
    }
}

// Проблема: якщо потрібно змінити на PostgreSQL - доведеться міняти UserService

// ✅ ДОБРЕ: залежність від абстракції
class Database {
    save(data) {
        throw new Error('Має бути реалізовано');
    }
}

class MySQLDatabase2 extends Database {
    save(data) {
        console.log('Збереження в MySQL:', data);
    }
}

class PostgreSQLDatabase extends Database {
    save(data) {
        console.log('Збереження в PostgreSQL:', data);
    }
}

class MongoDatabase extends Database {
    save(data) {
        console.log('Збереження в MongoDB:', data);
    }
}

class UserService2 {
    constructor(database) {
        this.database = database; // ✅ Залежність через конструктор (DI)
    }
    
    saveUser(user) {
        this.database.save(user);
    }
}

// Dependency Injection - впровадження залежності
const mysqlDb = new MySQLDatabase2();
const postgresDb = new PostgreSQLDatabase();
const mongoDb = new MongoDatabase();

const userService1 = new UserService2(mysqlDb);
const userService2 = new UserService2(postgresDb);
const userService3 = new UserService2(mongoDb);

userService1.saveUser({ name: 'Олег' }); // MySQL
userService2.saveUser({ name: 'Марія' }); // PostgreSQL
userService3.saveUser({ name: 'Петро' }); // MongoDB

// DEPENDENCY INJECTION CONTAINER (DI Container)
class Container {
    constructor() {
        this.services = new Map();
    }
    
    register(name, definition) {
        this.services.set(name, definition);
    }
    
    resolve(name) {
        const definition = this.services.get(name);
        
        if (!definition) {
            throw new Error(`Сервіс ${name} не зареєстрований`);
        }
        
        return definition();
    }
}

// Реєстрація сервісів
const container = new Container();

container.register('database', () => new MySQLDatabase2());
container.register('userService', () => {
    const db = container.resolve('database');
    return new UserService2(db);
});

// Використання
const userService = container.resolve('userService');
userService.saveUser({ name: 'Андрій' });

// ПРИКЛАД: Notification Service

// ❌ ПОГАНО
class EmailNotification {
    send(message) {
        console.log('Email:', message);
    }
}

class NotificationService {
    constructor() {
        this.emailService = new EmailNotification(); // ❌ Пряма залежність
    }
    
    notify(message) {
        this.emailService.send(message);
    }
}

// ✅ ДОБРЕ
class Notification {
    send(message) {
        throw new Error('Має бути реалізовано');
    }
}

class EmailNotification2 extends Notification {
    send(message) {
        console.log('📧 Email:', message);
    }
}

class SMSNotification extends Notification {
    send(message) {
        console.log('📱 SMS:', message);
    }
}

class PushNotification extends Notification {
    send(message) {
        console.log('🔔 Push:', message);
    }
}

class NotificationService2 {
    constructor(notificationChannel) {
        this.channel = notificationChannel; // ✅ DI
    }
    
    notify(message) {
        this.channel.send(message);
    }
}

// Використання
const emailNotifier = new NotificationService2(new EmailNotification2());
const smsNotifier = new NotificationService2(new SMSNotification());
const pushNotifier = new NotificationService2(new PushNotification());

emailNotifier.notify('Новий лист');
smsNotifier.notify('Код підтвердження: 1234');
pushNotifier.notify('У вас нове повідомлення');

// МНОЖИННІ КАНАЛИ
class MultiChannelNotificationService {
    constructor(channels = []) {
        this.channels = channels;
    }
    
    addChannel(channel) {
        this.channels.push(channel);
    }
    
    notify(message) {
        this.channels.forEach(channel => channel.send(message));
    }
}

const multiNotifier = new MultiChannelNotificationService([
    new EmailNotification2(),
    new SMSNotification(),
    new PushNotification()
]);

multiNotifier.notify('Важливе повідомлення!');

/*
ПЕРЕВАГИ DIP:
✅ Гнучкість (легко змінювати реалізацію)
✅ Тестованість (можна передавати моки)
✅ Переповторюване використання
✅ Слабка зв'язаність (loose coupling)
*/

// ═══════════════════════════════════════════════
// ПІДСУМОК: ЗАСТОСУВАННЯ SOLID В JAVASCRIPT/REACT
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│                      SOLID ПРИНЦИПИ                            │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ S - Single Responsibility (Єдина відповідальність)            │
├────────────────────────────────────────────────────────────────┤
│ ❌ Клас робить багато речей                                    │
│ ✅ Один клас - одна відповідальність                           │
│                                                                │
│ React:                                                         │
│ ✅ Компонент відображає UI                                     │
│ ✅ Hook управляє логікою                                       │
│ ✅ Service слой для API запитів                                │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ O - Open/Closed (Відкритість/Закритість)                       │
├────────────────────────────────────────────────────────────────┤
│ ❌ Зміна коду при додаванні нової функції                      │
│ ✅ Розширення через наслідування/композицію                    │
│                                                                │
│ React:                                                         │
│ ✅ Render props                                                │
│ ✅ Higher Order Components (HOC)                               │
│ ✅ Custom hooks                                                │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ L - Liskov Substitution (Підстановка Лісков)                   │
├────────────────────────────────────────────────────────────────┤
│ ❌ Нащадок змінює поведінку батька несподівано                 │
│ ✅ Нащадок може замінити батька без проблем                    │
│                                                                │
│ React:                                                         │
│ ✅ Компоненти з однаковим props API                            │
│ ✅ Polymorphic компоненти                                      │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ I - Interface Segregation (Розділення інтерфейсу)              │
├────────────────────────────────────────────────────────────────┤
│ ❌ Великий інтерфейс з непотрібними методами                   │
│ ✅ Маленькі, специфічні інтерфейси                             │
│                                                                │
│ React:                                                         │
│ ✅ Мінімальні props (тільки необхідні)                         │
│ ✅ Композиція замість великих компонентів                      │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ D - Dependency Inversion (Інверсія залежностей)                │
├────────────────────────────────────────────────────────────────┤
│ ❌ Залежність від конкретної реалізації                        │
│ ✅ Залежність від абстракції (інтерфейсу)                      │
│                                                                │
│ React:                                                         │
│ ✅ Dependency Injection через props                            │
│ ✅ Context API для глобальних залежностей                      │
│ ✅ Custom hooks як абстракція                                  │
└────────────────────────────────────────────────────────────────┘

ПРИКЛАД В REACT:

// ❌ ПОГАНО
function UserProfile() {
    const [user, setUser] = useState(null);
    
    useEffect(() => {
        // SRP: компонент робить занадто багато
        fetch('/api/user')
            .then(res => res.json())
            .then(data => setUser(data));
    }, []);
    
    // OCP: важко розширити
    // DIP: пряма залежність від fetch
    
    return <div>{user?.name}</div>;
}

// ✅ ДОБРЕ
// Абстракція для API (DIP)
const userAPI = {
    getUser: () => fetch('/api/user').then(r => r.json())
};

// Custom hook (SRP)
function useUser(api) {
    const [user, setUser] = useState(null);
    
    useEffect(() => {
        api.getUser().then(setUser);
    }, [api]);
    
    return user;
}

// Компонент (SRP - тільки UI)
function UserProfile({ api = userAPI }) { // DIP - injection
    const user = useUser(api);
    
    return <div>{user?.name}</div>;
}

ТЕСТУВАННЯ:

// Mock API для тестів (DIP)
const mockAPI = {
    getUser: () => Promise.resolve({ name: 'Test User' })
};

<UserProfile api={mockAPI} />

ПЕРЕВАГИ SOLID В REACT:
✅ Легше тестувати
✅ Переповторюване використання
✅ Слабка зв'язаність
✅ Краща структура коду
✅ Легше підтримувати

КОЛИ ВИКОРИСТОВУВАТИ:
- Великі проекти
- Команда розробників
- Довгострокова підтримка
- Складна бізнес-логіка

КОЛИ НЕ OVERENGINEER:
- Маленькі компоненти
- Прототипи
- Прості додатки
*/

console.log('--- КІНЕЦЬ ---');
