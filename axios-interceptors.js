// ============================================
// AXIOS INTERCEPTORS ТА JWT ТОКЕНИ
// ============================================

/*
INTERCEPTORS - механізм перехоплення HTTP запитів/відповідей
перед їх обробкою.

ОСНОВНІ ВИПАДКИ ВИКОРИСТАННЯ:
✅ Додавання JWT токенів до запитів
✅ Оновлення токенів (refresh token)
✅ Обробка помилок авторизації
✅ Логування запитів/відповідей
✅ Модифікація даних
✅ Показ/приховування loader
*/

// ═══════════════════════════════════════════════
// 1. ОСНОВИ AXIOS INTERCEPTORS
// ═══════════════════════════════════════════════

import axios from 'axios';

// REQUEST INTERCEPTOR - перехоплює запити ПЕРЕД відправкою
axios.interceptors.request.use(
    (config) => {
        // Модифікація config перед відправкою
        console.log('Відправляю запит:', config.url);
        return config;
    },
    (error) => {
        // Обробка помилки запиту
        console.error('Помилка запиту:', error);
        return Promise.reject(error);
    }
);

// RESPONSE INTERCEPTOR - перехоплює відповіді ПЕРЕД обробкою
axios.interceptors.response.use(
    (response) => {
        // Обробка успішної відповіді
        console.log('Отримав відповідь:', response.status);
        return response;
    },
    (error) => {
        // Обробка помилки відповіді
        console.error('Помилка відповіді:', error.response?.status);
        return Promise.reject(error);
    }
);

/*
ПОТІК ЗАПИТУ:

1. axios.get('/api/users')
2. → Request Interceptor (додаємо токен, логуємо)
3. → Відправка на сервер
4. ← Отримання відповіді
5. ← Response Interceptor (обробка помилок, парсинг)
6. ← .then() або .catch()
*/

// ═══════════════════════════════════════════════
// 2. ДОДАВАННЯ JWT ТОКЕНА ДО ЗАПИТІВ
// ═══════════════════════════════════════════════

// Базова конфігурація
const api = axios.create({
    baseURL: 'https://api.example.com',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor для додавання токена
api.interceptors.request.use(
    (config) => {
        // Отримати токен зі storage
        const token = localStorage.getItem('accessToken');
        
        if (token) {
            // Додати токен в заголовок Authorization
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Тепер всі запити автоматично мають токен
api.get('/api/user/profile')
    .then(response => console.log(response.data))
    .catch(error => console.error(error));

// Запит автоматично включає:
// Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

// ═══════════════════════════════════════════════
// 3. ПОВНА СИСТЕМА АУТЕНТИФІКАЦІЇ
// ═══════════════════════════════════════════════

class AuthService {
    constructor() {
        this.api = axios.create({
            baseURL: 'https://api.example.com',
            timeout: 10000
        });
        
        this.setupInterceptors();
    }
    
    setupInterceptors() {
        // REQUEST: Додаємо токен
        this.api.interceptors.request.use(
            (config) => {
                const token = this.getAccessToken();
                
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );
        
        // RESPONSE: Обробляємо помилки
        this.api.interceptors.response.use(
            (response) => response,
            async (error) => {
                const originalRequest = error.config;
                
                // Якщо 401 (unauthorized) і це не повторний запит
                if (error.response?.status === 401 && !originalRequest._retry) {
                    originalRequest._retry = true;
                    
                    try {
                        // Спроба оновити токен
                        const newToken = await this.refreshToken();
                        
                        // Оновити токен в запиті
                        originalRequest.headers.Authorization = `Bearer ${newToken}`;
                        
                        // Повторити оригінальний запит
                        return this.api(originalRequest);
                    } catch (refreshError) {
                        // Якщо оновлення не вдалось - logout
                        this.logout();
                        return Promise.reject(refreshError);
                    }
                }
                
                return Promise.reject(error);
            }
        );
    }
    
    // Логін
    async login(email, password) {
        const response = await this.api.post('/auth/login', {
            email,
            password
        });
        
        const { accessToken, refreshToken } = response.data;
        
        // Зберегти токени
        this.setAccessToken(accessToken);
        this.setRefreshToken(refreshToken);
        
        return response.data;
    }
    
    // Оновлення токена
    async refreshToken() {
        const refreshToken = this.getRefreshToken();
        
        if (!refreshToken) {
            throw new Error('Немає refresh токена');
        }
        
        const response = await axios.post(
            'https://api.example.com/auth/refresh',
            { refreshToken }
        );
        
        const { accessToken } = response.data;
        this.setAccessToken(accessToken);
        
        return accessToken;
    }
    
    // Вихід
    logout() {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
    }
    
    // Геттери/Сеттери
    getAccessToken() {
        return localStorage.getItem('accessToken');
    }
    
    setAccessToken(token) {
        localStorage.setItem('accessToken', token);
    }
    
    getRefreshToken() {
        return localStorage.getItem('refreshToken');
    }
    
    setRefreshToken(token) {
        localStorage.setItem('refreshToken', token);
    }
}

// Використання
const authService = new AuthService();

// Логін
await authService.login('user@example.com', 'password123');

// Тепер всі запити автоматично включають токен
const profile = await authService.api.get('/user/profile');
console.log(profile.data);

// ═══════════════════════════════════════════════
// 4. ОНОВЛЕННЯ ТОКЕНА (REFRESH TOKEN)
// ═══════════════════════════════════════════════

/*
СТРАТЕГІЯ:
1. Access Token - короткий термін дії (15 хв)
2. Refresh Token - довгий термін дії (7 днів)
3. При 401 помилці → Спроба оновити Access Token
4. Якщо Refresh Token невалідний → Logout
*/

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    
    failedQueue = [];
};

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        
        if (error.response?.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                // Якщо вже оновлюємо - чекаємо
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then(token => {
                        originalRequest.headers.Authorization = `Bearer ${token}`;
                        return api(originalRequest);
                    })
                    .catch(err => Promise.reject(err));
            }
            
            originalRequest._retry = true;
            isRefreshing = true;
            
            const refreshToken = localStorage.getItem('refreshToken');
            
            return new Promise((resolve, reject) => {
                axios.post('/auth/refresh', { refreshToken })
                    .then(({ data }) => {
                        const { accessToken } = data;
                        localStorage.setItem('accessToken', accessToken);
                        
                        api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
                        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                        
                        processQueue(null, accessToken);
                        resolve(api(originalRequest));
                    })
                    .catch(err => {
                        processQueue(err, null);
                        // Logout користувача
                        localStorage.clear();
                        window.location.href = '/login';
                        reject(err);
                    })
                    .finally(() => {
                        isRefreshing = false;
                    });
            });
        }
        
        return Promise.reject(error);
    }
);

// ═══════════════════════════════════════════════
// 5. ДЕКІЛЬКА ТИПІВ ТОКЕНІВ
// ═══════════════════════════════════════════════

// Різні API можуть потребувати різних токенів
const mainApi = axios.create({
    baseURL: 'https://api.main.com'
});

const externalApi = axios.create({
    baseURL: 'https://api.external.com'
});

// Main API - JWT токен
mainApi.interceptors.request.use(config => {
    const token = localStorage.getItem('mainToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// External API - API ключ
externalApi.interceptors.request.use(config => {
    const apiKey = process.env.REACT_APP_EXTERNAL_API_KEY;
    config.headers['X-API-Key'] = apiKey;
    return config;
});

// ═══════════════════════════════════════════════
// 6. ЛОГУВАННЯ ЗАПИТІВ/ВІДПОВІДЕЙ
// ═══════════════════════════════════════════════

// Development logging
if (process.env.NODE_ENV === 'development') {
    api.interceptors.request.use(
        (config) => {
            console.group(`📤 REQUEST: ${config.method?.toUpperCase()} ${config.url}`);
            console.log('Headers:', config.headers);
            console.log('Data:', config.data);
            console.log('Params:', config.params);
            console.groupEnd();
            return config;
        }
    );
    
    api.interceptors.response.use(
        (response) => {
            console.group(`📥 RESPONSE: ${response.status} ${response.config.url}`);
            console.log('Data:', response.data);
            console.log('Headers:', response.headers);
            console.groupEnd();
            return response;
        },
        (error) => {
            console.group(`❌ ERROR: ${error.config.url}`);
            console.error('Status:', error.response?.status);
            console.error('Data:', error.response?.data);
            console.groupEnd();
            return Promise.reject(error);
        }
    );
}

// ═══════════════════════════════════════════════
// 7. ПОКАЗ LOADER ПІД ЧАС ЗАПИТІВ
// ═══════════════════════════════════════════════

let activeRequests = 0;

const showLoader = () => {
    activeRequests++;
    if (activeRequests === 1) {
        // Показати loader
        document.getElementById('loader')?.classList.add('active');
    }
};

const hideLoader = () => {
    activeRequests--;
    if (activeRequests === 0) {
        // Сховати loader
        document.getElementById('loader')?.classList.remove('active');
    }
};

api.interceptors.request.use(
    (config) => {
        showLoader();
        return config;
    },
    (error) => {
        hideLoader();
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => {
        hideLoader();
        return response;
    },
    (error) => {
        hideLoader();
        return Promise.reject(error);
    }
);

// ═══════════════════════════════════════════════
// 8. ОБРОБКА ПОМИЛОК
// ═══════════════════════════════════════════════

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            // Сервер відповів з кодом помилки
            switch (error.response.status) {
                case 400:
                    console.error('Невірний запит');
                    break;
                case 401:
                    console.error('Не авторизований');
                    // Redirect на логін
                    window.location.href = '/login';
                    break;
                case 403:
                    console.error('Доступ заборонено');
                    break;
                case 404:
                    console.error('Не знайдено');
                    break;
                case 500:
                    console.error('Помилка сервера');
                    break;
                default:
                    console.error('Невідома помилка');
            }
        } else if (error.request) {
            // Запит був відправлений, але відповіді немає
            console.error('Немає відповіді від сервера');
        } else {
            // Помилка при налаштуванні запиту
            console.error('Помилка:', error.message);
        }
        
        return Promise.reject(error);
    }
);

// ═══════════════════════════════════════════════
// 9. ВИДАЛЕННЯ INTERCEPTORS
// ═══════════════════════════════════════════════

// Interceptor повертає ідентифікатор
const requestInterceptor = api.interceptors.request.use(
    (config) => {
        console.log('Request');
        return config;
    }
);

const responseInterceptor = api.interceptors.response.use(
    (response) => {
        console.log('Response');
        return response;
    }
);

// Видалити interceptor
api.interceptors.request.eject(requestInterceptor);
api.interceptors.response.eject(responseInterceptor);

// Видалити всі interceptors
api.interceptors.request.clear();
api.interceptors.response.clear();

// ═══════════════════════════════════════════════
// 10. RETRY МЕХАНІЗМ
// ═══════════════════════════════════════════════

const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const config = error.config;
        
        // Ініціалізація retry counter
        if (!config._retryCount) {
            config._retryCount = 0;
        }
        
        // Перевірка чи можна повторити
        const shouldRetry = 
            config._retryCount < MAX_RETRIES &&
            error.response?.status >= 500; // Тільки серверні помилки
        
        if (shouldRetry) {
            config._retryCount++;
            
            // Затримка перед повторенням
            await new Promise(resolve => 
                setTimeout(resolve, RETRY_DELAY * config._retryCount)
            );
            
            console.log(`Повтор ${config._retryCount}/${MAX_RETRIES} для ${config.url}`);
            
            return api(config);
        }
        
        return Promise.reject(error);
    }
);

// ═══════════════════════════════════════════════
// 11. REACT HOOK ДЛЯ AXIOS
// ═══════════════════════════════════════════════

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Custom hook для налаштування interceptors
function useAxiosInterceptors() {
    const navigate = useNavigate();
    
    useEffect(() => {
        // Request interceptor
        const requestInterceptor = api.interceptors.request.use(
            (config) => {
                const token = localStorage.getItem('accessToken');
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );
        
        // Response interceptor
        const responseInterceptor = api.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response?.status === 401) {
                    localStorage.clear();
                    navigate('/login');
                }
                return Promise.reject(error);
            }
        );
        
        // Cleanup - видалити interceptors при unmount
        return () => {
            api.interceptors.request.eject(requestInterceptor);
            api.interceptors.response.eject(responseInterceptor);
        };
    }, [navigate]);
}

// Використання в App.jsx
function App() {
    useAxiosInterceptors();
    
    return (
        <div>
            {/* App content */}
        </div>
    );
}

// ═══════════════════════════════════════════════
// 12. PRACTICE: API SERVICE КЛАС
// ═══════════════════════════════════════════════

class ApiService {
    constructor(baseURL) {
        this.client = axios.create({
            baseURL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        this.isRefreshing = false;
        this.failedQueue = [];
        
        this.setupInterceptors();
    }
    
    setupInterceptors() {
        // Request
        this.client.interceptors.request.use(
            this.handleRequest.bind(this),
            this.handleRequestError.bind(this)
        );
        
        // Response
        this.client.interceptors.response.use(
            this.handleResponse.bind(this),
            this.handleResponseError.bind(this)
        );
    }
    
    handleRequest(config) {
        // Додати токен
        const token = this.getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        // Додати timestamp
        config.metadata = { startTime: new Date() };
        
        return config;
    }
    
    handleRequestError(error) {
        console.error('Request Error:', error);
        return Promise.reject(error);
    }
    
    handleResponse(response) {
        // Логування часу відповіді
        const endTime = new Date();
        const duration = endTime - response.config.metadata.startTime;
        console.log(`${response.config.url} took ${duration}ms`);
        
        return response;
    }
    
    async handleResponseError(error) {
        const originalRequest = error.config;
        
        // 401 - Спроба оновити токен
        if (error.response?.status === 401 && !originalRequest._retry) {
            if (this.isRefreshing) {
                return this.queueRequest(originalRequest);
            }
            
            originalRequest._retry = true;
            this.isRefreshing = true;
            
            try {
                const newToken = await this.refreshAccessToken();
                this.processQueue(null, newToken);
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return this.client(originalRequest);
            } catch (refreshError) {
                this.processQueue(refreshError, null);
                this.logout();
                return Promise.reject(refreshError);
            } finally {
                this.isRefreshing = false;
            }
        }
        
        // 403 - Доступ заборонено
        if (error.response?.status === 403) {
            console.error('Access denied');
        }
        
        // 500 - Серверна помилка
        if (error.response?.status >= 500) {
            console.error('Server error');
        }
        
        return Promise.reject(error);
    }
    
    queueRequest(originalRequest) {
        return new Promise((resolve, reject) => {
            this.failedQueue.push({ resolve, reject });
        }).then(token => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return this.client(originalRequest);
        });
    }
    
    processQueue(error, token = null) {
        this.failedQueue.forEach(promise => {
            if (error) {
                promise.reject(error);
            } else {
                promise.resolve(token);
            }
        });
        this.failedQueue = [];
    }
    
    async refreshAccessToken() {
        const refreshToken = localStorage.getItem('refreshToken');
        
        const response = await axios.post(
            `${this.client.defaults.baseURL}/auth/refresh`,
            { refreshToken }
        );
        
        const { accessToken } = response.data;
        this.setToken(accessToken);
        
        return accessToken;
    }
    
    getToken() {
        return localStorage.getItem('accessToken');
    }
    
    setToken(token) {
        localStorage.setItem('accessToken', token);
    }
    
    logout() {
        localStorage.clear();
        window.location.href = '/login';
    }
    
    // API Methods
    get(url, config = {}) {
        return this.client.get(url, config);
    }
    
    post(url, data, config = {}) {
        return this.client.post(url, data, config);
    }
    
    put(url, data, config = {}) {
        return this.client.put(url, data, config);
    }
    
    patch(url, data, config = {}) {
        return this.client.patch(url, data, config);
    }
    
    delete(url, config = {}) {
        return this.client.delete(url, config);
    }
}

// Використання
const apiService = new ApiService('https://api.example.com');

// Requests
await apiService.get('/users');
await apiService.post('/users', { name: 'John' });
await apiService.put('/users/1', { name: 'Jane' });
await apiService.delete('/users/1');

// ═══════════════════════════════════════════════
// 13. JWT TOKEN STRUCTURE
// ═══════════════════════════════════════════════

/*
JWT складається з 3 частин (розділені крапкою):

HEADER.PAYLOAD.SIGNATURE

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c

HEADER (Base64):
{
  "alg": "HS256",
  "typ": "JWT"
}

PAYLOAD (Base64):
{
  "sub": "1234567890",
  "name": "John Doe",
  "iat": 1516239022,
  "exp": 1516242622
}

SIGNATURE:
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  secret
)
*/

// Декодування JWT (без верифікації!)
function decodeJWT(token) {
    try {
        const parts = token.split('.');
        
        if (parts.length !== 3) {
            throw new Error('Invalid token');
        }
        
        const payload = parts[1];
        const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
        
        return JSON.parse(decoded);
    } catch (error) {
        console.error('Failed to decode JWT:', error);
        return null;
    }
}

// Перевірка чи токен закінчився
function isTokenExpired(token) {
    const decoded = decodeJWT(token);
    
    if (!decoded || !decoded.exp) {
        return true;
    }
    
    const expirationTime = decoded.exp * 1000; // Конвертуємо в мілісекунди
    const currentTime = Date.now();
    
    return currentTime >= expirationTime;
}

// Використання
const token = localStorage.getItem('accessToken');

if (token && isTokenExpired(token)) {
    console.log('Токен закінчився, потрібно оновити');
    // Refresh token logic
}

// ═══════════════════════════════════════════════
// 14. БЕЗПЕКА JWT
// ═══════════════════════════════════════════════

/*
BEST PRACTICES:

✅ ЗБЕРІГАННЯ:
- localStorage - простіше, але вразливо до XSS
- sessionStorage - видаляється при закритті вкладки
- httpOnly cookie - найбезпечніше (недоступно з JS)
- memory (React state) - втрачається при перезавантаженні

✅ ТЕРМІН ДІЇ:
- Access Token: 15 хвилин
- Refresh Token: 7 днів
- Короткий термін = менше ризиків

✅ ОНОВЛЕННЯ:
- Refresh token перед закінченням
- Sliding sessions

✅ ВІДКЛИКАННЯ:
- Token blacklist на сервері
- Версіонування токенів

✅ БЕЗПЕКА:
- HTTPS обов'язково
- Не зберігати чутливі дані в payload
- Валідація на сервері
- CSRF protection для cookies
*/

// Приклад безпечного зберігання в httpOnly cookie
// (налаштовується на сервері)

// Server-side (Node.js/Express)
/*
res.cookie('accessToken', token, {
    httpOnly: true,  // Недоступно з JavaScript
    secure: true,    // Тільки HTTPS
    sameSite: 'strict', // CSRF protection
    maxAge: 15 * 60 * 1000 // 15 хвилин
});
*/

// На клієнті не потрібно додавати токен - браузер автоматично відправить cookie
// axios автоматично включає credentials
api.defaults.withCredentials = true;

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│              AXIOS INTERCEPTORS ТА JWT ТОКЕНИ                  │
└────────────────────────────────────────────────────────────────┘

INTERCEPTORS TYPES:
📤 Request Interceptor - перехоплює запити перед відправкою
   - Додавання токенів
   - Модифікація headers
   - Логування

📥 Response Interceptor - перехоплює відповіді перед обробкою
   - Оновлення токенів
   - Обробка помилок
   - Парсинг даних

БАЗОВЕ ВИКОРИСТАННЯ:
axios.interceptors.request.use(
    config => { /* modify */ return config; },
    error => Promise.reject(error)
);

axios.interceptors.response.use(
    response => response,
    error => Promise.reject(error)
);

JWT ТОКЕНИ:
Access Token:
  - Короткий термін (15 хв)
  - Додається в Authorization header
  - Bearer схема

Refresh Token:
  - Довгий термін (7 днів)
  - Використовується для оновлення Access Token
  - Зберігається безпечно

REFRESH FLOW:
1. Access Token закінчився → 401 помилка
2. Interceptor перехоплює помилку
3. Відправляє Refresh Token на /auth/refresh
4. Отримує новий Access Token
5. Повторює оригінальний запит з новим токеном

ЗБЕРІГАННЯ:
✅ httpOnly cookie (найбезпечніше)
⚠️ localStorage (просто, але XSS вразливо)
⚠️ sessionStorage (тимчасово)
⚠️ Memory (втрачається при reload)

БЕЗПЕКА:
✅ HTTPS обов'язково
✅ Короткий термін для Access Token
✅ httpOnly + secure + sameSite для cookies
✅ Token blacklist на сервері
✅ Не зберігати чутливі дані в JWT payload
✅ Валідація на сервері

ОБРОБКА ПОМИЛОК:
401 - Unauthorized → Refresh token або logout
403 - Forbidden → Недостатньо прав
404 - Not Found → Ресурс не знайдено
500+ - Server Error → Retry механізм

BEST PRACTICES:
✅ Один axios instance з interceptors
✅ Request queue під час refresh
✅ Retry для серверних помилок
✅ Логування в development
✅ Cleanup interceptors в React useEffect
✅ Error handling для кожного статусу
✅ Loading states
✅ Timeout налаштування

АНТИПАТЕРНИ:
❌ Збереження токенів в code
❌ Довгий термін для Access Token
❌ Відсутність refresh механізму
❌ Декілька одночасних refresh запитів
❌ Ігнорування помилок
❌ Відсутність timeout
❌ Жорстке кодування URL

REACT INTEGRATION:
- useEffect для setup/cleanup
- Custom hooks для API calls
- Context для auth state
- Protected routes

СТРУКТУРА:
ApiService class:
  - setupInterceptors()
  - handleRequest()
  - handleResponse()
  - handleResponseError()
  - refreshAccessToken()
  - get/post/put/delete methods

PERFORMANCE:
✅ Один прототип interceptor
✅ Мінімальна логіка в interceptors
✅ Debounce для множинних refresh
✅ Cancel tokens для непотрібних запитів

TESTING:
- Mock axios instance
- Test interceptor logic окремо
- Test refresh flow
- Test error scenarios

ПАМ'ЯТАЙТЕ:
"Interceptors - це middleware для HTTP запитів"
Використовуйте їх для централізованої обробки!
*/

console.log('--- AXIOS INTERCEPTORS & JWT COMPLETE ---');
