// ============================================
// API ТА PROMISE (ПРОМІСИ) В JAVASCRIPT
// ============================================

/*
PROMISE (Проміс) - це об'єкт, який представляє результат асинхронної операції,
яка може завершитися в майбутньому.

АСИНХРОННІСТЬ - можливість виконувати операції, не блокуючи основний потік виконання.

НАВІЩО ПОТРІБНІ ПРОМІСИ:
- Уникнення callback hell (пірамідки викликів)
- Зручна обробка помилок
- Комбінування асинхронних операцій
- Читабельніший код
*/

// ═══════════════════════════════════════════════
// 1. CALLBACK HELL (ПРОБЛЕМА БЕЗ ПРОМІСІВ)
// ═══════════════════════════════════════════════

console.log('--- CALLBACK HELL ---');

// ❌ Callback Hell - важко читати і підтримувати
function callbackHellExample() {
    setTimeout(() => {
        console.log('Крок 1');
        setTimeout(() => {
            console.log('Крок 2');
            setTimeout(() => {
                console.log('Крок 3');
                setTimeout(() => {
                    console.log('Крок 4');
                    // А якщо потрібно ще більше кроків? 😱
                }, 1000);
            }, 1000);
        }, 1000);
    }, 1000);
}

// callbackHellExample();

/*
ПРОБЛЕМИ CALLBACK HELL:
❌ Важко читати (пірамідка коду)
❌ Складно обробляти помилки
❌ Важко підтримувати
❌ Дублювання коду обробки помилок
*/

// ═══════════════════════════════════════════════
// 2. СТВОРЕННЯ ТА СТАНИ PROMISE
// ═══════════════════════════════════════════════

console.log('--- PROMISE СТАНИ ---');

/*
PROMISE МАЄ 3 СТАНИ:

1. PENDING (Очікування) - початковий стан, операція виконується
2. FULFILLED (Виконано) - операція успішно завершена
3. REJECTED (Відхилено) - операція провалилась

┌──────────┐
│ PENDING  │
└────┬─────┘
     │
     ├─────────────┬─────────────┐
     │             │             │
┌────▼─────┐  ┌───▼──────┐     │
│FULFILLED │  │ REJECTED │     │
│(resolve) │  │(reject)  │     │
└──────────┘  └──────────┘     │
                                │
                         (не можна змінити стан)
*/

// СТВОРЕННЯ ПРОСТОГО ПРОМІСУ
const simplePromise = new Promise((resolve, reject) => {
    // Executor function - виконується відразу
    
    const success = true;
    
    if (success) {
        resolve('Операція успішна!'); // → FULFILLED
    } else {
        reject('Операція провалилась!'); // → REJECTED
    }
});

console.log(simplePromise); // Promise { 'Операція успішна!' }

// ВИКОРИСТАННЯ ПРОМІСУ
simplePromise
    .then(result => {
        console.log('Успіх:', result); // "Успіх: Операція успішна!"
    })
    .catch(error => {
        console.log('Помилка:', error);
    });

// ПРИКЛАД З ТАЙМЕРОМ
function delay(ms) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(`Пройшло ${ms}мс`);
        }, ms);
    });
}

delay(1000)
    .then(message => {
        console.log(message); // Через 1 секунду: "Пройшло 1000мс"
    });

// ═══════════════════════════════════════════════
// 3. МЕТОДИ ПРОМІСІВ: THEN, CATCH, FINALLY
// ═══════════════════════════════════════════════

console.log('--- THEN, CATCH, FINALLY ---');

/*
МЕТОДИ ПРОМІСІВ:

.then(onFulfilled, onRejected) - обробка результату
.catch(onRejected) - обробка помилки (скорочення для .then(null, onRejected))
.finally(onFinally) - виконується завжди (успіх або помилка)
*/

// ПРИКЛАД З УСІМА МЕТОДАМИ
function fetchUserData(userId) {
    return new Promise((resolve, reject) => {
        console.log('Запит даних користувача...');
        
        setTimeout(() => {
            if (userId > 0) {
                resolve({ id: userId, name: 'Олег', age: 25 });
            } else {
                reject(new Error('Невірний ID користувача'));
            }
        }, 1000);
    });
}

// Успішний випадок
fetchUserData(1)
    .then(user => {
        console.log('Користувач:', user);
        return user.name; // Повертаємо значення для наступного .then
    })
    .then(name => {
        console.log('Ім\'я:', name);
    })
    .catch(error => {
        console.error('Помилка:', error.message);
    })
    .finally(() => {
        console.log('Запит завершено (finally)');
    });

// Помилковий випадок
fetchUserData(-1)
    .then(user => {
        console.log('Це не виконається');
    })
    .catch(error => {
        console.error('Помилка:', error.message); // Спрацює catch
    })
    .finally(() => {
        console.log('Запит завершено навіть при помилці');
    });

// ЛАНЦЮЖОК ПРОМІСІВ (Promise Chaining)
function step1() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log('Крок 1 виконано');
            resolve(1);
        }, 1000);
    });
}

function step2(value) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log('Крок 2 виконано');
            resolve(value + 1);
        }, 1000);
    });
}

function step3(value) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log('Крок 3 виконано');
            resolve(value + 1);
        }, 1000);
    });
}

// ✅ З промісами - читабельно
step1()
    .then(result => step2(result))
    .then(result => step3(result))
    .then(finalResult => {
        console.log('Фінальний результат:', finalResult); // 3
    })
    .catch(error => {
        console.error('Помилка в ланцюжку:', error);
    });

// ═══════════════════════════════════════════════
// 4. PROMISE СТАТИЧНІ МЕТОДИ
// ═══════════════════════════════════════════════

console.log('--- PROMISE СТАТИЧНІ МЕТОДИ ---');

/*
СТАТИЧНІ МЕТОДИ Promise:

Promise.all([...])         - всі проміси мають виконатись
Promise.race([...])        - перший виконаний проміс
Promise.allSettled([...])  - чекає всіх (успіх або помилка)
Promise.any([...])         - перший успішний проміс
Promise.resolve(value)     - створює виконаний проміс
Promise.reject(error)      - створює відхилений проміс
*/

// 1. PROMISE.ALL - всі проміси мають виконатись
console.log('--- Promise.all ---');

const promise1 = Promise.resolve(3);
const promise2 = new Promise(resolve => setTimeout(() => resolve(42), 1000));
const promise3 = Promise.resolve('foo');

Promise.all([promise1, promise2, promise3])
    .then(values => {
        console.log('Promise.all результат:', values); // [3, 42, 'foo']
    });

// ❌ Якщо хоча б один проміс відхилено - весь Promise.all відхилено
Promise.all([
    Promise.resolve(1),
    Promise.reject(new Error('Помилка!')),
    Promise.resolve(3)
])
    .then(values => {
        console.log('Не виконається');
    })
    .catch(error => {
        console.error('Promise.all помилка:', error.message); // "Помилка!"
    });

// ПРАКТИЧНИЙ ПРИКЛАД: Завантаження даних з кількох джерел
function fetchUsers() {
    return new Promise(resolve => {
        setTimeout(() => resolve(['Олег', 'Марія']), 1000);
    });
}

function fetchPosts() {
    return new Promise(resolve => {
        setTimeout(() => resolve(['Пост 1', 'Пост 2']), 800);
    });
}

function fetchComments() {
    return new Promise(resolve => {
        setTimeout(() => resolve(['Коментар 1', 'Коментар 2']), 1200);
    });
}

Promise.all([fetchUsers(), fetchPosts(), fetchComments()])
    .then(([users, posts, comments]) => {
        console.log('Користувачі:', users);
        console.log('Пости:', posts);
        console.log('Коментарі:', comments);
    });

// 2. PROMISE.RACE - перший виконаний проміс
console.log('--- Promise.race ---');

const slow = new Promise(resolve => setTimeout(() => resolve('Повільний'), 2000));
const fast = new Promise(resolve => setTimeout(() => resolve('Швидкий'), 500));

Promise.race([slow, fast])
    .then(result => {
        console.log('Promise.race результат:', result); // "Швидкий"
    });

// ПРАКТИЧНИЙ ПРИКЛАД: Timeout для запиту
function fetchWithTimeout(url, timeout = 5000) {
    const fetchPromise = fetch(url);
    const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Request timeout')), timeout);
    });
    
    return Promise.race([fetchPromise, timeoutPromise]);
}

// 3. PROMISE.ALLSETTLED - чекає всіх (ES2020)
console.log('--- Promise.allSettled ---');

Promise.allSettled([
    Promise.resolve(1),
    Promise.reject(new Error('Помилка')),
    Promise.resolve(3)
])
    .then(results => {
        console.log('Promise.allSettled результати:', results);
        /*
        [
            { status: 'fulfilled', value: 1 },
            { status: 'rejected', reason: Error: Помилка },
            { status: 'fulfilled', value: 3 }
        ]
        */
        
        results.forEach((result, index) => {
            if (result.status === 'fulfilled') {
                console.log(`Проміс ${index}: успіх, значення ${result.value}`);
            } else {
                console.log(`Проміс ${index}: помилка, ${result.reason.message}`);
            }
        });
    });

// ПРАКТИЧНИЙ ПРИКЛАД: Завантаження зображень (деякі можуть провалитись)
function loadImage(url) {
    return new Promise((resolve, reject) => {
        // Симуляція завантаження
        const success = Math.random() > 0.3;
        setTimeout(() => {
            if (success) {
                resolve({ url, loaded: true });
            } else {
                reject(new Error(`Failed to load ${url}`));
            }
        }, 1000);
    });
}

const imageUrls = ['img1.jpg', 'img2.jpg', 'img3.jpg'];

Promise.allSettled(imageUrls.map(url => loadImage(url)))
    .then(results => {
        const loaded = results.filter(r => r.status === 'fulfilled').length;
        const failed = results.filter(r => r.status === 'rejected').length;
        console.log(`Завантажено: ${loaded}, Провалено: ${failed}`);
    });

// 4. PROMISE.ANY - перший успішний проміс (ES2021)
console.log('--- Promise.any ---');

Promise.any([
    Promise.reject(new Error('Помилка 1')),
    Promise.resolve('Успіх!'),
    Promise.reject(new Error('Помилка 2'))
])
    .then(result => {
        console.log('Promise.any результат:', result); // "Успіх!"
    });

// ❌ Якщо всі проміси відхилені
Promise.any([
    Promise.reject(new Error('Помилка 1')),
    Promise.reject(new Error('Помилка 2'))
])
    .catch(error => {
        console.log('Всі проміси відхилені:', error); // AggregateError
    });

// ═══════════════════════════════════════════════
// 5. ASYNC/AWAIT - СИНТАКСИЧНИЙ ЦУКОР
// ═══════════════════════════════════════════════

console.log('--- ASYNC/AWAIT ---');

/*
ASYNC/AWAIT - синтаксис для роботи з промісами, який виглядає як синхронний код

async function - завжди повертає проміс
await - чекає виконання промісу (можна використовувати тільки в async функціях)
*/

// БЕЗ async/await
function fetchDataOldWay() {
    return fetchUsers()
        .then(users => {
            console.log(users);
            return fetchPosts();
        })
        .then(posts => {
            console.log(posts);
            return fetchComments();
        })
        .then(comments => {
            console.log(comments);
        })
        .catch(error => {
            console.error(error);
        });
}

// ✅ З async/await - читабельніше
async function fetchDataNewWay() {
    try {
        const users = await fetchUsers();
        console.log(users);
        
        const posts = await fetchPosts();
        console.log(posts);
        
        const comments = await fetchComments();
        console.log(comments);
    } catch (error) {
        console.error('Помилка:', error);
    }
}

// fetchDataNewWay();

// ASYNC функція завжди повертає проміс
async function getName() {
    return 'Олег'; // Автоматично загортається в Promise.resolve('Олег')
}

getName().then(name => console.log('Ім\'я:', name)); // "Ім'я: Олег"

// Помилки в async функціях перетворюються на rejected проміси
async function throwError() {
    throw new Error('Щось пішло не так!');
}

throwError().catch(error => console.error('Спіймана помилка:', error.message));

// ПАРАЛЕЛЬНЕ ВИКОНАННЯ з async/await
async function parallelExecution() {
    // ❌ ПОСЛІДОВНО (повільно)
    const users1 = await fetchUsers();   // чекає 1 секунду
    const posts1 = await fetchPosts();   // чекає ще 0.8 секунди
    // Загалом: 1.8 секунди
    
    // ✅ ПАРАЛЕЛЬНО (швидко)
    const [users2, posts2] = await Promise.all([
        fetchUsers(),
        fetchPosts()
    ]);
    // Загалом: 1 секунда (максимум з двох)
    
    console.log('Паралельне виконання завершено');
}

// AWAIT можна використовувати в циклах
async function processUsers() {
    const userIds = [1, 2, 3, 4, 5];
    
    // ❌ ПОСЛІДОВНО (повільно)
    for (const id of userIds) {
        const user = await fetchUserData(id);
        console.log(user);
        // Кожен запит чекає попереднього
    }
    
    // ✅ ПАРАЛЕЛЬНО (швидко)
    const users = await Promise.all(
        userIds.map(id => fetchUserData(id))
    );
    console.log('Всі користувачі:', users);
}

// TOP-LEVEL AWAIT (ES2022) - можна в модулях
// const data = await fetchData(); // В модулях (type="module")

// ═══════════════════════════════════════════════
// 6. FETCH API - РОБОТА З HTTP ЗАПИТАМИ
// ═══════════════════════════════════════════════

console.log('--- FETCH API ---');

/*
FETCH API - сучасний спосіб робити HTTP запити

fetch(url, options) - повертає проміс з Response об'єктом

МЕТОДИ Response:
- response.json()     - парсить JSON
- response.text()     - отримує текст
- response.blob()     - отримує blob (файл)
- response.formData() - отримує FormData
- response.ok         - чи успішний запит (status 200-299)
- response.status     - HTTP статус код
*/

// ПРИКЛАД: GET запит
async function getUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        // Перевірка успішності
        if (!response.ok) {
            throw new Error(`HTTP помилка! Статус: ${response.status}`);
        }
        
        const users = await response.json();
        console.log('Користувачі з API:', users);
        return users;
    } catch (error) {
        console.error('Помилка запиту:', error);
    }
}

// getUsers();

// ПРИКЛАД: POST запит
async function createUser(userData) {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer token123'
            },
            body: JSON.stringify(userData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP помилка! Статус: ${response.status}`);
        }
        
        const newUser = await response.json();
        console.log('Створено користувача:', newUser);
        return newUser;
    } catch (error) {
        console.error('Помилка створення:', error);
    }
}

// createUser({ name: 'Олег', email: 'oleg@example.com' });

// ПРИКЛАД: PUT запит (оновлення)
async function updateUser(userId, updates) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updates)
        });
        
        const updatedUser = await response.json();
        console.log('Оновлено користувача:', updatedUser);
        return updatedUser;
    } catch (error) {
        console.error('Помилка оновлення:', error);
    }
}

// ПРИКЛАД: DELETE запит
async function deleteUser(userId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            console.log('Користувача видалено');
        }
    } catch (error) {
        console.error('Помилка видалення:', error);
    }
}

// ОБРОБКА ПОМИЛОК FETCH
async function fetchWithErrorHandling(url) {
    try {
        const response = await fetch(url);
        
        // fetch НЕ кидає помилку при 404, 500 і т.д.
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Ресурс не знайдено');
            } else if (response.status === 500) {
                throw new Error('Помилка сервера');
            } else {
                throw new Error(`HTTP помилка: ${response.status}`);
            }
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        if (error.name === 'TypeError') {
            console.error('Помилка мережі (немає інтернету?)');
        } else {
            console.error('Помилка:', error.message);
        }
        throw error;
    }
}

// ═══════════════════════════════════════════════
// 7. ПРАКТИЧНІ ПАТЕРНИ
// ═══════════════════════════════════════════════

console.log('--- ПРАКТИЧНІ ПАТЕРНИ ---');

// 1. RETRY PATTERN (Повторні спроби)
async function fetchWithRetry(url, retries = 3, delay = 1000) {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.log(`Спроба ${i + 1} провалилась: ${error.message}`);
            
            if (i === retries - 1) {
                throw error; // Остання спроба
            }
            
            // Очікування перед наступною спробою
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}

// 2. TIMEOUT PATTERN (Обмеження часу)
async function fetchWithTimeout(url, timeout = 5000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
        const response = await fetch(url, {
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        return await response.json();
    } catch (error) {
        clearTimeout(timeoutId);
        
        if (error.name === 'AbortError') {
            throw new Error('Запит перевищив час очікування');
        }
        
        throw error;
    }
}

// 3. CACHE PATTERN (Кешування)
class APICache {
    constructor(ttl = 60000) { // Time to live
        this.cache = new Map();
        this.ttl = ttl;
    }
    
    async fetch(url) {
        // Перевірка кешу
        if (this.cache.has(url)) {
            const cached = this.cache.get(url);
            
            if (Date.now() - cached.timestamp < this.ttl) {
                console.log('✅ Взято з кешу:', url);
                return cached.data;
            }
        }
        
        // Запит до API
        console.log('📡 Запит до API:', url);
        const response = await fetch(url);
        const data = await response.json();
        
        // Зберігаємо в кеш
        this.cache.set(url, {
            data,
            timestamp: Date.now()
        });
        
        return data;
    }
    
    clear() {
        this.cache.clear();
    }
}

const cache = new APICache(5000); // 5 секунд TTL

// Використання
async function getCachedUsers() {
    const users1 = await cache.fetch('https://jsonplaceholder.typicode.com/users');
    const users2 = await cache.fetch('https://jsonplaceholder.typicode.com/users'); // З кешу
    return users2;
}

// 4. DEBOUNCE для API запитів (пошук)
function debounce(func, delay) {
    let timeoutId;
    
    return function(...args) {
        clearTimeout(timeoutId);
        
        return new Promise((resolve) => {
            timeoutId = setTimeout(async () => {
                const result = await func(...args);
                resolve(result);
            }, delay);
        });
    };
}

async function searchUsers(query) {
    const response = await fetch(`https://api.example.com/search?q=${query}`);
    return await response.json();
}

const debouncedSearch = debounce(searchUsers, 500);

// При наборі тексту буде викликатись тільки після 500мс паузи
// debouncedSearch('олег').then(results => console.log(results));

// 5. PARALLEL LIMIT (Обмеження паралельних запитів)
async function fetchWithLimit(urls, limit = 3) {
    const results = [];
    const executing = [];
    
    for (const url of urls) {
        const promise = fetch(url).then(r => r.json());
        results.push(promise);
        
        if (limit <= urls.length) {
            const e = promise.then(() => {
                executing.splice(executing.indexOf(e), 1);
            });
            executing.push(e);
            
            if (executing.length >= limit) {
                await Promise.race(executing);
            }
        }
    }
    
    return await Promise.all(results);
}

// ═══════════════════════════════════════════════
// 8. ОБРОБКА ПОМИЛОК - BEST PRACTICES
// ═══════════════════════════════════════════════

console.log('--- ОБРОБКА ПОМИЛОК ---');

// 1. ЗАВЖДИ використовуйте try-catch з async/await
async function goodErrorHandling() {
    try {
        const response = await fetch('https://api.example.com/data');
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        // Логування помилки
        console.error('Помилка при отриманні даних:', error);
        
        // Можна кинути error далі або повернути default значення
        return null;
        // або throw error;
    }
}

// 2. Створюйте власні класи помилок
class APIError extends Error {
    constructor(message, statusCode, response) {
        super(message);
        this.name = 'APIError';
        this.statusCode = statusCode;
        this.response = response;
    }
}

class NetworkError extends Error {
    constructor(message) {
        super(message);
        this.name = 'NetworkError';
    }
}

async function fetchWithCustomErrors(url) {
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new APIError(
                errorData.message || 'API помилка',
                response.status,
                errorData
            );
        }
        
        return await response.json();
    } catch (error) {
        if (error.name === 'TypeError') {
            throw new NetworkError('Немає з\'єднання з інтернетом');
        }
        throw error;
    }
}

// Використання
async function handleCustomErrors() {
    try {
        const data = await fetchWithCustomErrors('https://api.example.com/data');
        console.log(data);
    } catch (error) {
        if (error instanceof APIError) {
            console.error(`API помилка ${error.statusCode}: ${error.message}`);
        } else if (error instanceof NetworkError) {
            console.error('Помилка мережі:', error.message);
        } else {
            console.error('Невідома помилка:', error);
        }
    }
}

// 3. Централізована обробка помилок
class APIClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }
    
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        
        try {
            const response = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });
            
            if (!response.ok) {
                await this.handleError(response);
            }
            
            return await response.json();
        } catch (error) {
            this.logError(error);
            throw error;
        }
    }
    
    async handleError(response) {
        const error = await response.json().catch(() => ({}));
        
        switch (response.status) {
            case 400:
                throw new Error('Невірний запит: ' + (error.message || ''));
            case 401:
                throw new Error('Не авторизовано');
            case 403:
                throw new Error('Доступ заборонено');
            case 404:
                throw new Error('Не знайдено');
            case 500:
                throw new Error('Помилка сервера');
            default:
                throw new Error(`HTTP ${response.status}: ${error.message || ''}`);
        }
    }
    
    logError(error) {
        console.error('[API Error]', {
            message: error.message,
            timestamp: new Date().toISOString()
        });
        
        // Можна відправити на сервер логування
        // this.sendToLogger(error);
    }
    
    // Методи для різних HTTP методів
    get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }
    
    post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
    
    put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }
    
    delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
}

// Використання APIClient
const api = new APIClient('https://jsonplaceholder.typicode.com');

async function useAPIClient() {
    try {
        const users = await api.get('/users');
        console.log('Користувачі:', users);
        
        const newUser = await api.post('/users', {
            name: 'Олег',
            email: 'oleg@example.com'
        });
        console.log('Створено:', newUser);
    } catch (error) {
        console.error('Помилка:', error.message);
    }
}

// useAPIClient();

// ═══════════════════════════════════════════════
// 9. РЕАЛЬНИЙ ПРИКЛАД: TODO APP
// ═══════════════════════════════════════════════

console.log('--- TODO APP ПРИКЛАД ---');

class TodoAPI {
    constructor() {
        this.baseURL = 'https://jsonplaceholder.typicode.com';
    }
    
    async getTodos(limit = 10) {
        try {
            const response = await fetch(`${this.baseURL}/todos?_limit=${limit}`);
            
            if (!response.ok) {
                throw new Error('Не вдалось отримати todos');
            }
            
            return await response.json();
        } catch (error) {
            console.error('Помилка getTodos:', error);
            return [];
        }
    }
    
    async getTodoById(id) {
        try {
            const response = await fetch(`${this.baseURL}/todos/${id}`);
            
            if (!response.ok) {
                throw new Error(`Todo ${id} не знайдено`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('Помилка getTodoById:', error);
            return null;
        }
    }
    
    async createTodo(todoData) {
        try {
            const response = await fetch(`${this.baseURL}/todos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(todoData)
            });
            
            if (!response.ok) {
                throw new Error('Не вдалось створити todo');
            }
            
            return await response.json();
        } catch (error) {
            console.error('Помилка createTodo:', error);
            return null;
        }
    }
    
    async updateTodo(id, updates) {
        try {
            const response = await fetch(`${this.baseURL}/todos/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updates)
            });
            
            if (!response.ok) {
                throw new Error('Не вдалось оновити todo');
            }
            
            return await response.json();
        } catch (error) {
            console.error('Помилка updateTodo:', error);
            return null;
        }
    }
    
    async deleteTodo(id) {
        try {
            const response = await fetch(`${this.baseURL}/todos/${id}`, {
                method: 'DELETE'
            });
            
            return response.ok;
        } catch (error) {
            console.error('Помилка deleteTodo:', error);
            return false;
        }
    }
}

// Використання TodoAPI
async function todoExample() {
    const todoAPI = new TodoAPI();
    
    // Отримати список todos
    console.log('Отримання todos...');
    const todos = await todoAPI.getTodos(5);
    console.log('Todos:', todos);
    
    // Отримати конкретний todo
    console.log('\nОтримання todo #1...');
    const todo = await todoAPI.getTodoById(1);
    console.log('Todo #1:', todo);
    
    // Створити новий todo
    console.log('\nСтворення нового todo...');
    const newTodo = await todoAPI.createTodo({
        userId: 1,
        title: 'Вивчити Promise API',
        completed: false
    });
    console.log('Новий todo:', newTodo);
    
    // Оновити todo
    console.log('\nОновлення todo...');
    const updatedTodo = await todoAPI.updateTodo(1, {
        completed: true
    });
    console.log('Оновлений todo:', updatedTodo);
    
    // Видалити todo
    console.log('\nВидалення todo...');
    const deleted = await todoAPI.deleteTodo(1);
    console.log('Todo видалено:', deleted);
}

// todoExample();

// ═══════════════════════════════════════════════
// 10. НАЙКРАЩІ ПРАКТИКИ
// ═══════════════════════════════════════════════

/*
✅ РЕКОМЕНДАЦІЇ:

1. ВИКОРИСТОВУЙТЕ async/await замість .then()
   - Читабельніше
   - Легше обробляти помилки
   - Виглядає як синхронний код

2. ЗАВЖДИ обробляйте помилки
   - try-catch для async/await
   - .catch() для промісів
   - Логуйте помилки

3. Перевіряйте response.ok у fetch
   - fetch НЕ кидає помилку при 404, 500
   - Перевіряйте статус коди

4. Використовуйте Promise.all для паралельності
   - Економить час
   - Не блокує виконання

5. Уникайте callback hell
   - Використовуйте проміси або async/await
   - Розбивайте на функції

6. Додавайте timeout для запитів
   - AbortController
   - Promise.race з timeout промісом

7. Кешуйте результати, де можливо
   - Економить запити
   - Покращує UX

8. Retry для нестабільних запитів
   - Автоматичні повторні спроби
   - З exponential backoff

9. Створюйте API клієнт класи
   - Централізована обробка помилок
   - Переповторювані методи
   - Легше тестувати

10. Типізація (TypeScript)
    - Безпека типів
    - Автодоповнення
    - Менше помилок

❌ АНТИПАТЕРНИ:

1. Ігнорування помилок
2. Callback hell
3. Не перевіряти response.ok
4. Забувати await
5. Послідовне виконання замість паралельного
6. Не використовувати try-catch
7. Забувати про таймаути
8. Дублювання коду запитів

⚡ ОПТИМІЗАЦІЯ:

1. Request batching - об'єднання запитів
2. Prefetching - завантаження наперед
3. Optimistic updates - оновлення UI до відповіді
4. Pagination - сторінкова навігація
5. Infinite scroll - безкінечна прокрутка
6. Compression - стиснення даних
7. HTTP/2 - multiplexing
*/

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
PROMISE ТА API - КЛЮЧОВІ КОНЦЕПЦІЇ:

┌────────────────────────────────────────────────┐
│               PROMISE                          │
├────────────────────────────────────────────────┤
│ Стани:                                         │
│  • PENDING   - очікування                      │
│  • FULFILLED - виконано (resolve)              │
│  • REJECTED  - відхилено (reject)              │
├────────────────────────────────────────────────┤
│ Методи:                                        │
│  • .then()   - обробка результату              │
│  • .catch()  - обробка помилки                 │
│  • .finally()- виконується завжди              │
├────────────────────────────────────────────────┤
│ Статичні методи:                               │
│  • Promise.all()        - всі проміси          │
│  • Promise.race()       - перший проміс        │
│  • Promise.allSettled() - всі (успіх+помилка)  │
│  • Promise.any()        - перший успішний      │
└────────────────────────────────────────────────┘

ASYNC/AWAIT:

async function name() {
    try {
        const result = await promise;
        return result;
    } catch (error) {
        console.error(error);
    }
}

FETCH API:

const response = await fetch(url, {
    method: 'GET|POST|PUT|DELETE',
    headers: { ... },
    body: JSON.stringify(data)
});

const data = await response.json();

ПЕРЕВАГИ ПРОМІСІВ:

✅ Уникнення callback hell
✅ Зручна обробка помилок
✅ Композиція асинхронних операцій
✅ Читабельність коду
✅ async/await синтаксис

ВИКОРИСТОВУЙТЕ:

✅ async/await для читабельності
✅ try-catch для обробки помилок
✅ Promise.all для паралельності
✅ fetch для HTTP запитів
✅ Кешування для оптимізації
✅ Retry для надійності
✅ Timeout для безпеки

УНИКАЙТЕ:

❌ Callback hell
❌ Ігнорування помилок
❌ Послідовного виконання (де можна паралельно)
❌ Забувати про response.ok
❌ Забувати await
*/

console.log('--- КІНЕЦЬ ---');
