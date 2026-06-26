// ============================================
// REACT HOOKS - ПОВНИЙ ГАЙД
// ============================================

/*
HOOKS - це функції, які дозволяють "зачепитися" за стан React
та lifecycle методи з функціональних компонентів.

ОСНОВНІ HOOKS:
- useState - стан компонента
- useEffect - побічні ефекти
- useContext - контекст
- useReducer - складний стан
- useCallback - мемоїзація функцій
- useMemo - мемоїзація значень
- useRef - посилання
- useLayoutEffect - синхронні ефекти
- useImperativeHandle - імперативні методи
- useDebugValue - дебаг custom hooks

Додані в React 16.8 (лютий 2019)
*/

// ═══════════════════════════════════════════════
// 1. useEffect - ПОБІЧНІ ЕФЕКТИ
// ═══════════════════════════════════════════════

/*
useEffect - виконання побічних ефектів (side effects):
- Запити до API
- Підписки (subscriptions)
- Таймери
- Маніпуляції DOM
- Логування

СИНТАКСИС:
useEffect(effectFunction, dependencyArray)

effectFunction - функція з побічним ефектом
dependencyArray - масив залежностей (опціонально)
*/

// ПРИКЛАД 1: Запит при монтуванні
/*
import { useState, useEffect } from 'react';

function UserProfile({ userId }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        // Побічний ефект
        setLoading(true);
        
        fetch(`/api/users/${userId}`)
            .then(res => res.json())
            .then(data => {
                setUser(data);
                setLoading(false);
            });
    }, [userId]); // ← Залежності: повтор коли userId змінюється
    
    if (loading) return <div>Завантаження...</div>;
    
    return <div>{user.name}</div>;
}
*/

/*
LIFECYCLE MAPPING (Class → Hooks):

componentDidMount:
  useEffect(() => {
    // Виконується один раз після монтування
  }, []); // ← Порожній масив залежностей

componentDidUpdate:
  useEffect(() => {
    // Виконується після кожного рендеру
  }); // ← Без масиву залежностей

componentDidUpdate (з умовою):
  useEffect(() => {
    // Виконується коли prop змінюється
  }, [prop]);

componentWillUnmount:
  useEffect(() => {
    return () => {
      // Cleanup функція
      // Виконується перед unmount
    };
  }, []);
*/

// ПРИКЛАД 2: Cleanup (очищення)
/*
function Timer() {
    const [seconds, setSeconds] = useState(0);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(s => s + 1);
        }, 1000);
        
        // Cleanup function
        return () => {
            clearInterval(interval); // ← Очищення при unmount
        };
    }, []); // Тільки при монтуванні
    
    return <div>Секунд: {seconds}</div>;
}
*/

// ПРИКЛАД 3: Множинні useEffect
/*
function Component({ userId, theme }) {
    // ✅ Розділяйте різну логіку на різні useEffect
    
    // Ефект 1: Запит користувача
    useEffect(() => {
        fetch(`/api/users/${userId}`)
            .then(res => res.json())
            .then(data => console.log(data));
    }, [userId]);
    
    // Ефект 2: Зміна теми
    useEffect(() => {
        document.body.className = theme;
        
        return () => {
            document.body.className = '';
        };
    }, [theme]);
    
    // Ефект 3: Аналітика
    useEffect(() => {
        analytics.track('Page viewed');
    }, []);
}
*/

// МАСИВ ЗАЛЕЖНОСТЕЙ - ПРАВИЛА

/*
1. БЕЗ МАСИВУ - виконується ПІСЛЯ КОЖНОГО рендеру
   useEffect(() => {
     console.log('Кожен рендер');
   });

2. ПОРОЖНІЙ МАСИВ [] - виконується ОДИН РАЗ (mount + unmount)
   useEffect(() => {
     console.log('Тільки при монтуванні');
     return () => console.log('Тільки при unmount');
   }, []);

3. З ЗАЛЕЖНОСТЯМИ [dep1, dep2] - виконується коли БУДЬ-ЯКА залежність змінюється
   useEffect(() => {
     console.log('Коли dep1 або dep2 змінюються');
   }, [dep1, dep2]);

❌ АНТИПАТЕРНИ:

// ❌ Забули залежність
function Component({ userId }) {
    const [user, setUser] = useState(null);
    
    useEffect(() => {
        fetch(`/api/users/${userId}`)  // ← Використовує userId
            .then(res => res.json())
            .then(setUser);
    }, []); // ❌ userId має бути в залежностях!
}

// ✅ Правильно
useEffect(() => {
    fetch(`/api/users/${userId}`)
        .then(res => res.json())
        .then(setUser);
}, [userId]); // ✅

// ❌ Об'єкт/масив як залежність (створюється кожен рендер)
function Component({ filters }) {
    useEffect(() => {
        // filters - новий об'єкт кожен рендер!
    }, [filters]); // ❌ Буде спрацьовувати кожен рендер
}

// ✅ Рішення: useMemo або деструктуризація
const { category, price } = filters;
useEffect(() => {
    // ...
}, [category, price]); // ✅

// ❌ Функція як залежність
function Component() {
    const handleClick = () => {}; // Нова функція кожен рендер
    
    useEffect(() => {
        // ...
    }, [handleClick]); // ❌ Буде спрацьовувати кожен рендер
}

// ✅ Рішення: useCallback
const handleClick = useCallback(() => {
    // ...
}, []); // ✅ Стабільне посилання
*/

// ПОШИРЕНІ ПАТТЕРНИ

/*
// Паттерн 1: Запобігання дії на застарілих даних
function SearchResults({ query }) {
    const [results, setResults] = useState([]);
    
    useEffect(() => {
        let cancelled = false;
        
        fetch(`/api/search?q=${query}`)
            .then(res => res.json())
            .then(data => {
                if (!cancelled) { // ← Перевірка
                    setResults(data);
                }
            });
        
        return () => {
            cancelled = true; // ← Cleanup
        };
    }, [query]);
}

// Паттерн 2: AbortController для fetch
function DataFetcher({ url }) {
    const [data, setData] = useState(null);
    
    useEffect(() => {
        const controller = new AbortController();
        
        fetch(url, { signal: controller.signal })
            .then(res => res.json())
            .then(setData)
            .catch(err => {
                if (err.name !== 'AbortError') {
                    console.error(err);
                }
            });
        
        return () => controller.abort();
    }, [url]);
}

// Паттерн 3: Event listeners
function WindowSize() {
    const [size, setSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    });
    
    useEffect(() => {
        const handleResize = () => {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        };
        
        window.addEventListener('resize', handleResize);
        
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    
    return <div>{size.width} x {size.height}</div>;
}

// Паттерн 4: Підписка на зовнішнє сховище
function useStore(store) {
    const [state, setState] = useState(store.getState());
    
    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setState(store.getState());
        });
        
        return unsubscribe; // Cleanup
    }, [store]);
    
    return state;
}
*/

// ═══════════════════════════════════════════════
// 2. useLayoutEffect - СИНХРОННІ ЕФЕКТИ
// ═══════════════════════════════════════════════

/*
useLayoutEffect - аналогічний useEffect, але:
- Виконується СИНХРОННО після DOM мутацій
- БЛОКУЄ візуальне оновлення браузера
- Виконується ПЕРЕД useEffect

КОЛИ ВИКОРИСТОВУВАТИ:
✅ Вимірювання DOM (розміри, позиції)
✅ Зміна DOM перед відображенням (запобігання мерехтінню)
✅ Синхронізація з DOM API

⚠️ УНИКАЙТЕ в більшості випадків (useEffect кращий)

TIMELINE:
1. Рендер компонента
2. React оновлює DOM
3. useLayoutEffect виконується (синхронно) ← БЛОКУЄ
4. Браузер малює на екран
5. useEffect виконується (асинхронно)
*/

/*
import { useState, useLayoutEffect, useRef } from 'react';

// ПРИКЛАД 1: Вимірювання елемента
function Tooltip({ children }) {
    const [tooltipHeight, setTooltipHeight] = useState(0);
    const ref = useRef(null);
    
    useLayoutEffect(() => {
        // Вимірюємо ПЕРЕД відображенням
        const height = ref.current.getBoundingClientRect().height;
        setTooltipHeight(height);
    }, [children]); // Коли контент змінюється
    
    return (
        <div
            ref={ref}
            style={{ top: `-${tooltipHeight}px` }} // Позиціонуємо
        >
            {children}
        </div>
    );
}

// ❌ З useEffect - побачимо мерехтіння
// ✅ З useLayoutEffect - плавно

// ПРИКЛАД 2: Запобігання мерехтінню
function ScrollToTop({ shouldScroll }) {
    useLayoutEffect(() => {
        if (shouldScroll) {
            window.scrollTo(0, 0); // Прокрутка ПЕРЕД відображенням
        }
    }, [shouldScroll]);
    
    return <div>Content</div>;
}

// ПРИКЛАД 3: Синхронізація з сторонньою бібліотекою
function Chart({ data }) {
    const canvasRef = useRef(null);
    
    useLayoutEffect(() => {
        const chart = new ThirdPartyChart(canvasRef.current);
        chart.render(data);
        
        return () => chart.destroy();
    }, [data]);
    
    return <canvas ref={canvasRef} />;
}

ПОРІВНЯННЯ useEffect vs useLayoutEffect:

┌────────────────────────────────────────────────────────┐
│                  useEffect                             │
├────────────────────────────────────────────────────────┤
│ ✅ Асинхронний (не блокує)                             │
│ ✅ Виконується після paint                             │
│ ✅ Використовуйте за замовчуванням                     │
│ ✅ Добре для: API запитів, підписок, логування         │
└────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────┐
│                useLayoutEffect                         │
├────────────────────────────────────────────────────────┤
│ ⚠️ Синхронний (блокує рендер)                         │
│ ⚠️ Виконується перед paint                            │
│ ⚠️ Використовуйте тільки коли потрібно                │
│ ✅ Добре для: вимірювань DOM, запобігання мерехтінню   │
└────────────────────────────────────────────────────────┘

ПРАВИЛО:
Спочатку завжди пробуйте useEffect.
Переходьте на useLayoutEffect тільки якщо є проблеми з мерехтінням.
*/

// ═══════════════════════════════════════════════
// 3. useMemo - МЕМОЇЗАЦІЯ ЗНАЧЕНЬ
// ═══════════════════════════════════════════════

/*
useMemo - кешує результат обчислення до зміни залежностей

СИНТАКСИС:
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);

КОЛИ ВИКОРИСТОВУВАТИ:
✅ Дорогі обчислення
✅ Запобігання непотрібним ререндерам дочірніх компонентів
✅ Стабільні посилання на об'єкти/масиви

⚠️ НЕ використовуйте для всього (є overhead)
*/

/*
import { useState, useMemo } from 'react';

// ПРИКЛАД 1: Дороге обчислення
function ExpensiveComponent({ items }) {
    const [filter, setFilter] = useState('');
    
    // ❌ БЕЗ useMemo - обчислюється кожен рендер
    const filteredItems = items.filter(item =>
        item.name.includes(filter)
    );
    
    // ✅ З useMemo - обчислюється тільки коли items або filter змінюються
    const filteredItems = useMemo(() => {
        console.log('Фільтрація...');
        return items.filter(item =>
            item.name.includes(filter)
        );
    }, [items, filter]); // Залежності
    
    return (
        <div>
            <input value={filter} onChange={e => setFilter(e.target.value)} />
            {filteredItems.map(item => <div key={item.id}>{item.name}</div>)}
        </div>
    );
}

// ПРИКЛАД 2: Складні обчислення
function FibonacciCalculator({ n }) {
    const fibonacci = useMemo(() => {
        console.log('Обчислення фібоначчі...');
        
        function fib(num) {
            if (num <= 1) return num;
            return fib(num - 1) + fib(num - 2);
        }
        
        return fib(n);
    }, [n]); // Перераховується тільки коли n змінюється
    
    return <div>Fibonacci({n}) = {fibonacci}</div>;
}

// ПРИКЛАД 3: Стабільне посилання на об'єкт
function Parent() {
    const [count, setCount] = useState(0);
    
    // ❌ Новий об'єкт кожен рендер
    const config = {
        theme: 'dark',
        lang: 'uk'
    };
    
    // ✅ Той самий об'єкт (якщо залежності не змінились)
    const config = useMemo(() => ({
        theme: 'dark',
        lang: 'uk'
    }), []); // Порожній масив - створюється один раз
    
    return <Child config={config} />;
}

const Child = React.memo(function Child({ config }) {
    console.log('Child render');
    // З useMemo - Child НЕ ререндериться коли Parent змінює count
    // Без useMemo - Child ререндериться (новий об'єкт config)
    return <div>{config.theme}</div>;
});

// ПРИКЛАД 4: Оптимізація списків
function ProductList({ products, sortBy }) {
    const sortedProducts = useMemo(() => {
        console.log('Сортування...');
        
        return [...products].sort((a, b) => {
            if (sortBy === 'price') {
                return a.price - b.price;
            }
            return a.name.localeCompare(b.name);
        });
    }, [products, sortBy]);
    
    return (
        <ul>
            {sortedProducts.map(product => (
                <li key={product.id}>{product.name} - {product.price}₴</li>
            ))}
        </ul>
    );
}

// ❌ АНТИПАТЕРН: Непотрібний useMemo
function Component() {
    // ❌ Просте обчислення - не потрібен useMemo
    const doubled = useMemo(() => count * 2, [count]);
    
    // ✅ Краще просто:
    const doubled = count * 2;
}

КОЛИ НЕ ВИКОРИСТОВУВАТИ useMemo:
❌ Прості обчислення (a + b, count * 2)
❌ Обчислення, що виконуються швидко (<1ms)
❌ Коли залежності змінюються кожен рендер
❌ "Преоптимізація" всього підряд

КОЛИ ВИКОРИСТОВУВАТИ useMemo:
✅ Дорогі обчислення (фільтрація великих масивів)
✅ Складні алгоритми (сортування, пошук)
✅ Створення об'єктів/масивів, які передаються в props
✅ Запобігання ререндерам React.memo компонентів
*/

// ═══════════════════════════════════════════════
// 4. useCallback - МЕМОЇЗАЦІЯ ФУНКЦІЙ
// ═══════════════════════════════════════════════

/*
useCallback - кешує саму функцію до зміни залежностей

СИНТАКСИС:
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);

РІЗНИЦЯ:
useMemo(() => fn, [deps])     - повертає РЕЗУЛЬТАТ виклику функції
useCallback(fn, [deps])       - повертає САМУ ФУНКЦІЮ

useCallback(fn, deps) === useMemo(() => fn, deps)
*/

/*
import { useState, useCallback, memo } from 'react';

// ПРИКЛАД 1: Запобігання ререндерам
function Parent() {
    const [count, setCount] = useState(0);
    const [items, setItems] = useState([]);
    
    // ❌ Нова функція кожен рендер
    const handleAdd = () => {
        setItems([...items, { id: Date.now() }]);
    };
    
    // ✅ Та сама функція (якщо items не змінюється)
    const handleAdd = useCallback(() => {
        setItems(prevItems => [...prevItems, { id: Date.now() }]);
    }, []); // Порожній масив - використовуємо функціональний update
    
    return (
        <div>
            <button onClick={() => setCount(count + 1)}>
                Count: {count}
            </button>
            <ItemList items={items} onAdd={handleAdd} />
        </div>
    );
}

const ItemList = memo(function ItemList({ items, onAdd }) {
    console.log('ItemList render');
    // З useCallback - НЕ ререндериться коли count змінюється
    // Без useCallback - ререндериться (нова функція onAdd)
    
    return (
        <div>
            {items.map(item => <div key={item.id}>Item {item.id}</div>)}
            <button onClick={onAdd}>Додати</button>
        </div>
    );
});

// ПРИКЛАД 2: useCallback з залежностями
function SearchComponent() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    
    const handleSearch = useCallback(async () => {
        const response = await fetch(`/api/search?q=${query}`);
        const data = await response.json();
        setResults(data);
    }, [query]); // Перестворюється коли query змінюється
    
    return (
        <div>
            <input value={query} onChange={e => setQuery(e.target.value)} />
            <button onClick={handleSearch}>Пошук</button>
            <Results results={results} />
        </div>
    );
}

// ПРИКЛАД 3: useCallback в useEffect
function Component({ userId }) {
    const [user, setUser] = useState(null);
    
    const fetchUser = useCallback(async () => {
        const response = await fetch(`/api/users/${userId}`);
        const data = await response.json();
        setUser(data);
    }, [userId]);
    
    useEffect(() => {
        fetchUser();
    }, [fetchUser]); // fetchUser в залежностях - OK з useCallback
    
    return <div>{user?.name}</div>;
}

// ПРИКЛАД 4: Event handlers
function Form() {
    const [values, setValues] = useState({});
    
    // ❌ БЕЗ useCallback - нова функція для кожного поля
    const createChangeHandler = (fieldName) => {
        return (e) => {
            setValues({
                ...values,
                [fieldName]: e.target.value
            });
        };
    };
    
    // ✅ З useCallback
    const handleChange = useCallback((fieldName) => (e) => {
        setValues(prev => ({
            ...prev,
            [fieldName]: e.target.value
        }));
    }, []); // Функціональний update - не потрібен values
    
    return (
        <form>
            <input onChange={handleChange('name')} />
            <input onChange={handleChange('email')} />
        </form>
    );
}

useMemo vs useCallback:

// Вони еквівалентні:
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
const memoizedFunction = useCallback((x) => doSomething(x, a, b), [a, b]);

// Це те саме:
useCallback(fn, deps) === useMemo(() => fn, deps)

// Використовуйте:
useMemo     - для значень (числа, об'єкти, масиви, результати обчислень)
useCallback - для функцій (event handlers, callbacks)

КОЛИ ВИКОРИСТОВУВАТИ useCallback:
✅ Передача callback в memo компонент
✅ Функція в залежностях useEffect
✅ Оптимізація event handlers для великих списків
✅ Custom hooks, що повертають функції

КОЛИ НЕ ВИКОРИСТОВУВАТИ:
❌ Функції, що не передаються як props
❌ Функції, що викликаються тільки в обробниках подій (onClick)
❌ "Преоптимізація" всього підряд
*/

// ═══════════════════════════════════════════════
// 5. React.memo - МЕМОЇЗАЦІЯ КОМПОНЕНТІВ
// ═══════════════════════════════════════════════

/*
React.memo - HOC (Higher Order Component) для мемоїзації компонентів
Компонент ререндериться тільки якщо props змінились

СИНТАКСИС:
const MemoizedComponent = React.memo(Component, arePropsEqual?);
*/

/*
import React, { memo } from 'react';

// Без memo - ререндериться кожен раз коли Parent рендериться
function ExpensiveChild({ name, onClick }) {
    console.log('ExpensiveChild render');
    
    // Уявімо, що тут дороге обчислення
    return <div onClick={onClick}>{name}</div>;
}

// З memo - ререндериться тільки коли props змінюються
const MemoizedChild = memo(function ExpensiveChild({ name, onClick }) {
    console.log('MemoizedChild render');
    return <div onClick={onClick}>{name}</div>;
});

// Використання
function Parent() {
    const [count, setCount] = useState(0);
    const [name] = useState('Олег');
    
    const handleClick = useCallback(() => {
        console.log('Clicked!');
    }, []);
    
    return (
        <div>
            <button onClick={() => setCount(count + 1)}>
                Count: {count}
            </button>
            
            {/* Ререндериться кожен раз */}
            <ExpensiveChild name={name} onClick={() => {}} />
            
            {/* НЕ ререндериться (name та onClick стабільні) */}
            <MemoizedChild name={name} onClick={handleClick} />
        </div>
    );
}

// КАСТОМНА ФУНКЦІЯ ПОРІВНЯННЯ
const MemoizedWithComparison = memo(
    function Component({ user }) {
        return <div>{user.name}</div>;
    },
    (prevProps, nextProps) => {
        // Повертає true якщо props ОДНАКОВІ (НЕ ререндерити)
        // Повертає false якщо props РІЗНІ (ререндерити)
        return prevProps.user.id === nextProps.user.id;
    }
);

// ПРИКЛАД: Список великих компонентів
const ListItem = memo(function ListItem({ item, onDelete }) {
    console.log('Render:', item.id);
    
    return (
        <div>
            {item.name}
            <button onClick={() => onDelete(item.id)}>Видалити</button>
        </div>
    );
});

function List() {
    const [items, setItems] = useState([...]);
    
    const handleDelete = useCallback((id) => {
        setItems(items => items.filter(item => item.id !== id));
    }, []);
    
    return (
        <div>
            {items.map(item => (
                <ListItem
                    key={item.id}
                    item={item}
                    onDelete={handleDelete}
                />
            ))}
        </div>
    );
}

КОЛИ ВИКОРИСТОВУВАТИ React.memo:
✅ Компонент часто рендериться з однаковими props
✅ Компонент рендериться з великою кількістю дочірніх елементів
✅ Дорогий рендер компонента
✅ Списки з багатьма елементами

КОЛИ НЕ ВИКОРИСТОВУВАТИ:
❌ Компонент завжди рендериться з різними props
❌ Компонент змінюється часто
❌ Дешевий рендер (просто текст)
❌ "Преоптимізація" всього підряд

ВАЖЛИВО:
React.memo робить ПОВЕРХНЕВЕ ПОРІВНЯННЯ (shallow comparison) props.
Об'єкти/масиви порівнюються за посиланням, не за вмістом.

// ❌ Завжди ререндериться (новий об'єкт)
<MemoChild user={{ name: 'Олег' }} />

// ✅ Не ререндериться (стабільне посилання)
const user = useMemo(() => ({ name: 'Олег' }), []);
<MemoChild user={user} />
*/

// ═══════════════════════════════════════════════
// ПІДСУМОК: ОПТИМІЗАЦІЯ В REACT
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│                    REACT OPTIMIZATION                          │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ useEffect - Побічні ефекти                                     │
├────────────────────────────────────────────────────────────────┤
│ ✅ API запити                                                  │
│ ✅ Підписки (subscriptions)                                    │
│ ✅ Таймери (setTimeout, setInterval)                           │
│ ✅ Event listeners                                             │
│ ✅ Логування, аналітика                                        │
│                                                                │
│ ⚠️ Cleanup функція для очищення                               │
│ ⚠️ Правильні залежності                                       │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ useLayoutEffect - Синхронні ефекти                             │
├────────────────────────────────────────────────────────────────┤
│ ✅ Вимірювання DOM                                             │
│ ✅ Запобігання мерехтінню                                      │
│ ✅ Синхронізація з DOM API                                     │
│                                                                │
│ ⚠️ Блокує візуальне оновлення                                 │
│ ⚠️ Використовуйте рідко                                       │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ useMemo - Мемоїзація значень                                   │
├────────────────────────────────────────────────────────────────┤
│ ✅ Дорогі обчислення                                           │
│ ✅ Фільтрація/сортування великих масивів                       │
│ ✅ Складні трансформації даних                                 │
│ ✅ Стабільні об'єкти/масиви для props                          │
│                                                                │
│ ❌ НЕ для простих обчислень                                    │
│ ❌ НЕ "для всього"                                             │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ useCallback - Мемоїзація функцій                               │
├────────────────────────────────────────────────────────────────┤
│ ✅ Callback для memo компонентів                               │
│ ✅ Функції в useEffect залежностях                             │
│ ✅ Event handlers для списків                                  │
│ ✅ Custom hooks                                                │
│                                                                │
│ ❌ НЕ для inline handlers                                      │
│ ❌ НЕ "для всього"                                             │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ React.memo - Мемоїзація компонентів                            │
├────────────────────────────────────────────────────────────────┤
│ ✅ Компоненти з дорогим рендером                               │
│ ✅ Компоненти що часто рендерять з однаковими props            │
│ ✅ Списки з багатьма елементами                                │
│                                                                │
│ ❌ НЕ для компонентів що завжди змінюються                     │
│ ❌ НЕ для простих компонентів                                  │
└────────────────────────────────────────────────────────────────┘

GOLDEN RULES (Золоті правила):

1. ВИМІРЮЙТЕ СПОЧАТКУ
   - Використовуйте React DevTools Profiler
   - Не оптимізуйте передчасно
   - Профілюйте реальні проблеми

2. ЗРОЗУМІЙТЕ КОЛИ КОМПОНЕНТ РЕНДЕРИТЬСЯ
   - Зміна state
   - Зміна props
   - Батьківський компонент ререндериться
   - Context змінюється

3. ОПТИМІЗУЙТЕ ПРАВИЛЬНО
   - useMemo для дорогих обчислень
   - useCallback для стабільних функцій
   - React.memo для дорогих компонентів
   - Правильна структура компонентів

4. УНИКАЙТЕ АНТИПАТЕРНІВ
   - Inline об'єкти/масиви в props
   - Inline функції в props (без необхідності)
   - Забуті залежності в useEffect
   - Передоптимізація

ПРИКЛАД ПОВНОЇ ОПТИМІЗАЦІЇ:

import { useState, useCallback, useMemo, memo } from 'react';

function App() {
    const [items, setItems] = useState([]);
    const [filter, setFilter] = useState('');
    const [sort, setSort] = useState('name');
    
    // useMemo для дорогих обчислень
    const processedItems = useMemo(() => {
        return items
            .filter(item => item.name.includes(filter))
            .sort((a, b) => a[sort] > b[sort] ? 1 : -1);
    }, [items, filter, sort]);
    
    // useCallback для стабільних функцій
    const handleAdd = useCallback(() => {
        setItems(prev => [...prev, { id: Date.now(), name: 'New' }]);
    }, []);
    
    const handleDelete = useCallback((id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    }, []);
    
    return (
        <div>
            <input value={filter} onChange={e => setFilter(e.target.value)} />
            <button onClick={handleAdd}>Додати</button>
            
            <ItemList
                items={processedItems}
                onDelete={handleDelete}
            />
        </div>
    );
}

// React.memo для списку
const ItemList = memo(function ItemList({ items, onDelete }) {
    return items.map(item => (
        <Item key={item.id} item={item} onDelete={onDelete} />
    ));
});

// React.memo для окремого елемента
const Item = memo(function Item({ item, onDelete }) {
    return (
        <div>
            {item.name}
            <button onClick={() => onDelete(item.id)}>×</button>
        </div>
    );
});

ЗАПАМ'ЯТАЙТЕ:
- Спочатку напишіть робочий код
- Потім вимірюйте продуктивність
- Оптимізуйте тільки якщо є проблема
- Використовуйте правильний інструмент для задачі
*/

console.log('--- КІНЕЦЬ ---');
