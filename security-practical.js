// ==================== ПРАКТИЧНІ ПРИКЛАДИ АТАК ТА ЗАХИСТУ ====================

// УВАГА: ці приклади тільки для навчання!
// НЕ використовуйте їх для зловмисних цілей!

// ==================== XSS ATTACK SCENARIOS ====================

console.log('=== СЦЕНАРІЇ XSS АТАК ===');

// Сценарій 1: Коментарі в блозі
class BlogComments {
  constructor() {
    this.comments = [];
  }

  // ❌ ВРАЗЛИВИЙ КОД
  addCommentVulnerable(username, text) {
    const commentHtml = `
      <div class="comment">
        <strong>${username}</strong>: ${text}
      </div>
    `;
    document.getElementById('comments').innerHTML += commentHtml;
  }

  // ✅ ЗАХИЩЕНИЙ КОД
  addCommentSafe(username, text) {
    const commentDiv = document.createElement('div');
    commentDiv.className = 'comment';
    
    const strong = document.createElement('strong');
    strong.textContent = username; // textContent екранує
    
    const textNode = document.createTextNode(': ' + text);
    
    commentDiv.appendChild(strong);
    commentDiv.appendChild(textNode);
    
    document.getElementById('comments').appendChild(commentDiv);
  }
}

// Приклад атаки:
const blog = new BlogComments();
// blog.addCommentVulnerable('Hacker', '<img src=x onerror="alert(\'XSS\')">');
// blog.addCommentSafe('User', '<img src=x onerror="alert(\'XSS\')">'); // Безпечно

// Сценарій 2: Пошук з підсвіткою
function highlightSearchVulnerable(text, searchTerm) {
  // ❌ ВРАЗЛИВЕ
  const highlighted = text.replace(
    new RegExp(searchTerm, 'gi'),
    `<mark>${searchTerm}</mark>`
  );
  document.getElementById('result').innerHTML = highlighted;
}

function highlightSearchSafe(text, searchTerm) {
  // ✅ БЕЗПЕЧНЕ
  const escapeHtml = (str) => {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  };
  
  const escapedText = escapeHtml(text);
  const escapedTerm = escapeHtml(searchTerm);
  
  const highlighted = escapedText.replace(
    new RegExp(escapedTerm, 'gi'),
    `<mark>${escapedTerm}</mark>`
  );
  
  document.getElementById('result').innerHTML = highlighted;
}

// Сценарій 3: URL параметри в контенті
function displayUserProfile() {
  const params = new URLSearchParams(window.location.search);
  const bio = params.get('bio');
  
  // ❌ ВРАЗЛИВЕ
  // document.getElementById('bio').innerHTML = bio;
  
  // ✅ БЕЗПЕЧНЕ
  document.getElementById('bio').textContent = bio;
}

// ==================== CSRF ATTACK SCENARIOS ====================

console.log('\n=== СЦЕНАРІЇ CSRF АТАК ===');

// Сценарій: Банківський переказ

// ❌ ВРАЗЛИВИЙ BACKEND
/*
app.post('/transfer', (req, res) => {
  const { to, amount } = req.body;
  const from = req.session.userId; // Використовує тільки session
  
  // Виконує переказ без додаткової перевірки
  transferMoney(from, to, amount);
  res.json({ success: true });
});

// Зловмисний сайт може створити:
<form action="https://mybank.com/transfer" method="POST">
  <input name="to" value="attacker-account" />
  <input name="amount" value="1000" />
</form>
<script>document.forms[0].submit();</script>
*/

// ✅ ЗАХИЩЕНИЙ BACKEND
/*
app.post('/transfer', csrfProtection, (req, res) => {
  const { to, amount, _csrf } = req.body;
  const from = req.session.userId;
  
  // _csrf токен перевіряється middleware
  transferMoney(from, to, amount);
  res.json({ success: true });
});
*/

// Frontend з CSRF захистом
class SecureAPI {
  constructor() {
    this.csrfToken = this.getCsrfToken();
  }

  getCsrfToken() {
    // З meta тега
    const meta = document.querySelector('meta[name="csrf-token"]');
    if (meta) return meta.getAttribute('content');
    
    // З cookie
    const cookies = document.cookie.split(';');
    const csrfCookie = cookies.find(c => c.trim().startsWith('XSRF-TOKEN='));
    return csrfCookie ? csrfCookie.split('=')[1] : null;
  }

  async request(url, options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      'X-CSRF-Token': this.csrfToken,
      ...options.headers,
    };

    return fetch(url, {
      ...options,
      headers,
      credentials: 'include', // для cookies
    });
  }

  async transfer(to, amount) {
    return this.request('/api/transfer', {
      method: 'POST',
      body: JSON.stringify({ to, amount }),
    });
  }
}

// ==================== SQL INJECTION SCENARIOS ====================

console.log('\n=== СЦЕНАРІЇ SQL INJECTION ===');

// Симуляція (frontend validation)
class UserValidator {
  // ❌ НЕБЕЗПЕЧНИЙ INPUT (приклади того, що може прийти)
  static dangerousInputs = [
    "1 OR 1=1",
    "1'; DROP TABLE users; --",
    "admin'--",
    "' OR '1'='1",
  ];

  // ✅ Валідація username
  static validateUsername(username) {
    // Тільки букви, цифри, підкреслення
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
      throw new Error('Invalid username format');
    }
    return username;
  }

  // ✅ Валідація email
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }
    return email;
  }

  // ✅ Валідація числових ID
  static validateId(id) {
    const numId = parseInt(id, 10);
    if (isNaN(numId) || numId < 1) {
      throw new Error('Invalid ID');
    }
    return numId;
  }
}

// Тестування
try {
  UserValidator.validateUsername("admin'--"); // Викине помилку
} catch (e) {
  console.log('✅ SQL injection blocked:', e.message);
}

// ==================== BROKEN AUTHENTICATION SCENARIOS ====================

console.log('\n=== ПРОБЛЕМИ АУТЕНТИФІКАЦІЇ ===');

// Сценарій: Session Hijacking

// ❌ ВРАЗЛИВЕ: session ID в URL
// https://example.com/dashboard?sessionId=abc123
// Може потрапити в логи, історію браузера, Referer header

// ✅ БЕЗПЕЧНЕ: session в httpOnly cookie
/*
// Backend
res.cookie('sessionId', sessionId, {
  httpOnly: true,    // Не доступний з JavaScript
  secure: true,       // Тільки HTTPS
  sameSite: 'strict', // CSRF захист
  maxAge: 3600000     // 1 година
});
*/

// Сценарій: Brute Force Attack Protection
class LoginRateLimiter {
  constructor() {
    this.attempts = new Map(); // email -> {count, lastAttempt}
    this.maxAttempts = 5;
    this.lockoutDuration = 15 * 60 * 1000; // 15 хвилин
  }

  async canAttemptLogin(email) {
    const now = Date.now();
    const record = this.attempts.get(email);

    if (!record) return true;

    // Перевірка блокування
    if (record.count >= this.maxAttempts) {
      const timeSinceLast = now - record.lastAttempt;
      if (timeSinceLast < this.lockoutDuration) {
        const minutesLeft = Math.ceil((this.lockoutDuration - timeSinceLast) / 60000);
        throw new Error(`Too many attempts. Try again in ${minutesLeft} minutes.`);
      } else {
        // Розблокування після lockout period
        this.attempts.delete(email);
        return true;
      }
    }

    return true;
  }

  recordAttempt(email, success) {
    const now = Date.now();
    
    if (success) {
      // Успішний login - очищуємо записи
      this.attempts.delete(email);
    } else {
      // Невдалий login - збільшуємо лічильник
      const record = this.attempts.get(email) || { count: 0, lastAttempt: 0 };
      record.count += 1;
      record.lastAttempt = now;
      this.attempts.set(email, record);
    }
  }

  // Очистка старих записів
  cleanup() {
    const now = Date.now();
    for (const [email, record] of this.attempts.entries()) {
      if (now - record.lastAttempt > this.lockoutDuration) {
        this.attempts.delete(email);
      }
    }
  }
}

// Використання
const rateLimiter = new LoginRateLimiter();

async function attemptLogin(email, password) {
  try {
    await rateLimiter.canAttemptLogin(email);
    
    // Спроба входу
    const success = await validateCredentials(email, password);
    
    rateLimiter.recordAttempt(email, success);
    
    if (success) {
      console.log('✅ Login successful');
      return { success: true };
    } else {
      console.log('❌ Invalid credentials');
      return { success: false };
    }
  } catch (error) {
    console.log('🔒', error.message);
    return { success: false, error: error.message };
  }
}

async function validateCredentials(email, password) {
  // Симуляція
  return email === 'user@example.com' && password === 'correct';
}

// ==================== SECURE PASSWORD HANDLING ====================

console.log('\n=== БЕЗПЕЧНЕ КЕРУВАННЯ ПАРОЛЯМИ ===');

// Password strength meter
class PasswordStrength {
  static calculate(password) {
    let strength = 0;
    const feedback = [];

    // Довжина
    if (password.length >= 8) strength += 1;
    if (password.length >= 12) strength += 1;
    if (password.length >= 16) strength += 1;

    // Різні типи символів
    if (/[a-z]/.test(password)) {
      strength += 1;
    } else {
      feedback.push('Add lowercase letters');
    }

    if (/[A-Z]/.test(password)) {
      strength += 1;
    } else {
      feedback.push('Add uppercase letters');
    }

    if (/[0-9]/.test(password)) {
      strength += 1;
    } else {
      feedback.push('Add numbers');
    }

    if (/[^a-zA-Z0-9]/.test(password)) {
      strength += 1;
    } else {
      feedback.push('Add special characters');
    }

    // Перевірка на common passwords
    const commonPasswords = ['password', '123456', 'qwerty', 'admin'];
    if (commonPasswords.some(common => password.toLowerCase().includes(common))) {
      strength -= 2;
      feedback.push('Avoid common passwords');
    }

    // Оцінка
    const score = Math.max(0, Math.min(5, strength));
    const levels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];

    return {
      score,
      level: levels[score],
      feedback,
    };
  }
}

// Тестування
console.log('Password "password":', PasswordStrength.calculate('password'));
console.log('Password "MyP@ssw0rd2024!":', PasswordStrength.calculate('MyP@ssw0rd2024!'));

// ==================== INPUT SANITIZATION ====================

console.log('\n=== САНІТИЗАЦІЯ ВВОДУ ===');

class InputSanitizer {
  // HTML санітизація (базова, краще використовувати DOMPurify)
  static sanitizeHtml(html) {
    const allowedTags = ['b', 'i', 'em', 'strong', 'p', 'br'];
    const div = document.createElement('div');
    div.innerHTML = html;

    // Видалення скриптів
    const scripts = div.querySelectorAll('script');
    scripts.forEach(script => script.remove());

    // Видалення event handlers
    const allElements = div.querySelectorAll('*');
    allElements.forEach(el => {
      [...el.attributes].forEach(attr => {
        if (attr.name.startsWith('on')) {
          el.removeAttribute(attr.name);
        }
      });

      // Видалення неприпустимих тегів
      if (!allowedTags.includes(el.tagName.toLowerCase())) {
        el.replaceWith(...el.childNodes);
      }
    });

    return div.innerHTML;
  }

  // URL санітизація
  static sanitizeUrl(url) {
    try {
      const parsed = new URL(url);
      
      // Дозволити тільки http/https
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        return null;
      }

      // Blacklist небезпечних доменів
      const blockedDomains = ['malicious.com', 'phishing.com'];
      if (blockedDomains.some(domain => parsed.hostname.includes(domain))) {
        return null;
      }

      return parsed.href;
    } catch (e) {
      return null;
    }
  }

  // SQL-safe string (для paranoid devs, але ще краще - prepared statements!)
  static escapeSql(str) {
    return str.replace(/[\0\x08\x09\x1a\n\r"'\\\%]/g, (char) => {
      switch (char) {
        case '\0': return '\\0';
        case '\x08': return '\\b';
        case '\x09': return '\\t';
        case '\x1a': return '\\z';
        case '\n': return '\\n';
        case '\r': return '\\r';
        case '"':
        case "'":
        case '\\':
        case '%':
          return '\\' + char;
        default:
          return char;
      }
    });
  }

  // Filename санітизація
  static sanitizeFilename(filename) {
    // Видалити шлях та небезпечні символи
    return filename
      .replace(/^.*[\\\/]/, '') // видалити шлях
      .replace(/[^a-zA-Z0-9._-]/g, '_') // замінити небезпечні символи
      .substring(0, 255); // обмежити довжину
  }
}

// Тестування
console.log('Sanitized HTML:', 
  InputSanitizer.sanitizeHtml('<p>Hello</p><script>alert("XSS")</script>')
);
console.log('Sanitized URL:', 
  InputSanitizer.sanitizeUrl('javascript:alert("XSS")')
);
console.log('Sanitized filename:', 
  InputSanitizer.sanitizeFilename('../../../etc/passwd')
);

// ==================== SECURE FILE UPLOAD ====================

console.log('\n=== БЕЗПЕЧНЕ ЗАВАНТАЖЕННЯ ФАЙЛІВ ===');

class SecureFileUpload {
  constructor() {
    this.maxSize = 5 * 1024 * 1024; // 5MB
    this.allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
    this.allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.pdf'];
  }

  validateFile(file) {
    const errors = [];

    // Перевірка розміру
    if (file.size > this.maxSize) {
      errors.push(`File too large: ${(file.size / 1024 / 1024).toFixed(2)}MB (max ${this.maxSize / 1024 / 1024}MB)`);
    }

    // Перевірка MIME type
    if (!this.allowedTypes.includes(file.type)) {
      errors.push(`Invalid file type: ${file.type}`);
    }

    // Перевірка розширення
    const extension = '.' + file.name.split('.').pop().toLowerCase();
    if (!this.allowedExtensions.includes(extension)) {
      errors.push(`Invalid file extension: ${extension}`);
    }

    // Перевірка імені файлу
    if (file.name.length > 255) {
      errors.push('Filename too long');
    }

    if (/[<>:"|?*\x00-\x1f]/g.test(file.name)) {
      errors.push('Invalid characters in filename');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  // Перевірка реального типу файлу (magic bytes)
  async verifyFileType(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const arr = new Uint8Array(e.target.result).subarray(0, 4);
        const header = Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
        
        // Magic bytes для різних типів
        const signatures = {
          'ffd8ffe0': 'image/jpeg', // JPEG
          'ffd8ffe1': 'image/jpeg', // JPEG
          '89504e47': 'image/png',  // PNG
          '47494638': 'image/gif',  // GIF
          '25504446': 'application/pdf', // PDF
        };

        const detectedType = signatures[header.substring(0, 8)];
        resolve({
          matches: detectedType === file.type,
          detected: detectedType,
          claimed: file.type,
        });
      };

      reader.readAsArrayBuffer(file.slice(0, 4));
    });
  }

  async handleUpload(file) {
    // Валідація
    const validation = this.validateFile(file);
    if (!validation.valid) {
      return { success: false, errors: validation.errors };
    }

    // Перевірка реального типу
    const typeCheck = await this.verifyFileType(file);
    if (!typeCheck.matches) {
      return {
        success: false,
        errors: [`File type mismatch: claimed ${typeCheck.claimed}, detected ${typeCheck.detected}`],
      };
    }

    // Генерація безпечного імені
    const safeName = InputSanitizer.sanitizeFilename(file.name);
    const uniqueName = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}_${safeName}`;

    console.log(`✅ File validated: ${uniqueName}`);
    
    // Тут би відбулося реальне завантаження
    return {
      success: true,
      filename: uniqueName,
    };
  }
}

// ==================== SECURITY CHECKLIST ====================

console.log('\n=== CHECKLIST БЕЗПЕКИ ===');
console.log(`
🔒 FRONTEND SECURITY CHECKLIST:

✓ INPUT VALIDATION
  [ ] Валідувати всі input на frontend та backend
  [ ] Використовувати whitelist, не blacklist
  [ ] Санітизувати HTML контент
  [ ] Перевіряти URL перед використанням
  [ ] Обмежувати розмір та тип файлів

✓ XSS PREVENTION
  [ ] Використовувати textContent замість innerHTML
  [ ] Санітизувати HTML через DOMPurify
  [ ] CSP headers налаштовані
  [ ] Уникати eval() та new Function()
  [ ] Валідувати та екранувати URL

✓ CSRF PREVENTION
  [ ] CSRF токени для state-changing запитів
  [ ] SameSite cookies налаштовані
  [ ] Перевірка Origin/Referer headers
  [ ] Custom headers для AJAX запитів

✓ AUTHENTICATION
  [ ] HTTPOnly cookies для session tokens
  [ ] Secure flag для cookies (HTTPS)
  [ ] Password strength requirements
  [ ] Rate limiting для login
  [ ] Multi-factor authentication (опціонально)

✓ AUTHORIZATION
  [ ] Перевірка прав доступу на backend
  [ ] Принцип найменших привілеїв
  [ ] Перевірка IDOR вразливостей

✓ DATA PROTECTION
  [ ] HTTPS скрізь
  [ ] Не зберігати секрети на frontend
  [ ] Маскувати чутливі дані
  [ ] Очищати логи від паролів/токенів

✓ DEPENDENCIES
  [ ] Regular npm audit
  [ ] Оновлення залежностей
  [ ] Snyk або Dependabot
  [ ] Review нових залежностей

✓ HEADERS
  [ ] Content-Security-Policy
  [ ] X-Frame-Options
  [ ] X-Content-Type-Options
  [ ] Strict-Transport-Security
  [ ] Referrer-Policy

✓ ERROR HANDLING
  [ ] Не показувати stack traces користувачам
  [ ] Generic error messages
  [ ] Логувати помилки безпечно

✓ API SECURITY
  [ ] Rate limiting
  [ ] Input validation
  [ ] Authentication required
  [ ] CORS правильно налаштований
`);

console.log('\n✅ Використовуйте цей checklist при code review!');
