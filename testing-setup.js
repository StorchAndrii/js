// ==================== НАЛАШТУВАННЯ ТЕСТОВОГО СЕРЕДОВИЩА ====================

// ==================== package.json ====================
/*
{
  "name": "my-react-app",
  "version": "1.0.0",
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:watch": "vitest --watch",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "cypress:open": "cypress open",
    "cypress:run": "cypress run"
  },
  "devDependencies": {
    // Vitest (альтернатива Jest)
    "vitest": "^1.0.0",
    "@vitest/ui": "^1.0.0",
    "@vitest/coverage-v8": "^1.0.0",
    
    // React Testing Library
    "@testing-library/react": "^14.0.0",
    "@testing-library/jest-dom": "^6.1.0",
    "@testing-library/user-event": "^14.5.0",
    
    // Jest (якщо використовуєте Jest замість Vitest)
    "jest": "^29.7.0",
    "jest-environment-jsdom": "^29.7.0",
    "@babel/preset-react": "^7.23.0",
    
    // MSW для мокування API
    "msw": "^2.0.0",
    
    // Playwright для E2E
    "@playwright/test": "^1.40.0",
    
    // Cypress для E2E (альтернатива)
    "cypress": "^13.0.0",
    
    // jsdom
    "jsdom": "^23.0.0"
  }
}
*/

// ==================== vitest.config.js ====================
/*
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    // Глобальні налаштування
    globals: true,
    
    // Середовище для тестів (jsdom для DOM API)
    environment: 'jsdom',
    
    // Setup файл
    setupFiles: ['./src/test/setup.ts'],
    
    // Coverage
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/test/',
        '**/*.test.{js,jsx,ts,tsx}',
        '**/*.spec.{js,jsx,ts,tsx}',
        '**/types.ts',
        '**/*.d.ts',
      ],
      include: ['src/**/*.{js,jsx,ts,tsx}'],
      all: true,
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
    
    // CSS modules
    css: {
      modules: {
        classNameStrategy: 'non-scoped',
      },
    },
  },
  
  // Алиаси
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@utils': path.resolve(__dirname, './src/utils'),
    },
  },
});
*/

// ==================== jest.config.js ====================
/*
module.exports = {
  // Середовище тестування
  testEnvironment: 'jsdom',
  
  // Setup файли
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.js'],
  
  // Трансформація файлів
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': ['babel-jest', { presets: ['@babel/preset-react'] }],
  },
  
  // Ігнорування node_modules
  transformIgnorePatterns: [
    'node_modules/(?!(module-to-transform)/)',
  ],
  
  // Модульні мапінги
  moduleNameMapper: {
    // CSS modules
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    
    // Зображення
    '\\.(jpg|jpeg|png|gif|svg)$': '<rootDir>/__mocks__/fileMock.js',
    
    // Алиаси
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@hooks/(.*)$': '<rootDir>/src/hooks/$1',
    '^@utils/(.*)$': '<rootDir>/src/utils/$1',
  },
  
  // Збір покриття
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.test.{js,jsx,ts,tsx}',
    '!src/**/*.spec.{js,jsx,ts,tsx}',
    '!src/index.js',
    '!src/**/*.d.ts',
  ],
  
  // Пороги покриття
  coverageThresholds: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  
  // Тайм-аут для тестів
  testTimeout: 10000,
};
*/

// ==================== src/test/setup.js (або setup.ts) ====================
/*
import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Автоматичне очищення після кожного тесту
afterEach(() => {
  cleanup();
});

// Глобальні моки

// IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
};

// ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
};

// matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// scrollTo
global.scrollTo = vi.fn();

// localStorage mock
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};
global.localStorage = localStorageMock;

// sessionStorage mock
const sessionStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};
global.sessionStorage = sessionStorageMock;

// Console warnings/errors
const originalError = console.error;
const originalWarn = console.warn;

beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Warning: ReactDOM.render') ||
       args[0].includes('Not implemented: HTMLFormElement.prototype.submit'))
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
  
  console.warn = (...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('componentWillReceiveProps')
    ) {
      return;
    }
    originalWarn.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
  console.warn = originalWarn;
});
*/

// ==================== __mocks__/fileMock.js ====================
/*
module.exports = 'test-file-stub';
*/

// ==================== src/test/utils/test-utils.jsx ====================
/*
// Кастомний render з провайдерами
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/contexts/ThemeContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false, // Вимкнути повтори в тестах
    },
  },
});

export function renderWithProviders(
  ui,
  {
    route = '/',
    ...renderOptions
  } = {}
) {
  window.history.pushState({}, 'Test page', route);

  function Wrapper({ children }) {
    return (
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </BrowserRouter>
      </QueryClientProvider>
    );
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}

// Re-export everything
export * from '@testing-library/react';
export { renderWithProviders as render };
*/

// ==================== src/test/mocks/handlers.js (MSW) ====================
/*
import { http, HttpResponse } from 'msw';

export const handlers = [
  // GET запит
  http.get('/api/users', ({ request }) => {
    const url = new URL(request.url);
    const query = url.searchParams.get('q');
    
    const users = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    ];
    
    const filtered = query
      ? users.filter(u => u.name.toLowerCase().includes(query.toLowerCase()))
      : users;
    
    return HttpResponse.json(filtered);
  }),

  // GET з параметрами
  http.get('/api/users/:id', ({ params }) => {
    const { id } = params;
    return HttpResponse.json({
      id: Number(id),
      name: `User ${id}`,
      email: `user${id}@example.com`,
    });
  }),

  // POST запит
  http.post('/api/users', async ({ request }) => {
    const newUser = await request.json();
    return HttpResponse.json(
      { id: 123, ...newUser },
      { status: 201 }
    );
  }),

  // PUT запит
  http.put('/api/users/:id', async ({ params, request }) => {
    const { id } = params;
    const updates = await request.json();
    return HttpResponse.json({
      id: Number(id),
      ...updates,
    });
  }),

  // DELETE запит
  http.delete('/api/users/:id', () => {
    return new HttpResponse(null, { status: 204 });
  }),

  // Помилка
  http.get('/api/error', () => {
    return HttpResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }),

  // Затримка
  http.get('/api/slow', async () => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return HttpResponse.json({ message: 'Slow response' });
  }),
];
*/

// ==================== src/test/mocks/server.js ====================
/*
import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);
*/

// ==================== src/test/mocks/browser.js ====================
/*
// Для browser environment (Storybook, development)
import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);
*/

// ==================== Додавання MSW в setup.js ====================
/*
import { beforeAll, afterEach, afterAll } from 'vitest';
import { server } from './mocks/server';

// Запуск MSW server
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

// Скидання handlers після кожного тесту
afterEach(() => server.resetHandlers());

// Закриття після всіх тестів
afterAll(() => server.close());
*/

// ==================== playwright.config.ts ====================
/*
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Папка з тестами
  testDir: './e2e',
  
  // Тайм-аут для тестів
  timeout: 30 * 1000,
  
  // Очікування assertions
  expect: {
    timeout: 5000,
  },
  
  // Паралельність
  fullyParallel: true,
  
  // Провал при failing тестах на CI
  forbidOnly: !!process.env.CI,
  
  // Повтори при провалі
  retries: process.env.CI ? 2 : 0,
  
  // Воркери
  workers: process.env.CI ? 1 : undefined,
  
  // Reporter
  reporter: [
    ['html'],
    ['list'],
  ],
  
  // Спільні налаштування
  use: {
    // Base URL
    baseURL: 'http://localhost:5173',
    
    // Трейси при провалі
    trace: 'on-first-retry',
    
    // Screenshots
    screenshot: 'only-on-failure',
    
    // Video
    video: 'retain-on-failure',
  },

  // Проекти (браузери)
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],

  // Веб-сервер
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
});
*/

// ==================== cypress.config.js ====================
/*
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    // Base URL
    baseUrl: 'http://localhost:5173',
    
    // Папка з тестами
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    
    // Screenshots
    screenshotsFolder: 'cypress/screenshots',
    
    // Videos
    videosFolder: 'cypress/videos',
    video: true,
    
    // Viewport
    viewportWidth: 1280,
    viewportHeight: 720,
    
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  
  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite',
    },
  },
});
*/

// ==================== .github/workflows/test.yml (CI/CD) ====================
/*
name: Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run unit tests
        run: npm run test:coverage
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/coverage-final.json
          
  e2e:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Install Playwright
        run: npx playwright install --with-deps
      
      - name: Run E2E tests
        run: npm run test:e2e
      
      - name: Upload test results
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: playwright-report
          path: playwright-report/
*/

// ==================== КОРИСНІ КОМАНДИ ====================

console.log(`
# Встановлення залежностей
npm install --save-dev vitest @vitest/ui @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom

# MSW
npm install --save-dev msw
npx msw init public/ --save

# Playwright
npm install --save-dev @playwright/test
npx playwright install

# Cypress
npm install --save-dev cypress
npx cypress open

# Запуск тестів
npm test                    # запуск всіх тестів
npm run test:watch          # watch mode
npm run test:coverage       # з покриттям
npm run test:ui             # UI інтерфейс

# Playwright
npm run test:e2e            # запуск E2E
npm run test:e2e:ui         # UI mode
npx playwright show-report  # звіт
npx playwright codegen      # генерація тестів

# Cypress
npx cypress open            # відкрити GUI
npx cypress run             # headless mode

# Coverage
npm run test:coverage       # генерація звіту
open coverage/index.html    # відкрити звіт
`);

console.log('Конфігурація готова! Скопіюйте потрібні файли у ваш проект.');
