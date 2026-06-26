// ==================== ТЕСТУВАННЯ ФРОНТЕНДУ ====================

// Основні інструменти:
// - Jest / Vitest - test runner та assertion бібліотека
// - React Testing Library - тестування React компонентів
// - Cypress / Playwright - E2E тестування
// - MSW (Mock Service Worker) - мокування API

// ==================== UNIT ТЕСТИ (JEST/VITEST) ====================

// describe - група тестів
// test/it - окремий тест
// expect - перевірка результату

console.log('=== БАЗОВІ ПРИКЛАДИ UNIT ТЕСТІВ ===');

// utils.js
function sum(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function filterByAge(users, minAge) {
  return users.filter(user => user.age >= minAge);
}

// utils.test.js
/*
describe('Math utilities', () => {
  test('sum додає два числа', () => {
    expect(sum(2, 3)).toBe(5);
    expect(sum(-1, 1)).toBe(0);
    expect(sum(0, 0)).toBe(0);
  });

  test('multiply множить два числа', () => {
    expect(multiply(3, 4)).toBe(12);
    expect(multiply(0, 5)).toBe(0);
  });
});

describe('String utilities', () => {
  test('capitalize робить першу літеру великою', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('world')).toBe('World');
  });

  test('capitalize обробляє порожній рядок', () => {
    expect(capitalize('')).toBe('');
    expect(capitalize(null)).toBe('');
  });
});

describe('Array utilities', () => {
  test('filterByAge фільтрує користувачів за віком', () => {
    const users = [
      { name: 'John', age: 25 },
      { name: 'Jane', age: 17 },
      { name: 'Bob', age: 30 }
    ];
    
    const result = filterByAge(users, 18);
    
    expect(result).toHaveLength(2);
    expect(result[0].name).toBe('John');
    expect(result[1].name).toBe('Bob');
  });
});
*/

// ==================== MATCHERS (ПЕРЕВІРКИ) ====================

console.log('\n=== MATCHERS ===');

/*
// Рівність
expect(value).toBe(5); // строга рівність ===
expect(value).toEqual({ name: 'John' }); // глибока рівність для об'єктів

// Числа
expect(value).toBeGreaterThan(3);
expect(value).toBeLessThan(10);
expect(value).toBeCloseTo(0.3); // для float чисел

// Рядки
expect(str).toMatch(/pattern/);
expect(str).toContain('substring');

// Масиви та ітерабельні
expect(array).toContain(item);
expect(array).toHaveLength(3);
expect(array).toEqual(expect.arrayContaining([1, 2, 3]));

// Об'єкти
expect(obj).toHaveProperty('name');
expect(obj).toMatchObject({ name: 'John' });

// Булеві значення
expect(value).toBeTruthy();
expect(value).toBeFalsy();
expect(value).toBeNull();
expect(value).toBeUndefined();
expect(value).toBeDefined();

// Винятки
expect(() => throwError()).toThrow();
expect(() => throwError()).toThrow('Error message');

// Заперечення
expect(value).not.toBe(10);
*/

// ==================== АСИНХРОННІ ТЕСТИ ====================

console.log('\n=== АСИНХРОННІ ТЕСТИ ===');

// api.js
async function fetchUser(id) {
  const response = await fetch(`https://api.example.com/users/${id}`);
  return response.json();
}

function fetchUserCallback(id, callback) {
  setTimeout(() => {
    callback({ id, name: 'John' });
  }, 100);
}

// api.test.js
/*
describe('Async tests', () => {
  // Async/await
  test('fetchUser повертає користувача', async () => {
    const user = await fetchUser(1);
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('name');
  });

  // Promise
  test('fetchUser з promise', () => {
    return fetchUser(1).then(user => {
      expect(user.id).toBe(1);
    });
  });

  // Callback
  test('fetchUserCallback викликає callback', (done) => {
    fetchUserCallback(1, (user) => {
      expect(user.id).toBe(1);
      done(); // обов'язково викликати done()
    });
  });

  // Очікування помилки
  test('fetchUser з помилкою', async () => {
    await expect(fetchUser(999)).rejects.toThrow();
  });
});
*/

// ==================== МОКУВАННЯ (MOCKING) ====================

console.log('\n=== МОКУВАННЯ ===');

/*
// Мокування функцій
describe('Mocking', () => {
  test('мокування callback функції', () => {
    const mockCallback = jest.fn(x => x + 1);
    
    [1, 2, 3].forEach(mockCallback);
    
    // Перевірки
    expect(mockCallback).toHaveBeenCalledTimes(3);
    expect(mockCallback).toHaveBeenCalledWith(1);
    expect(mockCallback).toHaveBeenLastCalledWith(3);
    expect(mockCallback.mock.results[0].value).toBe(2);
  });

  test('мокування з повернутим значенням', () => {
    const mock = jest.fn();
    mock.mockReturnValue(42);
    
    expect(mock()).toBe(42);
    expect(mock()).toBe(42);
  });

  test('мокування один раз', () => {
    const mock = jest.fn();
    mock
      .mockReturnValueOnce(10)
      .mockReturnValueOnce(20)
      .mockReturnValue(30);
    
    expect(mock()).toBe(10);
    expect(mock()).toBe(20);
    expect(mock()).toBe(30);
    expect(mock()).toBe(30);
  });
});

// Мокування модулів
jest.mock('./api', () => ({
  fetchUser: jest.fn(() => Promise.resolve({ id: 1, name: 'Mock User' }))
}));

// Мокування часу
jest.useFakeTimers();

test('setTimeout', () => {
  const callback = jest.fn();
  setTimeout(callback, 1000);
  
  expect(callback).not.toHaveBeenCalled();
  jest.runAllTimers();
  expect(callback).toHaveBeenCalled();
});

jest.useRealTimers();
*/

// ==================== REACT TESTING LIBRARY ====================

console.log('\n=== ТЕСТУВАННЯ REACT КОМПОНЕНТІВ ===');

/*
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Button.jsx
function Button({ onClick, children, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

// Button.test.jsx
describe('Button component', () => {
  test('рендерить текст кнопки', () => {
    render(<Button>Click me</Button>);
    
    const button = screen.getByText('Click me');
    expect(button).toBeInTheDocument();
  });

  test('викликає onClick при кліку', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    const button = screen.getByText('Click me');
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('не викликає onClick якщо disabled', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick} disabled>Click me</Button>);
    
    const button = screen.getByText('Click me');
    fireEvent.click(button);
    
    expect(handleClick).not.toHaveBeenCalled();
    expect(button).toBeDisabled();
  });
});

// ==================== БІЛЬШ СКЛАДНИЙ КОМПОНЕНТ ====================

// UserForm.jsx
function UserForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-label="name"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-label="email"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

// UserForm.test.jsx
describe('UserForm', () => {
  test('відправляє форму з правильними даними', async () => {
    const handleSubmit = jest.fn();
    const user = userEvent.setup();
    
    render(<UserForm onSubmit={handleSubmit} />);
    
    // Заповнення форми
    await user.type(screen.getByLabelText('name'), 'John Doe');
    await user.type(screen.getByLabelText('email'), 'john@example.com');
    
    // Відправка
    await user.click(screen.getByText('Submit'));
    
    expect(handleSubmit).toHaveBeenCalledWith({
      name: 'John Doe',
      email: 'john@example.com'
    });
  });
});

// ==================== QUERIES (ПОШУК ЕЛЕМЕНТІВ) ====================

// Пріоритет queries:
// 1. getByRole - найкращий (доступність)
screen.getByRole('button', { name: /submit/i });

// 2. getByLabelText - для форм
screen.getByLabelText('Username');

// 3. getByPlaceholderText
screen.getByPlaceholderText('Enter name');

// 4. getByText
screen.getByText('Hello World');

// 5. getByDisplayValue - поточне значення input
screen.getByDisplayValue('John');

// 6. getByAltText - для зображень
screen.getByAltText('Profile picture');

// 7. getByTitle
screen.getByTitle('Delete');

// 8. getByTestId - крайній випадок
screen.getByTestId('custom-element');

// Варіанти:
// getBy - кидає помилку якщо не знайдено (синхронно)
// queryBy - повертає null якщо не знайдено
// findBy - асинхронний, чекає появи елемента

// Множинні:
// getAllBy, queryAllBy, findAllBy

// ==================== АСИНХРОННІ КОМПОНЕНТИ ====================

// UserList.jsx
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

// UserList.test.jsx
describe('UserList', () => {
  test('завантажує та показує користувачів', async () => {
    // Мокування fetch
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve([
          { id: 1, name: 'John' },
          { id: 2, name: 'Jane' }
        ])
      })
    );

    render(<UserList />);

    // Спочатку loading
    expect(screen.getByText('Loading...')).toBeInTheDocument();

    // Чекаємо завантаження
    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    // Перевіряємо користувачів
    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('Jane')).toBeInTheDocument();
  });
});

// ==================== ТЕСТУВАННЯ HOOKS ====================

import { renderHook, act } from '@testing-library/react';

// useCounter.js
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

// useCounter.test.js
describe('useCounter', () => {
  test('ініціалізується з початковим значенням', () => {
    const { result } = renderHook(() => useCounter(10));
    expect(result.current.count).toBe(10);
  });

  test('increment збільшує значення', () => {
    const { result } = renderHook(() => useCounter());
    
    act(() => {
      result.current.increment();
    });
    
    expect(result.current.count).toBe(1);
  });

  test('reset скидає до початкового значення', () => {
    const { result } = renderHook(() => useCounter(5));
    
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.reset();
    });
    
    expect(result.current.count).toBe(5);
  });
});

// ==================== SNAPSHOT ТЕСТИ ====================

test('Button snapshot', () => {
  const { container } = render(<Button>Click me</Button>);
  expect(container).toMatchSnapshot();
});

// При першому запуску створюється snapshot файл
// При наступних - порівнюється з ним
// Якщо зміни навмисні - npm test -- -u (update)

// ==================== MSW (MOCK SERVICE WORKER) ====================

import { rest } from 'msw';
import { setupServer } from 'msw/node';

// Налаштування мок сервера
const server = setupServer(
  rest.get('/api/users', (req, res, ctx) => {
    return res(
      ctx.json([
        { id: 1, name: 'John' },
        { id: 2, name: 'Jane' }
      ])
    );
  }),

  rest.post('/api/users', async (req, res, ctx) => {
    const newUser = await req.json();
    return res(ctx.json({ id: 3, ...newUser }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

// Використання в тестах
test('створює нового користувача', async () => {
  const response = await fetch('/api/users', {
    method: 'POST',
    body: JSON.stringify({ name: 'Bob' })
  });
  const user = await response.json();
  
  expect(user.id).toBe(3);
  expect(user.name).toBe('Bob');
});

// ==================== ТЕСТУВАННЯ CONTEXT API ====================

// ThemeContext.jsx
const ThemeContext = React.createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ThemedButton.jsx
function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Current: {theme}
    </button>
  );
}

// ThemedButton.test.jsx
test('змінює тему при кліку', async () => {
  const user = userEvent.setup();
  
  render(
    <ThemeProvider>
      <ThemedButton />
    </ThemeProvider>
  );

  expect(screen.getByText(/Current: light/i)).toBeInTheDocument();
  
  await user.click(screen.getByRole('button'));
  
  expect(screen.getByText(/Current: dark/i)).toBeInTheDocument();
});
*/

// ==================== E2E ТЕСТИ (CYPRESS) ====================

console.log('\n=== E2E ТЕСТУВАННЯ (CYPRESS) ===');

/*
// cypress/e2e/login.cy.js
describe('Login page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/login');
  });

  it('дозволяє користувачу увійти', () => {
    // Заповнення форми
    cy.get('[data-testid="email-input"]').type('user@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    
    // Натискання кнопки
    cy.get('[data-testid="submit-button"]').click();
    
    // Перевірка перенаправлення
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome back!').should('be.visible');
  });

  it('показує помилку при невірних даних', () => {
    cy.get('[data-testid="email-input"]').type('wrong@example.com');
    cy.get('[data-testid="password-input"]').type('wrongpass');
    cy.get('[data-testid="submit-button"]').click();
    
    cy.contains('Invalid credentials').should('be.visible');
  });

  it('валідує обов\'язкові поля', () => {
    cy.get('[data-testid="submit-button"]').click();
    cy.contains('Email is required').should('be.visible');
  });
});

// Інтерцепція API запитів
cy.intercept('POST', '/api/login', {
  statusCode: 200,
  body: { token: 'fake-jwt-token' }
}).as('loginRequest');

cy.get('button').click();
cy.wait('@loginRequest');
*/

// ==================== E2E ТЕСТИ (PLAYWRIGHT) ====================

console.log('\n=== E2E ТЕСТУВАННЯ (PLAYWRIGHT) ===');

/*
import { test, expect } from '@playwright/test';

test.describe('User authentication', () => {
  test('successful login', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    
    await page.fill('[data-testid="email-input"]', 'user@example.com');
    await page.fill('[data-testid="password-input"]', 'password123');
    await page.click('[data-testid="submit-button"]');
    
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator('text=Welcome back!')).toBeVisible();
  });

  test('failed login shows error', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    
    await page.fill('[data-testid="email-input"]', 'wrong@example.com');
    await page.fill('[data-testid="password-input"]', 'wrongpass');
    await page.click('[data-testid="submit-button"]');
    
    await expect(page.locator('text=Invalid credentials')).toBeVisible();
  });
});

// Мокування API в Playwright
await page.route('**/api/users', route => {
  route.fulfill({
    status: 200,
    body: JSON.stringify([
      { id: 1, name: 'John' }
    ])
  });
});
*/

// ==================== SETUP ФАЙЛИ ====================

console.log('\n=== НАЛАШТУВАННЯ ===');

/*
// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '\\.(css|less|scss)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|svg)$': '<rootDir>/__mocks__/fileMock.js'
  },
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/index.js',
    '!src/**/*.test.{js,jsx}'
  ]
};

// jest.setup.js
import '@testing-library/jest-dom';

// Глобальні моки
global.matchMedia = global.matchMedia || function() {
  return {
    matches: false,
    addListener: jest.fn(),
    removeListener: jest.fn()
  };
};

// vite.config.js (для Vitest)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
});
*/

// ==================== BEST PRACTICES ====================

console.log('\n=== КРАЩІ ПРАКТИКИ ===');
console.log(`
1. ТЕСТУЙТЕ ПОВЕДІНКУ, НЕ РЕАЛІЗАЦІЮ
   ❌ expect(component.state.count).toBe(5)
   ✅ expect(screen.getByText('Count: 5')).toBeInTheDocument()

2. ВИКОРИСТОВУЙТЕ СЕМАНТИЧНІ QUERIES
   ❌ screen.getByTestId('submit-btn')
   ✅ screen.getByRole('button', { name: /submit/i })

3. ІЗОЛЮЙТЕ ТЕСТИ
   - Кожен тест має бути незалежним
   - Використовуйте beforeEach для setup
   - Очищайте моки після кожного тесту

4. ТЕСТУЙТЕ ЯК КОРИСТУВАЧ
   ❌ wrapper.find('.button').simulate('click')
   ✅ userEvent.click(screen.getByRole('button'))

5. АСИНХРОННІСТЬ
   ✅ await waitFor(() => expect(...))
   ✅ await screen.findByText('...')

6. СТРУКТУРА ТЕСТІВ (AAA)
   - Arrange (підготовка)
   - Act (дія)
   - Assert (перевірка)

7. COVERAGE
   - Прагніть до 80%+ покриття
   - Але 100% ≠ якісні тести
   - Важливіше тестувати критичні шляхи

8. НАЗВИ ТЕСТІВ
   ✅ test('shows error when email is invalid', ...)
   ❌ test('test 1', ...)

9. МОКИ
   - Мокайте зовнішні залежності
   - Не мокайте те, що тестуєте
   - Очищайте моки між тестами

10. E2E ТЕСТИ
    - Тестуйте критичні user flows
    - Меншу кількість, але якісних
    - Використовуйте data-testid для стабільності
`);

// ==================== СТРУКТУРА ПРОЕКТУ ====================

console.log('\n=== СТРУКТУРА ТЕСТІВ ===');
console.log(`
src/
├── components/
│   ├── Button/
│   │   ├── Button.jsx
│   │   ├── Button.test.jsx
│   │   └── Button.module.css
│   └── UserForm/
│       ├── UserForm.jsx
│       └── UserForm.test.jsx
├── hooks/
│   ├── useCounter.js
│   └── useCounter.test.js
├── utils/
│   ├── helpers.js
│   └── helpers.test.js
└── __tests__/
    ├── integration/
    └── e2e/

// Або окрема папка
tests/
├── unit/
├── integration/
└── e2e/
`);

// ==================== КОМАНДИ ====================

console.log('\n=== КОМАНДИ ===');
console.log(`
# Запуск тестів
npm test
npm run test:watch  # watch mode
npm run test:coverage  # з покриттям

# Оновлення snapshots
npm test -- -u

# Запуск конкретного файлу
npm test Button.test.jsx

# Cypress
npx cypress open  # GUI
npx cypress run   # headless

# Playwright
npx playwright test
npx playwright test --headed
npx playwright test --debug
npx playwright test --ui
`);
