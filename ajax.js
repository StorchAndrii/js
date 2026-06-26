// AJAX - Asynchronous JavaScript And XML

/* 
================================
ЩО ТАКЕ AJAX
================================
*/

// AJAX - технологія для відправки асинхронних HTTP-запитів з браузера
// без перезавантаження сторінки

// Розшифровка: Asynchronous JavaScript And XML
// Хоча сьогодні замість XML частіше використовують JSON

const ajaxInfo = {
  definition: "Асинхронне відправлення/отримання даних з сервера",
  purpose: "Оновлення частин сторінки без повного перезавантаження",
  benefits: [
    "Покращений UX (користувацький досвід)",
    "Швидша робота додатку",
    "Менше навантаження на сервер",
    "Більш інтерактивні веб-додатки"
  ],
  modernFormat: "JSON замість XML"
};

/* 
================================
СПОСОБИ РЕАЛІЗАЦІЇ AJAX
================================
*/

// 1. XMLHttpRequest (старий, але все ще працює)
// ============================================

function ajaxWithXHR() {
  const xhr = new XMLHttpRequest();
  
  // Налаштування запиту
  xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);
  
  // Обробник завантаження
  xhr.onload = function() {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      console.log('XHR Success:', data);
    } else {
      console.error('XHR Error:', xhr.status);
    }
  };
  
  // Обробник помилок
  xhr.onerror = function() {
    console.error('Network Error');
  };
  
  // Обробник прогресу (опціонально)
  xhr.onprogress = function(event) {
    if (event.lengthComputable) {
      const percentComplete = (event.loaded / event.total) * 100;
      console.log(`Progress: ${percentComplete}%`);
    }
  };
  
  // Відправка запиту
  xhr.send();
}

// POST запит з XMLHttpRequest
function postWithXHR(userData) {
  const xhr = new XMLHttpRequest();
  xhr.open('POST', 'https://jsonplaceholder.typicode.com/users', true);
  
  // Встановлення заголовків
  xhr.setRequestHeader('Content-Type', 'application/json');
  
  xhr.onload = function() {
    if (xhr.status === 201) {
      console.log('Created:', JSON.parse(xhr.responseText));
    }
  };
  
  // Відправка JSON даних
  xhr.send(JSON.stringify(userData));
}

// 2. Fetch API (сучасний стандарт)
// ================================

// GET запит
function fetchExample() {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
      // Перевірка статусу
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      console.log('Fetch Success:', data);
    })
    .catch(error => {
      console.error('Fetch Error:', error);
    });
}

// POST запит з Fetch
function postWithFetch(userData) {
  fetch('https://jsonplaceholder.typicode.com/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData)
  })
    .then(response => response.json())
    .then(data => console.log('Created:', data))
    .catch(error => console.error('Error:', error));
}

// PUT запит (оновлення)
function updateWithFetch(userId, updates) {
  fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates)
  })
    .then(response => response.json())
    .then(data => console.log('Updated:', data))
    .catch(error => console.error('Error:', error));
}

// DELETE запит
function deleteWithFetch(userId) {
  fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
    method: 'DELETE'
  })
    .then(response => {
      if (response.ok) {
        console.log('Deleted successfully');
      }
    })
    .catch(error => console.error('Error:', error));
}

// 3. Async/Await (найзручніший спосіб)
// ====================================

async function getUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Users:', data);
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

async function getUserById(id) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const user = await response.json();
    return user;
  } catch (error) {
    console.error('Error fetching user:', error);
  }
}

async function createUser(userData) {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    
    const newUser = await response.json();
    console.log('User created:', newUser);
    return newUser;
  } catch (error) {
    console.error('Error creating user:', error);
  }
}

async function updateUser(userId, updates) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates)
    });
    
    const updatedUser = await response.json();
    return updatedUser;
  } catch (error) {
    console.error('Error updating user:', error);
  }
}

/* 
================================
AXIOS (популярна бібліотека)
================================
*/

// Axios - потрібно встановити: npm install axios
// import axios from 'axios';

const axiosExamples = {
  // GET запит
  getUsers: `
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => console.log(response.data))
      .catch(error => console.error(error));
  `,
  
  // GET з параметрами
  getUsersWithParams: `
    axios.get('https://jsonplaceholder.typicode.com/users', {
      params: {
        page: 1,
        limit: 10
      }
    })
      .then(response => console.log(response.data));
  `,
  
  // POST запит
  createUser: `
    axios.post('https://jsonplaceholder.typicode.com/users', {
      name: 'Іван',
      email: 'ivan@example.com'
    })
      .then(response => console.log(response.data))
      .catch(error => console.error(error));
  `,
  
  // PUT запит
  updateUser: `
    axios.put('https://jsonplaceholder.typicode.com/users/1', {
      name: 'Іван Оновлений'
    })
      .then(response => console.log(response.data));
  `,
  
  // DELETE запит
  deleteUser: `
    axios.delete('https://jsonplaceholder.typicode.com/users/1')
      .then(response => console.log('Deleted'));
  `,
  
  // Async/Await з Axios
  asyncExample: `
    async function getUsers() {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        console.log(response.data);
      } catch (error) {
        console.error(error);
      }
    }
  `
};

/* 
================================
ПРАКТИЧНІ ПРИКЛАДИ
================================
*/

// Приклад 1: Автодоповнення в пошуку
class SearchAutocomplete {
  constructor(inputElement, resultsElement) {
    this.input = inputElement;
    this.results = resultsElement;
    this.debounceTimer = null;
    
    this.input.addEventListener('input', (e) => this.handleInput(e));
  }
  
  handleInput(e) {
    const query = e.target.value;
    
    // Debounce - чекаємо 300ms перед запитом
    clearTimeout(this.debounceTimer);
    
    if (query.length < 2) {
      this.results.innerHTML = '';
      return;
    }
    
    this.debounceTimer = setTimeout(() => {
      this.search(query);
    }, 300);
  }
  
  async search(query) {
    try {
      const response = await fetch(`https://api.example.com/search?q=${query}`);
      const data = await response.json();
      this.displayResults(data);
    } catch (error) {
      console.error('Search error:', error);
    }
  }
  
  displayResults(items) {
    this.results.innerHTML = items
      .map(item => `<div class="result-item">${item.name}</div>`)
      .join('');
  }
}

// Приклад 2: Завантаження постів (нескінченний скрол)
class InfiniteScroll {
  constructor() {
    this.page = 1;
    this.loading = false;
    this.container = document.getElementById('posts-container');
    
    window.addEventListener('scroll', () => this.handleScroll());
  }
  
  handleScroll() {
    if (this.loading) return;
    
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;
    
    // Якщо доскролили майже до кінця
    if (scrollTop + clientHeight >= scrollHeight - 100) {
      this.loadMore();
    }
  }
  
  async loadMore() {
    this.loading = true;
    
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${this.page}&_limit=10`
      );
      const posts = await response.json();
      
      this.renderPosts(posts);
      this.page++;
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      this.loading = false;
    }
  }
  
  renderPosts(posts) {
    posts.forEach(post => {
      const postElement = document.createElement('div');
      postElement.className = 'post';
      postElement.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body}</p>
      `;
      this.container.appendChild(postElement);
    });
  }
}

// Приклад 3: Форма з валідацією на сервері
class UserForm {
  constructor(formElement) {
    this.form = formElement;
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }
  
  async handleSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(this.form);
    const userData = Object.fromEntries(formData);
    
    try {
      // Показуємо індикатор завантаження
      this.setLoading(true);
      
      const response = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });
      
      if (!response.ok) {
        throw new Error('Server error');
      }
      
      const result = await response.json();
      this.showSuccess('Користувач успішно створений!');
      this.form.reset();
      
    } catch (error) {
      this.showError('Помилка при створенні користувача');
      console.error(error);
    } finally {
      this.setLoading(false);
    }
  }
  
  setLoading(loading) {
    const submitButton = this.form.querySelector('button[type="submit"]');
    submitButton.disabled = loading;
    submitButton.textContent = loading ? 'Завантаження...' : 'Відправити';
  }
  
  showSuccess(message) {
    console.log('✅', message);
    // Тут можна показати toast повідомлення
  }
  
  showError(message) {
    console.error('❌', message);
    // Тут можна показати error повідомлення
  }
}

// Приклад 4: Лайки без перезавантаження
class LikeButton {
  constructor(buttonElement, postId) {
    this.button = buttonElement;
    this.postId = postId;
    this.liked = false;
    
    this.button.addEventListener('click', () => this.toggleLike());
  }
  
  async toggleLike() {
    try {
      this.button.disabled = true;
      
      const response = await fetch(`https://api.example.com/posts/${this.postId}/like`, {
        method: this.liked ? 'DELETE' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      const data = await response.json();
      
      this.liked = !this.liked;
      this.updateUI(data.likes);
      
    } catch (error) {
      console.error('Like error:', error);
    } finally {
      this.button.disabled = false;
    }
  }
  
  updateUI(likesCount) {
    this.button.textContent = `❤️ ${likesCount}`;
    this.button.classList.toggle('liked', this.liked);
  }
}

/* 
================================
ОБРОБКА ПОМИЛОК
================================
*/

// Детальна обробка різних типів помилок
async function fetchWithErrorHandling(url) {
  try {
    const response = await fetch(url);
    
    // Перевірка статусу відповіді
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Ресурс не знайдено');
      } else if (response.status === 401) {
        throw new Error('Необхідна авторизація');
      } else if (response.status === 403) {
        throw new Error('Доступ заборонено');
      } else if (response.status >= 500) {
        throw new Error('Помилка сервера');
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    }
    
    const data = await response.json();
    return data;
    
  } catch (error) {
    // Розрізняємо типи помилок
    if (error instanceof TypeError) {
      console.error('Помилка мережі:', error.message);
    } else if (error instanceof SyntaxError) {
      console.error('Помилка парсингу JSON:', error.message);
    } else {
      console.error('Помилка:', error.message);
    }
    
    throw error;
  }
}

/* 
================================
TIMEOUT ДЛЯ ЗАПИТІВ
================================
*/

// Функція з таймаутом
function fetchWithTimeout(url, timeout = 5000) {
  return Promise.race([
    fetch(url),
    new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Request timeout')), timeout)
    )
  ]);
}

// Використання
async function getData() {
  try {
    const response = await fetchWithTimeout('https://api.example.com/data', 3000);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error or timeout:', error);
  }
}

/* 
================================
ПАРАЛЕЛЬНІ ЗАПИТИ
================================
*/

// Виконання кількох запитів одночасно
async function fetchMultiple() {
  try {
    const [users, posts, comments] = await Promise.all([
      fetch('https://jsonplaceholder.typicode.com/users').then(r => r.json()),
      fetch('https://jsonplaceholder.typicode.com/posts').then(r => r.json()),
      fetch('https://jsonplaceholder.typicode.com/comments').then(r => r.json())
    ]);
    
    console.log('Users:', users);
    console.log('Posts:', posts);
    console.log('Comments:', comments);
    
    return { users, posts, comments };
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

// Запити з fallback (якщо один не спрацює, спробувати інший)
async function fetchWithFallback(urls) {
  for (const url of urls) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.log(`Failed to fetch from ${url}, trying next...`);
    }
  }
  throw new Error('All requests failed');
}

// Використання
// const data = await fetchWithFallback([
//   'https://api1.example.com/data',
//   'https://api2.example.com/data',
//   'https://api3.example.com/data'
// ]);

/* 
================================
КЕШУВАННЯ ЗАПИТІВ
================================
*/

class APICache {
  constructor(ttl = 60000) { // Time to live: 1 хвилина
    this.cache = new Map();
    this.ttl = ttl;
  }
  
  async fetch(url) {
    const cached = this.cache.get(url);
    
    // Перевірка чи кеш актуальний
    if (cached && Date.now() - cached.timestamp < this.ttl) {
      console.log('Returning from cache:', url);
      return cached.data;
    }
    
    // Якщо кешу немає або він застарів
    console.log('Fetching from server:', url);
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
  
  delete(url) {
    this.cache.delete(url);
  }
}

// Використання
const apiCache = new APICache(60000);
// const users = await apiCache.fetch('https://jsonplaceholder.typicode.com/users');

/* 
================================
ПЕРЕВАГИ AJAX
================================
*/

const advantages = [
  "Оновлення контенту без перезавантаження сторінки",
  "Покращений користувацький досвід (UX)",
  "Менше навантаження на сервер",
  "Швидша робота застосунку",
  "Можливість створення SPA (Single Page Applications)",
  "Асинхронна робота (не блокує UI)",
  "Економія трафіку (завантажуємо тільки потрібні дані)"
];

/* 
================================
ПРИКЛАДИ ВИКОРИСТАННЯ В РЕАЛЬНОСТІ
================================
*/

const realWorldExamples = {
  google: "Автодоповнення в пошуку",
  facebook: "Нескінченний скрол стрічки новин, лайки, коментарі",
  gmail: "Отримання нових листів без перезавантаження",
  twitter: "Оновлення стрічки, твіти в реальному часі",
  online_shops: "Додавання товарів в кошик, фільтри без перезавантаження"
};

console.log('AJAX examples loaded successfully');
