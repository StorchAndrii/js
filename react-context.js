// ============================================
// REACT CONTEXT API - УПРАВЛІННЯ СТАНОМ
// ============================================

/*
CONTEXT API - дозволяє передавати дані через дерево компонентів
без пропсів на кожному рівні (prop drilling).

КОЛИ ВИКОРИСТОВУВАТИ:
✅ Тема (light/dark mode)
✅ Авторизований користувач
✅ Мова інтерфейсу
✅ Глобальні налаштування
✅ Кошик покупок (невеликий)

КОЛИ НЕ ВИКОРИСТОВУВАТИ:
❌ Часті оновлення (використовуйте Redux/Zustand)
❌ Складна логіка (використовуйте state managers)
❌ Оптимізація performance-critical коду
*/

import React, { createContext, useContext, useState, useReducer, useMemo } from 'react';

// ═══════════════════════════════════════════════
// 1. PROP DRILLING ПРОБЛЕМА
// ═══════════════════════════════════════════════

/*
PROP DRILLING - передача пропсів через багато рівнів

❌ БЕЗ CONTEXT:

App
 └─ Header (user)
     └─ Navigation (user)
         └─ UserMenu (user)
             └─ UserProfile (user)  ← використовує

Всі проміжні компоненти отримують user, хоч не використовують!
*/

// БЕЗ Context - prop drilling
function AppWithoutContext() {
    const [user, setUser] = useState({ name: "Олег", role: "admin" });

    return <Header user={user} />;
}

function Header({ user }) {
    return <Navigation user={user} />;
}

function Navigation({ user }) {
    return <UserMenu user={user} />;
}

function UserMenu({ user }) {
    return <UserProfile user={user} />;
}

function UserProfile({ user }) {
    return <div>Привіт, {user.name}!</div>;
}

// ✅ З CONTEXT - прямий доступ
const UserContext = createContext();

function AppWithContext() {
    const [user, setUser] = useState({ name: "Олег", role: "admin" });

    return (
        <UserContext.Provider value={user}>
            <Header />
        </UserContext.Provider>
    );
}

function Header2() {
    return <Navigation2 />; // Не потрібен user!
}

function Navigation2() {
    return <UserMenu2 />; // Не потрібен user!
}

function UserMenu2() {
    return <UserProfile2 />; // Не потрібен user!
}

function UserProfile2() {
    const user = useContext(UserContext); // Прямий доступ!
    return <div>Привіт, {user.name}!</div>;
}

// ═══════════════════════════════════════════════
// 2. СТВОРЕННЯ CONTEXT
// ═══════════════════════════════════════════════

/*
КРОКИ:
1. createContext() - створити контекст
2. Provider - обгорнути компоненти
3. useContext() - використати в компонентах
*/

// Крок 1: Створюємо контекст
const ThemeContext = createContext();

// Можна вказати значення за замовчуванням
const ThemeContext2 = createContext({
    theme: 'light',
    toggleTheme: () => {}
});

// Крок 2: Provider компонент
function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const value = {
        theme,
        toggleTheme
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

// Крок 3: Використання в App
function App3() {
    return (
        <ThemeProvider>
            <div className="app">
                <Header3 />
                <Content />
                <Footer />
            </div>
        </ThemeProvider>
    );
}

// Крок 4: Споживання контексту
function Header3() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <header style={{ 
            background: theme === 'light' ? '#fff' : '#333',
            color: theme === 'light' ? '#000' : '#fff'
        }}>
            <h1>My App</h1>
            <button onClick={toggleTheme}>
                {theme === 'light' ? '🌙' : '☀️'}
            </button>
        </header>
    );
}

function Content() {
    const { theme } = useContext(ThemeContext);

    return (
        <main style={{ 
            background: theme === 'light' ? '#f5f5f5' : '#222',
            color: theme === 'light' ? '#000' : '#fff'
        }}>
            <p>Контент сторінки</p>
        </main>
    );
}

// ═══════════════════════════════════════════════
// 3. CUSTOM HOOK ДЛЯ CONTEXT
// ═══════════════════════════════════════════════

/*
BEST PRACTICE - створювати кастомний хук для контексту
*/

const AuthContext = createContext();

// Custom hook
function useAuth() {
    const context = useContext(AuthContext);
    
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    
    return context;
}

// Provider
function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const login = async (email, password) => {
        setIsLoading(true);
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                body: JSON.stringify({ email, password })
            });
            const userData = await response.json();
            setUser(userData);
        } catch (error) {
            console.error('Login failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
    };

    const value = {
        user,
        isLoading,
        login,
        logout,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// Використання
function LoginForm() {
    const { login, isLoading } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        login(email, password);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button disabled={isLoading}>
                {isLoading ? 'Завантаження...' : 'Увійти'}
            </button>
        </form>
    );
}

function UserProfile3() {
    const { user, logout, isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <div>Увійдіть в систему</div>;
    }

    return (
        <div>
            <h2>Привіт, {user.name}!</h2>
            <button onClick={logout}>Вийти</button>
        </div>
    );
}

// ═══════════════════════════════════════════════
// 4. МНОЖИННІ CONTEXTS
// ═══════════════════════════════════════════════

/*
Можна використовувати кілька контекстів разом
*/

const ThemeContext3 = createContext();
const UserContext3 = createContext();
const LanguageContext = createContext();

function App4() {
    const [theme, setTheme] = useState('light');
    const [user, setUser] = useState(null);
    const [language, setLanguage] = useState('uk');

    return (
        <ThemeContext3.Provider value={{ theme, setTheme }}>
            <UserContext3.Provider value={{ user, setUser }}>
                <LanguageContext.Provider value={{ language, setLanguage }}>
                    <MainApp />
                </LanguageContext.Provider>
            </UserContext3.Provider>
        </ThemeContext3.Provider>
    );
}

// Краще винести у окремі Provider компоненти
function AppProviders({ children }) {
    return (
        <ThemeProvider>
            <AuthProvider>
                <LanguageProvider>
                    {children}
                </LanguageProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}

function App5() {
    return (
        <AppProviders>
            <MainApp />
        </AppProviders>
    );
}

// ═══════════════════════════════════════════════
// 5. CONTEXT З USEREDUCER
// ═══════════════════════════════════════════════

/*
Для складної логіки краще використовувати useReducer
*/

const CartContext = createContext();

// Reducer
function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM':
            const existingItem = state.items.find(
                item => item.id === action.payload.id
            );
            
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    )
                };
            }
            
            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1 }]
            };
            
        case 'REMOVE_ITEM':
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload)
            };
            
        case 'UPDATE_QUANTITY':
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                )
            };
            
        case 'CLEAR_CART':
            return {
                ...state,
                items: []
            };
            
        default:
            return state;
    }
}

// Provider
function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, { items: [] });

    // Обчислювані значення
    const totalItems = state.items.reduce(
        (sum, item) => sum + item.quantity, 
        0
    );
    
    const totalPrice = state.items.reduce(
        (sum, item) => sum + (item.price * item.quantity),
        0
    );

    const value = {
        items: state.items,
        totalItems,
        totalPrice,
        addItem: (item) => dispatch({ type: 'ADD_ITEM', payload: item }),
        removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', payload: id }),
        updateQuantity: (id, quantity) => 
            dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } }),
        clearCart: () => dispatch({ type: 'CLEAR_CART' })
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

// Custom hook
function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
}

// Використання
function ProductCard({ product }) {
    const { addItem } = useCart();

    return (
        <div className="product">
            <h3>{product.name}</h3>
            <p>{product.price} грн</p>
            <button onClick={() => addItem(product)}>
                Додати в кошик
            </button>
        </div>
    );
}

function CartSummary() {
    const { items, totalItems, totalPrice, clearCart } = useCart();

    return (
        <div className="cart">
            <h2>Кошик ({totalItems} товарів)</h2>
            <ul>
                {items.map(item => (
                    <li key={item.id}>
                        {item.name} x {item.quantity} = {item.price * item.quantity} грн
                    </li>
                ))}
            </ul>
            <p><strong>Всього: {totalPrice} грн</strong></p>
            <button onClick={clearCart}>Очистити кошик</button>
        </div>
    );
}

// ═══════════════════════════════════════════════
// 6. ОПТИМІЗАЦІЯ PERFORMANCE
// ═══════════════════════════════════════════════

/*
ПРОБЛЕМА: Кожне оновлення Context ре-рендерить ВСІ споживачі

РІШЕННЯ:
1. useMemo для value
2. Розділити контексти
3. Context + React.memo
*/

// ❌ БЕЗ ОПТИМІЗАЦІЇ
function BadProvider({ children }) {
    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState('light');

    // Створюється новий об'єкт при кожному рендері!
    const value = {
        user,
        setUser,
        theme,
        setTheme
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

// ✅ З ОПТИМІЗАЦІЄЮ - useMemo
function GoodProvider({ children }) {
    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState('light');

    // Мемоїзуємо value
    const value = useMemo(() => ({
        user,
        setUser,
        theme,
        setTheme
    }), [user, theme]); // Оновлюється лише коли змінюються залежності

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

// ✅ КРАЩЕ - розділити контексти
const UserStateContext = createContext();
const UserActionsContext = createContext();

function BetterUserProvider({ children }) {
    const [user, setUser] = useState(null);

    // Функції не змінюються
    const login = (userData) => setUser(userData);
    const logout = () => setUser(null);

    const actions = useMemo(() => ({
        login,
        logout
    }), []); // Пустий масив - не змінюється

    return (
        <UserStateContext.Provider value={user}>
            <UserActionsContext.Provider value={actions}>
                {children}
            </UserActionsContext.Provider>
        </UserStateContext.Provider>
    );
}

// Окремі hooks
function useUserState() {
    return useContext(UserStateContext);
}

function useUserActions() {
    return useContext(UserActionsContext);
}

// Використання
function UserDisplay() {
    const user = useUserState(); // Ре-рендериться при зміні user
    
    return <div>{user?.name}</div>;
}

function LogoutButton() {
    const { logout } = useUserActions(); // НЕ ре-рендериться при зміні user!
    
    return <button onClick={logout}>Вийти</button>;
}

// ═══════════════════════════════════════════════
// 7. CONTEXT SELECTOR PATTERN
// ═══════════════════════════════════════════════

/*
Підписка на частину стану
*/

// Власний hook з селектором
function useContextSelector(context, selector) {
    const value = useContext(context);
    const selected = useMemo(() => selector(value), [value, selector]);
    return selected;
}

// Використання
const AppStateContext = createContext();

function ComponentA() {
    // Підписується тільки на user.name
    const userName = useContextSelector(
        AppStateContext,
        state => state.user.name
    );
    
    return <div>{userName}</div>;
}

function ComponentB() {
    // Підписується тільки на theme
    const theme = useContextSelector(
        AppStateContext,
        state => state.theme
    );
    
    return <div style={{ background: theme }}></div>;
}

// ═══════════════════════════════════════════════
// 8. ПРИКЛАД - БАГАТОМОВНІСТЬ (i18n)
// ═══════════════════════════════════════════════

const translations = {
    uk: {
        welcome: 'Ласкаво просимо',
        login: 'Увійти',
        logout: 'Вийти',
        hello: (name) => `Привіт, ${name}!`
    },
    en: {
        welcome: 'Welcome',
        login: 'Log In',
        logout: 'Log Out',
        hello: (name) => `Hello, ${name}!`
    }
};

const LanguageContext2 = createContext();

function LanguageProvider({ children }) {
    const [language, setLanguage] = useState('uk');

    const t = (key, ...args) => {
        const translation = translations[language][key];
        
        if (typeof translation === 'function') {
            return translation(...args);
        }
        
        return translation || key;
    };

    const value = useMemo(() => ({
        language,
        setLanguage,
        t
    }), [language]);

    return (
        <LanguageContext2.Provider value={value}>
            {children}
        </LanguageContext2.Provider>
    );
}

function useLanguage() {
    const context = useContext(LanguageContext2);
    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }
    return context;
}

// Використання
function Greeting({ userName }) {
    const { t } = useLanguage();
    
    return <h1>{t('hello', userName)}</h1>;
}

function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();
    
    return (
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="uk">Українська</option>
            <option value="en">English</option>
        </select>
    );
}

// ═══════════════════════════════════════════════
// 9. ПРИКЛАД - SETTINGS
// ═══════════════════════════════════════════════

const SettingsContext = createContext();

function SettingsProvider({ children }) {
    const [settings, setSettings] = useState(() => {
        // Завантаження з localStorage
        const saved = localStorage.getItem('settings');
        return saved ? JSON.parse(saved) : {
            theme: 'light',
            fontSize: 16,
            notifications: true,
            language: 'uk'
        };
    });

    // Збереження в localStorage при зміні
    React.useEffect(() => {
        localStorage.setItem('settings', JSON.stringify(settings));
    }, [settings]);

    const updateSetting = (key, value) => {
        setSettings(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const resetSettings = () => {
        setSettings({
            theme: 'light',
            fontSize: 16,
            notifications: true,
            language: 'uk'
        });
    };

    const value = useMemo(() => ({
        settings,
        updateSetting,
        resetSettings
    }), [settings]);

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
}

function useSettings() {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within SettingsProvider');
    }
    return context;
}

// Використання
function SettingsPanel() {
    const { settings, updateSetting, resetSettings } = useSettings();

    return (
        <div>
            <h2>Налаштування</h2>
            
            <label>
                Тема:
                <select 
                    value={settings.theme}
                    onChange={(e) => updateSetting('theme', e.target.value)}
                >
                    <option value="light">Світла</option>
                    <option value="dark">Темна</option>
                </select>
            </label>

            <label>
                Розмір шрифту:
                <input 
                    type="range"
                    min="12"
                    max="24"
                    value={settings.fontSize}
                    onChange={(e) => updateSetting('fontSize', Number(e.target.value))}
                />
                {settings.fontSize}px
            </label>

            <label>
                <input 
                    type="checkbox"
                    checked={settings.notifications}
                    onChange={(e) => updateSetting('notifications', e.target.checked)}
                />
                Повідомлення
            </label>

            <button onClick={resetSettings}>
                Скинути налаштування
            </button>
        </div>
    );
}

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│                      REACT CONTEXT API                         │
└────────────────────────────────────────────────────────────────┘

ОСНОВИ:
1. createContext() - створити контекст
2. <Context.Provider value={...}> - обгорнути компоненти
3. useContext(Context) - використати значення

СТРУКТУРА:

// Створення
const MyContext = createContext(defaultValue);

// Provider
function MyProvider({ children }) {
    const [state, setState] = useState(initialState);
    
    const value = useMemo(() => ({
        state,
        setState
    }), [state]);
    
    return (
        <MyContext.Provider value={value}>
            {children}
        </MyContext.Provider>
    );
}

// Custom Hook
function useMyContext() {
    const context = useContext(MyContext);
    if (!context) {
        throw new Error('Must be used within MyProvider');
    }
    return context;
}

// Використання
function Component() {
    const { state, setState } = useMyContext();
    return <div>{state}</div>;
}

ПЕРЕВАГИ CONTEXT:
✅ Немає prop drilling
✅ Простота використання
✅ Вбудований в React
✅ TypeScript підтримка
✅ Добре для глобальних даних

НЕДОЛІКИ:
❌ Всі споживачі ре-рендеряться
❌ Немає селекторів (із коробки)
❌ Немає middleware
❌ Немає DevTools
❌ Складно дебажити

КОЛИ ВИКОРИСТОВУВАТИ:
✅ Теми
✅ Авторизація
✅ Мова
✅ Налаштування
✅ Рідкісні оновлення
✅ Середні додатки

КОЛИ НЕ ВИКОРИСТОВУВАТИ:
❌ Часті оновлення (> 1 раз/сек)
❌ Великі додатки
❌ Складна логіка
❌ Потрібні middleware
❌ Потрібна time-travel debugging

АЛЬТЕРНАТИВИ:
- Redux - для великих додатків
- Zustand - легкий state manager
- Jotai - атомарний стан
- Recoil - Facebook's state manager
- MobX - reactive state
- Valtio - proxy-based state

ОПТИМІЗАЦІЯ:
✅ useMemo для value
✅ Розділяти state та actions
✅ Розділяти великі контексти
✅ Context Selectors
✅ React.memo для компонентів
✅ Мемоїзувати функції

BEST PRACTICES:
✅ Створюйте custom hooks
✅ Валідуйте context (throw Error)
✅ Використовуйте TypeScript
✅ Зберігайте в localStorage якщо потрібно
✅ Документуйте API
✅ Тестуйте Providers

АНТИПАТЕРНИ:
❌ Один великий контекст для всього
❌ Передавати функції без useMemo
❌ Занадто глибока вкладеність
❌ Використання для всього
❌ Відсутність Error Boundary
❌ Мутування context value

ПРИКЛАДИ ВИКОРИСТАННЯ:
1. Theme Provider - тема додатка
2. Auth Provider - авторизація користувача
3. Language Provider - мультимовність
4. Settings Provider - налаштування
5. Cart Provider - кошик покупок (малий)
6. Notification Provider - повідомлення
7. Modal Provider - модальні вікна

CONTEXT + TYPESCRIPT:

interface User {
    id: string;
    name: string;
}

interface AuthContextType {
    user: User | null;
    login: (user: User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function useAuth(): AuthContextType {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}
*/

console.log('--- REACT CONTEXT COMPLETE ---');
