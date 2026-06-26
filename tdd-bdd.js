// ==================== TDD та BDD - МЕТОДОЛОГІЇ РОЗРОБКИ ====================

// ==================== TDD (Test-Driven Development) ====================

/*
TDD - Розробка через тестування
Це методологія, де тести пишуться ПЕРЕД написанням коду.

ЦИКЛ TDD (Red-Green-Refactor):
1. RED (Червоний) - написати тест, який не проходить
2. GREEN (Зелений) - написати мінімальний код, щоб тест пройшов
3. REFACTOR (Рефакторинг) - покращити код, не порушуючи тести

ПЕРЕВАГИ TDD:
✓ Код покритий тестами з самого початку
✓ Краще розуміння вимог до коду
✓ Менше багів
✓ Легший рефакторинг
✓ Краща архітектура коду (код стає більш модульним)
✓ Документація через тести

НЕДОЛІКИ TDD:
✗ Більше часу на початкових етапах
✗ Потребує дисципліни та досвіду
✗ Може бути надлишковим для простих задач
✗ Складно застосовувати до UI або legacy коду
*/

// ==================== ПРИКЛАД TDD ====================

console.log('=== ПРИКЛАД ПРОЦЕСУ TDD ===');

// КРОК 1: RED - Пишемо тест для функції, яка ще не існує
/*
// calculator.test.js
describe('Calculator', () => {
  test('повинен додавати два числа', () => {
    const calculator = new Calculator();
    expect(calculator.add(2, 3)).toBe(5);
  });
});

// Тест НЕ ПРОХОДИТЬ - RED ❌
// Error: Calculator is not defined
*/

// КРОК 2: GREEN - Пишемо мінімальний код
/*
// calculator.js
class Calculator {
  add(a, b) {
    return a + b; // Мінімальна реалізація
  }
}

// Тест ПРОХОДИТЬ - GREEN ✅
*/

// КРОК 3: Додаємо новий тест - RED
/*
test('повинен віднімати два числа', () => {
  const calculator = new Calculator();
  expect(calculator.subtract(5, 3)).toBe(2);
});

// Тест НЕ ПРОХОДИТЬ - RED ❌
*/

// КРОК 4: Додаємо код - GREEN
/*
class Calculator {
  add(a, b) {
    return a + b;
  }
  
  subtract(a, b) {
    return a - b;
  }
}

// Тест ПРОХОДИТЬ - GREEN ✅
*/

// КРОК 5: REFACTOR - Покращуємо код (якщо потрібно)
/*
class Calculator {
  add(a, b) {
    return this._calculate(a, b, (x, y) => x + y);
  }
  
  subtract(a, b) {
    return this._calculate(a, b, (x, y) => x - y);
  }
  
  _calculate(a, b, operation) {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Аргументи повинні бути числами');
    }
    return operation(a, b);
  }
}

// Всі тести все ще ПРОХОДЯТЬ - GREEN ✅
*/

// ==================== СКЛАДНІШИЙ ПРИКЛАД TDD ====================

console.log('=== TDD: Розробка User Service ===');

/*
// ВИМОГА: Створити сервіс для роботи з користувачами

// КРОК 1: RED - Тест для створення користувача
test('повинен створити користувача з валідними даними', () => {
  const userService = new UserService();
  const user = userService.createUser('John', 'john@example.com');
  
  expect(user).toHaveProperty('id');
  expect(user.name).toBe('John');
  expect(user.email).toBe('john@example.com');
});

// КРОК 2: GREEN - Мінімальна реалізація
class UserService {
  createUser(name, email) {
    return {
      id: Date.now(),
      name,
      email
    };
  }
}

// КРОК 3: RED - Додаємо тест валідації
test('повинен викинути помилку для невалідного email', () => {
  const userService = new UserService();
  expect(() => {
    userService.createUser('John', 'invalid-email');
  }).toThrow('Невалідний email');
});

// КРОК 4: GREEN - Додаємо валідацію
class UserService {
  createUser(name, email) {
    if (!this._isValidEmail(email)) {
      throw new Error('Невалідний email');
    }
    
    return {
      id: Date.now(),
      name,
      email
    };
  }
  
  _isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}

// КРОК 5: REFACTOR - Покращуємо валідацію
class UserService {
  constructor() {
    this.users = [];
  }
  
  createUser(name, email) {
    this._validateUser(name, email);
    
    const user = {
      id: this._generateId(),
      name: name.trim(),
      email: email.toLowerCase(),
      createdAt: new Date()
    };
    
    this.users.push(user);
    return user;
  }
  
  _validateUser(name, email) {
    if (!name || name.trim().length === 0) {
      throw new Error('Ім\'я обов\'язкове');
    }
    
    if (!this._isValidEmail(email)) {
      throw new Error('Невалідний email');
    }
    
    if (this.users.some(u => u.email === email.toLowerCase())) {
      throw new Error('Email вже використовується');
    }
  }
  
  _isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  _generateId() {
    return `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
*/

// ==================== BDD (Behavior-Driven Development) ====================

/*
BDD - Розробка керована поведінкою
Це розширення TDD, яке фокусується на поведінці системи з точки зору користувача.

ОСНОВНІ ПРИНЦИПИ BDD:
- Тести описують поведінку, а не реалізацію
- Використовується природна мова (Given-When-Then)
- Залучає не-технічних стейкхолдерів
- Фокус на бізнес-вимогах

СТРУКТУРА BDD (Given-When-Then):
- GIVEN (Дано) - початковий контекст/стан
- WHEN (Коли) - дія/подія
- THEN (Тоді) - очікуваний результат

ПЕРЕВАГИ BDD:
✓ Зрозумілі тести для всіх (включно з PM, QA, бізнесом)
✓ Живе документація вимог
✓ Краща комунікація в команді
✓ Фокус на реальних сценаріях використання
✓ Менше непотрібних тестів

НЕДОЛІКИ BDD:
✗ Потребує навчання всієї команди
✗ Може бути надлишковим для технічних деталей
✗ Потребує підтримки Given-When-Then структури
*/

// ==================== ПРИКЛАД BDD ====================

console.log('=== ПРИКЛАД BDD ТЕСТІВ ===');

/*
// BDD з використанням Jest/Vitest

describe('Корзина покупок', () => {
  describe('Додавання товарів', () => {
    test('GIVEN порожня корзина WHEN додаю товар THEN товар з\'являється в корзині', () => {
      // GIVEN - Дано
      const cart = new ShoppingCart();
      const product = { id: 1, name: 'Ноутбук', price: 1000 };
      
      // WHEN - Коли
      cart.addItem(product);
      
      // THEN - Тоді
      expect(cart.getItems()).toHaveLength(1);
      expect(cart.getItems()[0]).toEqual(product);
    });
    
    test('GIVEN корзина з товаром WHEN додаю той самий товар THEN кількість збільшується', () => {
      // GIVEN
      const cart = new ShoppingCart();
      const product = { id: 1, name: 'Ноутбук', price: 1000 };
      cart.addItem(product);
      
      // WHEN
      cart.addItem(product);
      
      // THEN
      expect(cart.getItems()[0].quantity).toBe(2);
    });
  });
  
  describe('Видалення товарів', () => {
    test('GIVEN корзина з товаром WHEN видаляю товар THEN корзина порожня', () => {
      // GIVEN
      const cart = new ShoppingCart();
      const product = { id: 1, name: 'Ноутбук', price: 1000 };
      cart.addItem(product);
      
      // WHEN
      cart.removeItem(product.id);
      
      // THEN
      expect(cart.getItems()).toHaveLength(0);
    });
  });
  
  describe('Підрахунок суми', () => {
    test('GIVEN корзина з кількома товарами WHEN підраховую суму THEN отримую правильний total', () => {
      // GIVEN
      const cart = new ShoppingCart();
      cart.addItem({ id: 1, name: 'Ноутбук', price: 1000 });
      cart.addItem({ id: 2, name: 'Миша', price: 50 });
      cart.addItem({ id: 1, name: 'Ноутбук', price: 1000 }); // +1 ноутбук
      
      // WHEN
      const total = cart.getTotal();
      
      // THEN
      expect(total).toBe(2050); // 2*1000 + 50
    });
  });
});
*/

// ==================== BDD З CUCUMBER/GHERKIN ====================

console.log('=== BDD: Cucumber/Gherkin синтаксис ===');

/*
Cucumber використовує Gherkin - мову для опису тест-кейсів

// login.feature
Feature: Авторизація користувача
  Як користувач
  Я хочу мати можливість авторизуватися
  Щоб отримати доступ до свого акаунту

  Scenario: Успішна авторизація з валідними даними
    Given я на сторінці авторизації
    And я зареєстрований користувач з email "user@example.com" та паролем "password123"
    When я ввожу "user@example.com" в поле email
    And я ввожу "password123" в поле пароль
    And я натискаю кнопку "Увійти"
    Then я маю бути перенаправлений на dashboardсторінку
    And я маю побачити повідомлення "Ласкаво просимо!"

  Scenario: Невдала авторизація з невалідним паролем
    Given я на сторінці авторизації
    When я ввожу "user@example.com" в поле email
    And я ввожу "wrongpassword" в поле пароль
    And я натискаю кнопку "Увійти"
    Then я маю залишитися на сторінці авторизації
    And я маю побачити помилку "Невірний email або пароль"

  Scenario Outline: Валідація полів форми
    Given я на сторінці авторизації
    When я ввожу "<email>" в поле email
    And я ввожу "<password>" в поле пароль
    And я натискаю кнопку "Увійти"
    Then я маю побачити помилку "<error>"

    Examples:
      | email              | password    | error                    |
      |                    | password123 | Email обов'язковий       |
      | invalid-email      | password123 | Невалідний email         |
      | user@example.com   |             | Пароль обов'язковий      |
      | user@example.com   | 123         | Пароль занадто короткий  |
*/

// ==================== РЕАЛІЗАЦІЯ BDD ТЕСТІВ ====================

/*
// Steps definition (JavaScript)
import { Given, When, Then } from '@cucumber/cucumber';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginPage } from './LoginPage';

Given('я на сторінці авторизації', function () {
  render(<LoginPage />);
});

Given('я зареєстрований користувач з email {string} та паролем {string}', 
  function (email, password) {
    this.registeredUser = { email, password };
    // Тут можна зробити мок API для реєстрації
  }
);

When('я ввожу {string} в поле email', async function (email) {
  const user = userEvent.setup();
  const emailInput = screen.getByLabelText(/email/i);
  await user.type(emailInput, email);
});

When('я ввожу {string} в поле пароль', async function (password) {
  const user = userEvent.setup();
  const passwordInput = screen.getByLabelText(/пароль/i);
  await user.type(passwordInput, password);
});

When('я натискаю кнопку {string}', async function (buttonText) {
  const user = userEvent.setup();
  const button = screen.getByRole('button', { name: buttonText });
  await user.click(button);
});

Then('я маю бути перенаправлений на dashboard сторінку', function () {
  expect(window.location.pathname).toBe('/dashboard');
});

Then('я маю побачити повідомлення {string}', function (message) {
  expect(screen.getByText(message)).toBeInTheDocument();
});

Then('я маю залишитися на сторінці авторизації', function () {
  expect(window.location.pathname).toBe('/login');
});

Then('я маю побачити помилку {string}', function (error) {
  expect(screen.getByText(error)).toBeInTheDocument();
});
*/

// ==================== TDD vs BDD: ПОРІВНЯННЯ ====================

console.log('=== TDD vs BDD ===');

/*
┌──────────────────┬────────────────────────────┬────────────────────────────┐
│   Аспект         │          TDD               │          BDD               │
├──────────────────┼────────────────────────────┼────────────────────────────┤
│ Фокус            │ Технічна реалізація        │ Поведінка бізнес-логіки    │
│ Мова             │ Технічна термінологія      │ Природна мова (Gherkin)    │
│ Аудиторія        │ Розробники                 │ Вся команда (PM, QA, Dev)  │
│ Рівень           │ Unit, Integration          │ Integration, E2E           │
│ Структура        │ Arrange-Act-Assert         │ Given-When-Then            │
│ Інструменти      │ Jest, Vitest, Mocha        │ Cucumber, Playwright       │
│ Складність       │ Простіше для розробників   │ Потребує навчання команди  │
│ Документація     │ Технічна                   │ Бізнес-орієнтована         │
└──────────────────┴────────────────────────────┴────────────────────────────┘

КОЛИ ВИКОРИСТОВУВАТИ TDD:
- Розробка бібліотек та утиліт
- Складна бізнес-логіка
- Алгоритми та обчислення
- Рефакторинг існуючого коду
- Команда з досвідчених розробників

КОЛИ ВИКОРИСТОВУВАТИ BDD:
- Розробка features для користувачів
- E2E тестування
- Коли потрібне залучення бізнесу та QA
- User flows та сценарії
- Живе документація вимог
*/

// ==================== ПРАКТИЧНИЙ ПРИКЛАД: ПОЄДНАННЯ TDD ТА BDD ====================

console.log('=== Поєднання TDD та BDD ===');

/*
СЦЕНАРІЙ: Розробка функціоналу "Кошик покупок"

1. BDD - Визначення поведінки (з бізнесом):

Feature: Кошик покупок
  Scenario: Додавання товару в кошик
    Given я на сторінці товару "MacBook Pro"
    And товар доступний на складі
    When я натискаю "Додати в кошик"
    Then товар має з'явитися в кошику
    And кількість елементів в кошику має бути 1
    And загальна сума має бути 2500$

2. TDD - Реалізація (розробка):

// test: ShoppingCart.test.js
describe('ShoppingCart', () => {
  test('додає товар в порожній кошик', () => {
    const cart = new ShoppingCart();
    const product = { id: 1, name: 'MacBook Pro', price: 2500 };
    
    cart.addItem(product);
    
    expect(cart.getItemCount()).toBe(1);
    expect(cart.getTotal()).toBe(2500);
  });
  
  test('збільшує кількість при додаванні існуючого товару', () => {
    const cart = new ShoppingCart();
    const product = { id: 1, name: 'MacBook Pro', price: 2500 };
    
    cart.addItem(product);
    cart.addItem(product);
    
    expect(cart.getItemCount()).toBe(2);
    expect(cart.getTotal()).toBe(5000);
  });
});

// code: ShoppingCart.js
class ShoppingCart {
  constructor() {
    this.items = new Map();
  }
  
  addItem(product) {
    if (this.items.has(product.id)) {
      const item = this.items.get(product.id);
      item.quantity += 1;
    } else {
      this.items.set(product.id, {
        ...product,
        quantity: 1
      });
    }
  }
  
  getItemCount() {
    return Array.from(this.items.values())
      .reduce((sum, item) => sum + item.quantity, 0);
  }
  
  getTotal() {
    return Array.from(this.items.values())
      .reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }
}
*/

// ==================== ПІДСУМОК ====================

/*
✅ КЛЮЧОВІ ПОРАДИ:

1. TDD:
   - Завжди починайте з тесту
   - Пишіть мінімальний код для проходження тесту
   - Рефакторте після того, як тест зелений
   - Один тест - одна перевірка
   - Тести мають бути швидкими

2. BDD:
   - Використовуйте Given-When-Then структуру
   - Пишіть тести, які зрозумілі бізнесу
   - Фокусуйтеся на поведінці, а не реалізації
   - Залучайте всю команду до написання scenarios
   - Тримайте scenarios актуальними

3. Загальні:
   - Не перфекціоністуйте - 80% покриття краще за 0%
   - Тести - це теж код, підтримуйте їх в чистоті
   - Якщо тест складно написати - код погано спроектований
   - Швидкість виконання тестів критична
   - Ізолюйте тести один від одного

🎯 ЦІЛІ:
- Код з меншою кількістю багів
- Впевненість при рефакторингу
- Жива документація
- Краща архітектура
- Швидший розвиток в довгостроковій перспективі
*/

console.log('\n=== Запам\'ятайте: Тест, який ніколи не падав - погано написаний тест! ===');
