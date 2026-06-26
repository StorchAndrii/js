// ============================================
// REACT OPTIMIZATION - LAZY LOADING & VIRTUALIZATION
// ============================================

/*
ОПТИМІЗАЦІЯ REACT ДОДАТКІВ:
1. Code Splitting (React.lazy, Suspense)
2. Virtualization (react-window, react-virtualized)
3. Lazy Loading Images
4. Dynamic Imports

МЕТА: Завантажувати лише те, що потрібно зараз
*/

// ═══════════════════════════════════════════════
// 1. REACT.LAZY - CODE SPLITTING
// ═══════════════════════════════════════════════

/*
React.lazy - дозволяє завантажувати компоненти динамічно

БЕЗ LAZY:
┌────────────────────────────────────┐
│ Bundle.js (2MB)                    │
│ ├─ Home.js                         │
│ ├─ About.js                        │
│ ├─ Dashboard.js                    │
│ ├─ AdminPanel.js (великий!)        │
│ └─ Charts.js (великий!)            │
└────────────────────────────────────┘
Завантажується ВСЕ одразу 😞

З LAZY:
┌────────────────────────────────────┐
│ Main Bundle (500KB)                │
│ ├─ Home.js                         │
│ └─ Router                          │
└────────────────────────────────────┘
┌────────────────────────────────────┐
│ Admin Chunk (300KB)  ← завант. при переході
│ └─ AdminPanel.js                   │
└────────────────────────────────────┘
┌────────────────────────────────────┐
│ Charts Chunk (500KB) ← завант. при потребі
│ └─ Charts.js                       │
└────────────────────────────────────┘
*/

import React, { Suspense, lazy } from 'react';

// ❌ БЕЗ LAZY - завантажується одразу
// import AdminPanel from './AdminPanel';

// ✅ З LAZY - завантажується при потребі
const AdminPanel = lazy(() => import('./AdminPanel'));
const Dashboard = lazy(() => import('./Dashboard'));
const UserProfile = lazy(() => import('./UserProfile'));

// Компонент App
function App() {
    return (
        <div>
            <h1>My App</h1>
            
            {/* Suspense - показує fallback поки завантажується */}
            <Suspense fallback={<div>Завантаження...</div>}>
                <AdminPanel />
            </Suspense>
        </div>
    );
}

// З власним лоадером
function LoadingSpinner() {
    return (
        <div className="spinner">
            <div className="loader"></div>
            <p>Завантаження компонента...</p>
        </div>
    );
}

function App2() {
    return (
        <Suspense fallback={<LoadingSpinner />}>
            <Dashboard />
        </Suspense>
    );
}

// ═══════════════════════════════════════════════
// 2. ROUTE-BASED CODE SPLITTING
// ═══════════════════════════════════════════════

/*
НАЙКРАЩИЙ СПОСІБ - розділяти код по маршрутах
*/

// Lazy import сторінок
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Products = lazy(() => import('./pages/Products'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));

// React Router з lazy loading
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function AppWithRouting() {
    return (
        <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}

// Кращий варіант - окремий Suspense для кожного route
function AppWithBetterRouting() {
    return (
        <BrowserRouter>
            <Routes>
                <Route 
                    path="/" 
                    element={
                        <Suspense fallback={<PageLoader />}>
                            <Home />
                        </Suspense>
                    } 
                />
                <Route 
                    path="/admin" 
                    element={
                        <Suspense fallback={<AdminLoader />}>
                            <AdminDashboard />
                        </Suspense>
                    } 
                />
            </Routes>
        </BrowserRouter>
    );
}

// ═══════════════════════════════════════════════
// 3. NAMED EXPORTS З LAZY
// ═══════════════════════════════════════════════

/*
React.lazy працює лише з default export!

Для named exports потрібен проміжний модуль
*/

// ❌ НЕ ПРАЦЮЄ
// const { MyComponent } = lazy(() => import('./components'));

// ✅ РІШЕННЯ 1: Re-export
// components/index.js
export { default as MyComponent } from './MyComponent';

const MyComponent1 = lazy(() => import('./components'));

// ✅ РІШЕННЯ 2: Проміжний модуль
const MyComponent2 = lazy(() => 
    import('./components').then(module => ({
        default: module.MyComponent
    }))
);

// ✅ РІШЕННЯ 3: Власна функція
function lazyNamed(componentName, module) {
    return lazy(() =>
        import(module).then(mod => ({ default: mod[componentName] }))
    );
}

const Button = lazyNamed('Button', './components/Button');
const Input = lazyNamed('Input', './components/Input');

// ═══════════════════════════════════════════════
// 4. ERROR BOUNDARIES З LAZY
// ═══════════════════════════════════════════════

/*
Помилки при завантаженні потрібно обробляти
*/

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Error loading component:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div>
                    <h2>Помилка завантаження</h2>
                    <button onClick={() => window.location.reload()}>
                        Перезавантажити
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

// Використання
function AppWithErrorHandling() {
    return (
        <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
                <AdminPanel />
            </Suspense>
        </ErrorBoundary>
    );
}

// React 19+ - useError hook (майбутнє)
// function ErrorFallback({ error, resetError }) {
//     return (
//         <div>
//             <h2>Помилка: {error.message}</h2>
//             <button onClick={resetError}>Спробувати знову</button>
//         </div>
//     );
// }

// ═══════════════════════════════════════════════
// 5. PRELOADING (ПЕРЕДЗАВАНТАЖЕННЯ)
// ═══════════════════════════════════════════════

/*
Можна передзавантажувати компоненти до їх використання
*/

const HeavyComponent = lazy(() => import('./HeavyComponent'));

function AppWithPreloading() {
    const [showComponent, setShowComponent] = React.useState(false);

    // Preload при наведенні миші
    const handleMouseEnter = () => {
        import('./HeavyComponent'); // Починає завантаження
    };

    // Preload через setTimeout
    React.useEffect(() => {
        const timer = setTimeout(() => {
            import('./HeavyComponent'); // Завантажуємо заздалегідь
        }, 3000); // Через 3 секунди після mount
        
        return () => clearTimeout(timer);
    }, []);

    return (
        <div>
            <button 
                onMouseEnter={handleMouseEnter}
                onClick={() => setShowComponent(true)}
            >
                Показати компонент
            </button>
            
            {showComponent && (
                <Suspense fallback={<LoadingSpinner />}>
                    <HeavyComponent />
                </Suspense>
            )}
        </div>
    );
}

// Власна функція preload
function lazyWithPreload(importFunc) {
    const Component = lazy(importFunc);
    Component.preload = importFunc;
    return Component;
}

const Chart = lazyWithPreload(() => import('./Chart'));

// Використання
function Dashboard2() {
    React.useEffect(() => {
        Chart.preload(); // Передзавантажуємо
    }, []);

    return <Chart />;
}

// ═══════════════════════════════════════════════
// 6. REACT-WINDOW - ВІРТУАЛІЗАЦІЯ СПИСКІВ
// ═══════════════════════════════════════════════

/*
react-window - ефективне відображення великих списків

ПРОБЛЕМА БЕЗ ВІРТУАЛІЗАЦІЇ:
10,000 елементів → 10,000 DOM вузлів → ПОВІЛЬНО 😞

З ВІРТУАЛІЗАЦІЄЮ:
10,000 елементів → рендериться тільки 20 видимих → ШВИДКО ✅

┌────────────────────────┐
│  ↑ (невидимі)          │
├────────────────────────┤
│  Item 50  ← рендер     │
│  Item 51  ← рендер     │
│  Item 52  ← рендер     │
│  ...                   │
│  Item 70  ← рендер     │
├────────────────────────┤
│  ↓ (невидимі)          │
└────────────────────────┘
*/

import { FixedSizeList, VariableSizeList } from 'react-window';

// FIXED SIZE LIST - всі елементи однакової висоти
function VirtualizedList() {
    const items = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);

    const Row = ({ index, style }) => (
        <div style={style}>
            {items[index]}
        </div>
    );

    return (
        <FixedSizeList
            height={500}       // Висота контейнера
            itemCount={10000}  // Кількість елементів
            itemSize={50}      // Висота одного елемента
            width="100%"       // Ширина
        >
            {Row}
        </FixedSizeList>
    );
}

// VARIABLE SIZE LIST - елементи різної висоти
function VariableList() {
    const items = [
        { id: 1, name: "Коротке ім'я", height: 50 },
        { id: 2, name: "Дуже довге ім'я з багатьма деталями...", height: 100 },
        { id: 3, name: "Середнє", height: 75 },
    ];

    const getItemSize = (index) => items[index].height;

    const Row = ({ index, style }) => (
        <div style={style}>
            {items[index].name}
        </div>
    );

    return (
        <VariableSizeList
            height={500}
            itemCount={items.length}
            itemSize={getItemSize}  // Функція, що повертає висоту
            width="100%"
        >
            {Row}
        </VariableSizeList>
    );
}

// ═══════════════════════════════════════════════
// 7. GRID ВІРТУАЛІЗАЦІЯ
// ═══════════════════════════════════════════════

/*
Для сіток (таблиць, галерей)
*/

import { FixedSizeGrid } from 'react-window';

function VirtualizedGrid() {
    const Cell = ({ columnIndex, rowIndex, style }) => (
        <div style={style}>
            Row {rowIndex}, Col {columnIndex}
        </div>
    );

    return (
        <FixedSizeGrid
            columnCount={100}      // Кількість колонок
            columnWidth={100}      // Ширина колонки
            height={600}           // Висота контейнера
            rowCount={1000}        // Кількість рядків
            rowHeight={50}         // Висота рядка
            width={800}            // Ширина контейнера
        >
            {Cell}
        </FixedSizeGrid>
    );
}

// Таблиця з даними
function DataTable({ data }) {
    const Cell = ({ columnIndex, rowIndex, style }) => {
        const item = data[rowIndex];
        const columns = ['id', 'name', 'email', 'age'];
        const field = columns[columnIndex];
        
        return (
            <div style={{
                ...style,
                border: '1px solid #ddd',
                padding: '8px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
            }}>
                {item[field]}
            </div>
        );
    };

    return (
        <FixedSizeGrid
            columnCount={4}
            columnWidth={200}
            height={600}
            rowCount={data.length}
            rowHeight={50}
            width={800}
        >
            {Cell}
        </FixedSizeGrid>
    );
}

// ═══════════════════════════════════════════════
// 8. INFINITE SCROLL З REACT-WINDOW
// ═══════════════════════════════════════════════

/*
Нескінченний скрол - завантаження даних при прокрутці
*/

import { useState, useEffect } from 'react';
import InfiniteLoader from 'react-window-infinite-loader';

function InfiniteList() {
    const [items, setItems] = useState([]);
    const [hasMore, setHasMore] = useState(true);

    // Чи завантажений елемент
    const isItemLoaded = (index) => !hasMore || index < items.length;

    // Завантажити більше елементів
    const loadMoreItems = async (startIndex, stopIndex) => {
        if (!hasMore) return;

        // Симуляція API запиту
        const newItems = await fetch(
            `/api/items?start=${startIndex}&end=${stopIndex}`
        ).then(res => res.json());

        setItems(prev => [...prev, ...newItems]);

        if (newItems.length === 0) {
            setHasMore(false);
        }
    };

    const Row = ({ index, style }) => {
        if (!isItemLoaded(index)) {
            return <div style={style}>Завантаження...</div>;
        }

        return (
            <div style={style}>
                {items[index].name}
            </div>
        );
    };

    return (
        <InfiniteLoader
            isItemLoaded={isItemLoaded}
            itemCount={hasMore ? items.length + 1 : items.length}
            loadMoreItems={loadMoreItems}
        >
            {({ onItemsRendered, ref }) => (
                <FixedSizeList
                    height={500}
                    itemCount={items.length}
                    itemSize={50}
                    onItemsRendered={onItemsRendered}
                    ref={ref}
                    width="100%"
                >
                    {Row}
                </FixedSizeList>
            )}
        </InfiniteLoader>
    );
}

// ═══════════════════════════════════════════════
// 9. СТИЛІЗАЦІЯ REACT-WINDOW
// ═══════════════════════════════════════════════

/*
Кастомна стилізація віртуалізованих списків
*/

function StyledList() {
    const items = Array.from({ length: 1000 }, (_, i) => ({
        id: i,
        name: `Користувач ${i + 1}`,
        email: `user${i + 1}@example.com`
    }));

    const Row = ({ index, style }) => {
        const item = items[index];
        const isEven = index % 2 === 0;

        return (
            <div 
                style={{
                    ...style,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '12px',
                    backgroundColor: isEven ? '#f9f9f9' : '#fff',
                    borderBottom: '1px solid #e0e0e0',
                    transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#e3f2fd';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = isEven ? '#f9f9f9' : '#fff';
                }}
            >
                <div style={{ marginRight: '16px', fontWeight: 'bold' }}>
                    {item.name}
                </div>
                <div style={{ color: '#666' }}>
                    {item.email}
                </div>
            </div>
        );
    };

    return (
        <FixedSizeList
            height={600}
            itemCount={items.length}
            itemSize={60}
            width="100%"
            className="custom-scrollbar"
        >
            {Row}
        </FixedSizeList>
    );
}

// CSS для кастомного scrollbar
const CSS_SCROLLBAR = `
.custom-scrollbar::-webkit-scrollbar {
    width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
    background: #f1f1f1;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #555;
}
`;

// ═══════════════════════════════════════════════
// 10. LAZY LOADING IMAGES
// ═══════════════════════════════════════════════

/*
Ліниве завантаження зображень
*/

// Нативний Lazy Loading
function NativeLazyImage({ src, alt }) {
    return (
        <img 
            src={src} 
            alt={alt} 
            loading="lazy"  // ✅ Нативний lazy loading
        />
    );
}

// React Intersection Observer
import { useInView } from 'react-intersection-observer';

function LazyImage({ src, alt, placeholder }) {
    const { ref, inView } = useInView({
        triggerOnce: true,  // Завантажити один раз
        threshold: 0.1      // 10% видимості
    });

    return (
        <div ref={ref}>
            {inView ? (
                <img src={src} alt={alt} />
            ) : (
                <div style={{ 
                    width: '100%', 
                    height: '300px', 
                    backgroundColor: '#f0f0f0' 
                }}>
                    {placeholder || 'Завантаження...'}
                </div>
            )}
        </div>
    );
}

// З прогресивним завантаженням
function ProgressiveImage({ src, placeholder }) {
    const [imgSrc, setImgSrc] = useState(placeholder);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
            setImgSrc(src);
            setLoading(false);
        };
    }, [src]);

    return (
        <img 
            src={imgSrc} 
            alt="" 
            style={{
                filter: loading ? 'blur(10px)' : 'none',
                transition: 'filter 0.3s'
            }}
        />
    );
}

// Використання
function ImageGallery() {
    const images = [
        { id: 1, src: '/images/photo1.jpg', thumbnail: '/images/photo1-small.jpg' },
        { id: 2, src: '/images/photo2.jpg', thumbnail: '/images/photo2-small.jpg' },
        // ...
    ];

    return (
        <div className="gallery">
            {images.map(img => (
                <ProgressiveImage 
                    key={img.id}
                    src={img.src}
                    placeholder={img.thumbnail}
                />
            ))}
        </div>
    );
}

// ═══════════════════════════════════════════════
// 11. ПРАКТИЧНИЙ ПРИКЛАД - CHAT СПИСОК
// ═══════════════════════════════════════════════

function ChatList({ messages }) {
    const listRef = React.useRef();
    
    // Автоскрол до низу
    React.useEffect(() => {
        if (listRef.current) {
            listRef.current.scrollToItem(messages.length - 1);
        }
    }, [messages]);

    const Row = ({ index, style }) => {
        const message = messages[index];
        const isOwn = message.userId === 'currentUser';

        return (
            <div style={{
                ...style,
                display: 'flex',
                justifyContent: isOwn ? 'flex-end' : 'flex-start',
                padding: '8px 16px'
            }}>
                <div style={{
                    maxWidth: '70%',
                    padding: '12px',
                    borderRadius: '12px',
                    backgroundColor: isOwn ? '#007bff' : '#e9ecef',
                    color: isOwn ? 'white' : 'black'
                }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                        {message.userName}
                    </div>
                    <div>{message.text}</div>
                    <div style={{ 
                        fontSize: '12px', 
                        marginTop: '4px',
                        opacity: 0.7 
                    }}>
                        {new Date(message.timestamp).toLocaleTimeString()}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <FixedSizeList
            ref={listRef}
            height={600}
            itemCount={messages.length}
            itemSize={100}
            width="100%"
        >
            {Row}
        </FixedSizeList>
    );
}

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│              REACT OPTIMIZATION TECHNIQUES                     │
└────────────────────────────────────────────────────────────────┘

REACT.LAZY + SUSPENSE:
✅ Code splitting по routes
✅ Завантаження компонентів на вимогу
✅ Зменшення початкового bundle
✅ Краща продуктивність

Приклад:
const Component = lazy(() => import('./Component'));

<Suspense fallback={<Loader />}>
    <Component />
</Suspense>

REACT-WINDOW:
✅ Віртуалізація великих списків
✅ Рендер тільки видимих елементів
✅ Постійна продуктивність
✅ Підтримка grid та list

Приклад:
<FixedSizeList
    height={500}
    itemCount={10000}
    itemSize={50}
    width="100%"
>
    {Row}
</FixedSizeList>

LAZY LOADING IMAGES:
✅ Нативний loading="lazy"
✅ Intersection Observer API
✅ Прогресивне завантаження
✅ Placeholder images

Приклад:
<img src="photo.jpg" loading="lazy" alt="Photo" />

КОЛИ ВИКОРИСТОВУВАТИ:

React.lazy:
- Великі компоненти (Charts, Editors)
- Admin панелі
- Модальні вікна
- Different routes

react-window:
- Списки > 100 елементів
- Таблиці з багатьма рядками
- Чати
- Нескінченні скроли
- Галереї

Lazy Images:
- Галереї фото
- Довгі сторінки
- Соціальні мережі
- E-commerce

PERFORMANCE METRICS:

БЕЗ ОПТИМІЗАЦІЇ:
- Initial Bundle: 2MB
- FCP: 3.5s
- TTI: 5s
- 10,000 DOM nodes

З ОПТИМІЗАЦІЄЮ:
- Initial Bundle: 500KB ↓ 75%
- FCP: 1.2s ↓ 66%
- TTI: 1.8s ↓ 64%
- 50 DOM nodes ↓ 99.5%

BEST PRACTICES:
✅ Route-based code splitting
✅ Preload важливі компоненти
✅ Error boundaries для lazy
✅ Skeleton loaders замість spinners
✅ Віртуалізація для списків > 100
✅ loading="lazy" для зображень
✅ Оptimize images (WebP, compression)
✅ Використовуйте React DevTools Profiler

АНТИПАТЕРНИ:
❌ Lazy для маленьких компонентів
❌ Занадто багато lazy boundaries
❌ Відсутність fallback в Suspense
❌ Віртуалізація для малих списків
❌ Ігнорування error boundaries
❌ Завантаження всіх зображень одразу

TOOLS:
- webpack-bundle-analyzer - аналіз bundle
- React DevTools Profiler - профілювання
- Lighthouse - метрики продуктивності
- react-window - віртуалізація
- react-intersection-observer - lazy loading

АЛЬТЕРНАТИВИ:
- react-virtualized (старіший, більше функцій)
- @tanstack/react-virtual (новий, легкий)
- react-virtuoso (easy API)
*/

console.log('--- REACT OPTIMIZATION COMPLETE ---');
