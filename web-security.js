// ==================== БЕЗПЕКА ВЕБ-ДОДАТКІВ ====================

// Основні вразливості:
// 1. XSS (Cross-Site Scripting)
// 2. CSRF (Cross-Site Request Forgery)
// 3. SQL Injection
// 4. Open Redirect
// 5. Authentication issues
// 6. Sensitive Data Exposure
// 7. Broken Access Control

// ==================== 1. XSS (Cross-Site Scripting) ====================

console.log('=== XSS ВРАЗЛИВОСТІ ===');

// XSS - атака, коли зловмисник впроваджує шкідливий JavaScript код
// Типи XSS:
// - Stored XSS (збережений)
// - Reflected XSS (відбитий)
// - DOM-based XSS

console.log('\n=== STORED XSS ===');

// ❌ НЕБЕЗПЕЧНО - зберігає HTML напряму
function dangerousComment(userInput) {
  const commentDiv = document.createElement('div');
  commentDiv.innerHTML = userInput; // НЕБЕЗПЕЧНО!
  document.body.appendChild(commentDiv);
}

// Приклад атаки:
const maliciousInput = '<img src="x" onerror="alert(\'XSS\')">';
// dangerousComment(maliciousInput); // Виконає JavaScript!

// ✅ БЕЗПЕЧНО - екранування HTML
function safeComment(userInput) {
  const commentDiv = document.createElement('div');
  commentDiv.textContent = userInput; // Безпечно - текст, не HTML
  document.body.appendChild(commentDiv);
}

// Або використовуйте функцію екранування
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Або вручну
function escapeHtmlManual(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

console.log('Escaped:', escapeHtmlManual('<script>alert("XSS")</script>'));

console.log('\n=== REFLECTED XSS ===');

// ❌ НЕБЕЗПЕЧНО - відображення параметрів URL без перевірки
// URL: http://example.com?name=<script>alert('XSS')</script>
function dangerousGreeting() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name');
  document.getElementById('greeting').innerHTML = `Hello, ${name}!`; // НЕБЕЗПЕЧНО!
}

// ✅ БЕЗПЕЧНО
function safeGreeting() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name');
  document.getElementById('greeting').textContent = `Hello, ${name}!`; // Безпечно
}

console.log('\n=== DOM-BASED XSS ===');

// ❌ НЕБЕЗПЕЧНО - використання innerHTML з даними користувача
function dangerousSearch() {
  const searchTerm = document.getElementById('search').value;
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = `Results for: ${searchTerm}`; // НЕБЕЗПЕЧНО!
}

// ✅ БЕЗПЕЧНО
function safeSearch() {
  const searchTerm = document.getElementById('search').value;
  const resultsDiv = document.getElementById('results');
  resultsDiv.textContent = `Results for: ${searchTerm}`; // Безпечно
}

console.log('\n=== XSS В REACT ===');

// React автоматично екранує вміст за замовчуванням
/*
// ✅ БЕЗПЕЧНО - React автоматично екранує
function SafeComponent({ userInput }) {
  return <div>{userInput}</div>; // Безпечно
}

// ❌ НЕБЕЗПЕЧНО - dangerouslySetInnerHTML
function DangerousComponent({ userInput }) {
  return <div dangerouslySetInnerHTML={{ __html: userInput }} />; // НЕБЕЗПЕЧНО!
}

// ✅ БЕЗПЕЧНО - sanitize перед використанням
import DOMPurify from 'dompurify';

function SafeHTMLComponent({ userInput }) {
  const sanitized = DOMPurify.sanitize(userInput);
  return <div dangerouslySetInnerHTML={{ __html: sanitized }} />;
}

// ❌ НЕБЕЗПЕЧНО - URL з JavaScript протоколом
function DangerousLink({ url }) {
  return <a href={url}>Click</a>; // може бути javascript:alert('XSS')
}

// ✅ БЕЗПЕЧНО - валідація URL
function SafeLink({ url }) {
  const isValidUrl = url.startsWith('http://') || url.startsWith('https://');
  return isValidUrl ? <a href={url}>Click</a> : <a href="#">Invalid URL</a>;
}
*/

console.log('\n=== ЗАХИСТ ВІД XSS ===');

// 1. Content Security Policy (CSP)
// Додайте до HTML або HTTP headers:
/*
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' https://trusted.cdn.com">

// HTTP header:
Content-Security-Policy: default-src 'self'; script-src 'self'
*/

// 2. Використовуйте бібліотеки для санітизації
// - DOMPurify - для HTML
// - validator.js - для валідації

// 3. HTTPOnly cookies
/*
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Strict
*/

// 4. X-XSS-Protection header
/*
X-XSS-Protection: 1; mode=block
*/

// ==================== 2. CSRF (Cross-Site Request Forgery) ====================

console.log('\n=== CSRF ВРАЗЛИВОСТІ ===');

// CSRF - атака, коли зловмисний сайт виконує дії від імені користувача
// на іншому сайті, де користувач авторизований

// ❌ НЕБЕЗПЕЧНО - форма без CSRF токена
/*
<form action="https://bank.com/transfer" method="POST">
  <input name="to" value="attacker" />
  <input name="amount" value="1000" />
  <button>Transfer</button>
</form>
*/

// ✅ БЕЗПЕЧНО - з CSRF токеном
/*
<form action="https://bank.com/transfer" method="POST">
  <input type="hidden" name="_csrf" value="random-token-here" />
  <input name="to" value="attacker" />
  <input name="amount" value="1000" />
  <button>Transfer</button>
</form>
*/

// Генерація CSRF токена
function generateCsrfToken() {
  return Array.from(crypto.getRandomValues(new Uint8Array(32)))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

// Додавання CSRF токена до запитів
async function secureFetch(url, options = {}) {
  const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
  
  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      'X-CSRF-Token': csrfToken,
    },
  });
}

console.log('\n=== ЗАХИСТ ВІД CSRF ===');

// 1. CSRF токени
// 2. SameSite cookies
/*
Set-Cookie: sessionId=abc123; SameSite=Strict
Set-Cookie: sessionId=abc123; SameSite=Lax
*/

// 3. Перевірка Referer/Origin headers
// 4. Double Submit Cookie pattern
// 5. Custom headers (AJAX requests)

// ==================== 3. SQL INJECTION ====================

console.log('\n=== SQL INJECTION ===');

// SQL Injection - впровадження SQL коду через input

// ❌ НЕБЕЗПЕЧНО - конкатенація SQL
/*
// Backend приклад (НЕ РОБІТЬ ТАК!)
const userId = req.params.id; // "1 OR 1=1"
const query = `SELECT * FROM users WHERE id = ${userId}`;
// Виконає: SELECT * FROM users WHERE id = 1 OR 1=1 (поверне всіх!)
*/

// ✅ БЕЗПЕЧНО - параметризовані запити
/*
// Backend з параметрами
const userId = req.params.id;
const query = 'SELECT * FROM users WHERE id = ?';
db.query(query, [userId]); // Безпечно - екранує параметри

// ORM (Sequelize, Prisma)
const user = await User.findByPk(userId); // Безпечно
*/

// Frontend валідація (не замінює backend валідацію!)
function validateUserId(id) {
  // Тільки цифри
  if (!/^\d+$/.test(id)) {
    throw new Error('Invalid user ID');
  }
  return parseInt(id, 10);
}

console.log('\n=== ЗАХИСТ ВІД SQL INJECTION ===');
console.log(`
1. ✅ Параметризовані запити (prepared statements)
2. ✅ ORM/Query Builders
3. ✅ Валідація та санітизація input
4. ✅ Принцип найменших привілеїв для DB користувача
5. ✅ Whitelist для динамічних частин запиту
6. ❌ Ніколи не конкатенуйте SQL напряму!
`);

// ==================== 4. OPEN REDIRECT ====================

console.log('\n=== OPEN REDIRECT ===');

// Open Redirect - перенаправлення на зовнішні небезпечні сайти

// ❌ НЕБЕЗПЕЧНО - redirect без перевірки
function dangerousRedirect() {
  const params = new URLSearchParams(window.location.search);
  const redirectUrl = params.get('redirect');
  window.location.href = redirectUrl; // може бути evil.com
}

// ✅ БЕЗПЕЧНО - whitelist доменів
function safeRedirect() {
  const params = new URLSearchParams(window.location.search);
  const redirectUrl = params.get('redirect');
  
  const allowedDomains = ['example.com', 'app.example.com'];
  
  try {
    const url = new URL(redirectUrl, window.location.origin);
    
    // Перевірка домену
    if (allowedDomains.includes(url.hostname)) {
      window.location.href = url.href;
    } else {
      console.error('Redirect blocked: untrusted domain');
      window.location.href = '/'; // default redirect
    }
  } catch (e) {
    console.error('Invalid URL');
    window.location.href = '/';
  }
}

// ✅ БЕЗПЕЧНО - тільки шлях, без домену
function safePathRedirect() {
  const params = new URLSearchParams(window.location.search);
  const path = params.get('redirect');
  
  // Тільки шлях в межах сайту
  if (path && path.startsWith('/') && !path.startsWith('//')) {
    window.location.pathname = path;
  } else {
    window.location.pathname = '/';
  }
}

// ==================== 5. AUTHENTICATION ISSUES ====================

console.log('\n=== ПРОБЛЕМИ АУТЕНТИФІКАЦІЇ ===');

// ❌ НЕБЕЗПЕЧНО - зберігання паролів в plain text
/*
const user = {
  username: 'john',
  password: 'password123' // НІКОЛИ!
};
*/

// ✅ БЕЗПЕЧНО - hash + salt (backend)
/*
const bcrypt = require('bcrypt');
const saltRounds = 10;
const hashedPassword = await bcrypt.hash(password, saltRounds);

// Перевірка
const isValid = await bcrypt.compare(inputPassword, hashedPassword);
*/

// ❌ НЕБЕЗПЕЧНО - зберігання токенів в localStorage (XSS вразливе)
function unsafeTokenStorage() {
  localStorage.setItem('token', 'jwt-token-here'); // XSS може вкрасти
}

// ✅ КРАЩЕ - HTTPOnly cookies (не доступні з JS)
/*
// Backend встановлює cookie
res.cookie('token', jwtToken, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
  maxAge: 3600000
});
*/

// ✅ АЛЬТЕРНАТИВА - sessionStorage (менш вразливий за localStorage)
function betterTokenStorage() {
  sessionStorage.setItem('token', 'jwt-token-here');
}

// Weak password checker
function isWeakPassword(password) {
  const weakPatterns = [
    /^password/i,
    /^123456/,
    /^qwerty/i,
    /^admin/i,
    /^letmein/i,
  ];
  
  if (password.length < 8) return true;
  if (!/[A-Z]/.test(password)) return true; // немає великих літер
  if (!/[a-z]/.test(password)) return true; // немає малих літер
  if (!/[0-9]/.test(password)) return true; // немає цифр
  if (!/[!@#$%^&*]/.test(password)) return true; // немає спецсимволів
  
  return weakPatterns.some(pattern => pattern.test(password));
}

console.log('Weak password?', isWeakPassword('password123')); // true
console.log('Strong password?', isWeakPassword('MyP@ssw0rd!')); // false

// ==================== 6. SENSITIVE DATA EXPOSURE ====================

console.log('\n=== ВИТІК ЧУТЛИВИХ ДАНИХ ===');

// ❌ НЕБЕЗПЕЧНО - API ключі в frontend коді
/*
const API_KEY = 'sk_live_1234567890abcdef'; // НІКОЛИ!
fetch(`https://api.service.com/data?key=${API_KEY}`);
*/

// ✅ БЕЗПЕЧНО - API ключі на backend
/*
// Frontend
fetch('/api/data'); // Проксі через власний backend

// Backend
app.get('/api/data', async (req, res) => {
  const response = await fetch('https://api.service.com/data', {
    headers: {
      'Authorization': `Bearer ${process.env.API_KEY}`
    }
  });
  res.json(await response.json());
});
*/

// ❌ НЕБЕЗПЕЧНО - логування чутливих даних
function dangerousLogging(user) {
  console.log('User logged in:', user); // може містити пароль, токен
}

// ✅ БЕЗПЕЧНО - фільтрація чутливих даних
function safeLogging(user) {
  const { password, token, ...safeData } = user;
  console.log('User logged in:', safeData);
}

// Маскування чутливих даних
function maskCreditCard(cardNumber) {
  // 1234567890123456 -> **** **** **** 3456
  return cardNumber.replace(/\d(?=\d{4})/g, '*');
}

function maskEmail(email) {
  // john.doe@example.com -> j***@example.com
  const [name, domain] = email.split('@');
  return `${name[0]}${'*'.repeat(name.length - 1)}@${domain}`;
}

console.log(maskCreditCard('1234567890123456'));
console.log(maskEmail('john.doe@example.com'));

// ==================== 7. BROKEN ACCESS CONTROL ====================

console.log('\n=== ПОРУШЕНИЙ КОНТРОЛЬ ДОСТУПУ ===');

// ❌ НЕБЕЗПЕЧНО - тільки frontend перевірка
/*
function DashboardPage() {
  const user = useUser();
  
  if (!user.isAdmin) {
    return <div>Access Denied</div>; // НЕ ДОСТАТНЬО!
  }
  
  // Користувач може обійти через DevTools
  return <AdminPanel />;
}
*/

// ✅ БЕЗПЕЧНО - backend перевірка
/*
// Frontend
function DashboardPage() {
  const { data, error } = useFetch('/api/admin/dashboard');
  
  if (error?.status === 403) {
    return <div>Access Denied</div>;
  }
  
  return <AdminPanel data={data} />;
}

// Backend
app.get('/api/admin/dashboard', requireAuth, requireAdmin, (req, res) => {
  if (!req.user.isAdmin) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  res.json({ data: 'admin data' });
});
*/

// IDOR (Insecure Direct Object Reference)
// ❌ НЕБЕЗПЕЧНО
/*
// GET /api/users/123/private-data
// Будь-хто може змінити 123 на інше ID!

app.get('/api/users/:id/private-data', (req, res) => {
  const data = db.getUserData(req.params.id); // НЕБЕЗПЕЧНО!
  res.json(data);
});
*/

// ✅ БЕЗПЕЧНО
/*
app.get('/api/users/:id/private-data', requireAuth, (req, res) => {
  // Перевірка, що користувач має право
  if (req.user.id !== parseInt(req.params.id) && !req.user.isAdmin) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  const data = db.getUserData(req.params.id);
  res.json(data);
});
*/

// ==================== 8. ІНШІ ВРАЗЛИВОСТІ ====================

console.log('\n=== CLICKJACKING ===');

// Clickjacking - invisible iframe поверх легітимної сторінки

// ✅ ЗАХИСТ - X-Frame-Options header
/*
X-Frame-Options: DENY
X-Frame-Options: SAMEORIGIN

// CSP
Content-Security-Policy: frame-ancestors 'none'
Content-Security-Policy: frame-ancestors 'self'
*/

// JavaScript захист (додатковий)
if (window.top !== window.self) {
  window.top.location = window.self.location;
}

console.log('\n=== MIME SNIFFING ===');

// ✅ ЗАХИСТ - X-Content-Type-Options
/*
X-Content-Type-Options: nosniff
*/

console.log('\n=== PROTOTYPE POLLUTION ===');

// ❌ НЕБЕЗПЕЧНО - мутація Object.prototype
function dangerousMerge(target, source) {
  for (let key in source) {
    target[key] = source[key]; // НЕБЕЗПЕЧНО!
  }
  return target;
}

const malicious = JSON.parse('{"__proto__": {"isAdmin": true}}');
// dangerousMerge({}, malicious);
// Тепер всі об'єкти мають isAdmin: true!

// ✅ БЕЗПЕЧНО
function safeMerge(target, source) {
  for (let key in source) {
    if (source.hasOwnProperty(key) && key !== '__proto__') {
      target[key] = source[key];
    }
  }
  return target;
}

// Або використовуйте Object.assign / spread
const safe = { ...target, ...source };

console.log('\n=== REGEX DOS (ReDoS) ===');

// ❌ НЕБЕЗПЕЧНО - катастрофічний backtracking
function vulnerableRegex(input) {
  const regex = /^(a+)+$/; // НЕБЕЗПЕЧНО!
  return regex.test(input);
  // Input: "aaaaaaaaaaaaaaaaaaaaaaaaaaab" - займе багато часу
}

// ✅ БЕЗПЕЧНО - простіші регулярні вирази
function safeRegex(input) {
  const regex = /^a+$/;
  return regex.test(input);
}

// Тайм-аут для regex (Node.js v16.6.0+)
/*
const regex = /^(a+)+$/;
const match = input.match(regex, { timeout: 100 }); // timeout в мс
*/

console.log('\n=== DEPENDENCY VULNERABILITIES ===');

// Перевірка вразливих залежностей
/*
npm audit
npm audit fix
npm audit fix --force

yarn audit
yarn upgrade

# Snyk
npx snyk test

# Dependabot (GitHub)
# Автоматично створює PR для оновлень
*/

// ==================== SECURITY HEADERS ====================

console.log('\n=== РЕКОМЕНДОВАНІ SECURITY HEADERS ===');
console.log(`
// Додайте ці headers на backend:

1. Content-Security-Policy
   Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'

2. X-Content-Type-Options
   X-Content-Type-Options: nosniff

3. X-Frame-Options
   X-Frame-Options: DENY

4. X-XSS-Protection
   X-XSS-Protection: 1; mode=block

5. Strict-Transport-Security (HSTS)
   Strict-Transport-Security: max-age=31536000; includeSubDomains

6. Referrer-Policy
   Referrer-Policy: no-referrer-when-downgrade

7. Permissions-Policy
   Permissions-Policy: geolocation=(), microphone=(), camera=()

8. Cache-Control (для чутливих даних)
   Cache-Control: no-store, no-cache, must-revalidate
`);

// Express.js приклад
/*
const helmet = require('helmet');
app.use(helmet());

// Або вручну
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});
*/

// ==================== BEST PRACTICES ====================

console.log('\n=== КРАЩІ ПРАКТИКИ БЕЗПЕКИ ===');
console.log(`
1. ВАЛІДАЦІЯ ДАНИХ
   ✅ Валідуйте на frontend і backend
   ✅ Whitelist (дозволені значення), не blacklist
   ✅ Використовуйте бібліотеки (Joi, Yup, Zod)

2. АУТЕНТИФІКАЦІЯ
   ✅ Використовуйте httpOnly cookies для токенів
   ✅ Implement CSRF protection
   ✅ Rate limiting для login endpoints
   ✅ MFA (Multi-Factor Authentication)
   ✅ Password strength requirements

3. АВТОРИЗАЦІЯ
   ✅ Перевіряйте права на backend
   ✅ Principle of least privilege
   ✅ Логуйте доступ до чутливих ресурсів

4. ДАНІ
   ✅ Шифруйте чутливі дані (HTTPS!)
   ✅ Hash паролів (bcrypt, Argon2)
   ✅ Не логуйте чутливі дані
   ✅ Secure session management

5. КОД
   ✅ Regular security audits
   ✅ Dependency scanning (npm audit)
   ✅ Code reviews
   ✅ Static analysis tools
   ✅ Penetration testing

6. ІНФРАСТРУКТУРА
   ✅ Keep dependencies updated
   ✅ Use environment variables
   ✅ Separate dev/staging/prod
   ✅ Regular backups
   ✅ Monitoring and alerting

7. FRONTEND
   ✅ Don't trust user input
   ✅ Sanitize HTML
   ✅ Validate URLs
   ✅ Use CSP headers
   ✅ Avoid eval() and new Function()

8. API
   ✅ Rate limiting
   ✅ Input validation
   ✅ Authentication & Authorization
   ✅ CORS configuration
   ✅ API versioning
`);

// ==================== ІНСТРУМЕНТИ БЕЗПЕКИ ====================

console.log('\n=== ІНСТРУМЕНТИ ===');
console.log(`
📦 Scanning:
- npm audit / yarn audit
- Snyk (https://snyk.io)
- OWASP Dependency-Check
- GitHub Dependabot

🔍 Testing:
- OWASP ZAP (Zed Attack Proxy)
- Burp Suite
- sqlmap (SQL injection testing)
- XSStrike (XSS testing)

🛡️ Libraries:
- DOMPurify (HTML sanitization)
- validator.js (input validation)
- helmet (security headers)
- express-rate-limit (rate limiting)
- csurf (CSRF protection)
- bcrypt / Argon2 (password hashing)

📚 Resources:
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- Security Headers: https://securityheaders.com/
- Mozilla Observatory: https://observatory.mozilla.org/
`);

console.log('\n=== EXAMPLE: Secure Form ===');

// Повний приклад безпечної форми
/*
import DOMPurify from 'dompurify';
import validator from 'validator';

function SecureForm() {
  const [formData, setFormData] = useState({ email: '', comment: '' });
  const [errors, setErrors] = useState({});
  const csrfToken = document.querySelector('meta[name="csrf-token"]').content;

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!validator.isEmail(formData.email)) {
      newErrors.email = 'Invalid email';
    }

    // Comment sanitization and validation
    const sanitizedComment = DOMPurify.sanitize(formData.comment);
    if (sanitizedComment.length < 10 || sanitizedComment.length > 500) {
      newErrors.comment = 'Comment must be 10-500 characters';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken,
        },
        body: JSON.stringify({
          email: formData.email,
          comment: DOMPurify.sanitize(formData.comment),
        }),
      });

      if (!response.ok) throw new Error('Failed to submit');

      // Success
      setFormData({ email: '', comment: '' });
    } catch (error) {
      console.error('Submission error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        placeholder="Email"
      />
      {errors.email && <span>{errors.email}</span>}

      <textarea
        value={formData.comment}
        onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
        placeholder="Comment"
        maxLength={500}
      />
      {errors.comment && <span>{errors.comment}</span>}

      <button type="submit">Submit</button>
    </form>
  );
}
*/

console.log('\n🔒 Безпека - це процес, не одноразова дія!');
console.log('Регулярно переглядайте та оновлюйте ваші практики безпеки.');
