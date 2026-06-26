// ==================== БЕЗПЕЧНІ КОНФІГУРАЦІЇ ====================

// Приклади безпечних налаштувань для популярних фреймворків та інструментів

// ==================== REACT SECURITY ====================

console.log('=== REACT SECURITY BEST PRACTICES ===');

/*
// 1. Уникайте dangerouslySetInnerHTML
// ❌ НЕБЕЗПЕЧНО
function UnsafeComponent({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

// ✅ БЕЗПЕЧНО - використовуйте DOMPurify
import DOMPurify from 'dompurify';

function SafeComponent({ html }) {
  const sanitizedHtml = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p'],
    ALLOWED_ATTR: ['href'],
  });
  
  return <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />;
}

// 2. Безпечні посилання
// ❌ НЕБЕЗПЕЧНО
function UnsafeLink({ url }) {
  return <a href={url} target="_blank">Link</a>;
}

// ✅ БЕЗПЕЧНО
function SafeLink({ url }) {
  const isValidUrl = (url) => {
    try {
      const parsed = new URL(url);
      return ['http:', 'https:'].includes(parsed.protocol);
    } catch {
      return false;
    }
  };

  if (!isValidUrl(url)) {
    return <span>Invalid link</span>;
  }

  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer" // Важливо для безпеки!
    >
      Link
    </a>
  );
}

// 3. Безпечні форми
function SecureLoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const csrfToken = useCSRFToken(); // custom hook

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Валідація
    if (!isValidEmail(email)) {
      showError('Invalid email');
      return;
    }

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken,
        },
        credentials: 'include', // для cookies
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();
      // Redirect або оновити стан
    } catch (error) {
      showError('Login failed. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
        required
      />
      <button type="submit">Login</button>
    </form>
  );
}

// 4. Безпечне збереження токенів
// ❌ НЕБЕЗПЕЧНО
localStorage.setItem('token', token); // XSS вразливе!

// ✅ КРАЩЕ - використовуйте httpOnly cookies (backend)
// Або якщо необхідно - sessionStorage
sessionStorage.setItem('token', token);

// 5. Захист від XSS в dynamic imports
// ❌ НЕБЕЗПЕЧНО
const Component = React.lazy(() => import(`./${userInput}`));

// ✅ БЕЗПЕЧНО
const allowedComponents = ['Dashboard', 'Profile', 'Settings'];
const componentName = allowedComponents.includes(userInput) ? userInput : 'Dashboard';
const Component = React.lazy(() => import(`./${componentName}`));

// 6. Content Security Policy
// Додайте в public/index.html:
<meta 
  http-equiv="Content-Security-Policy" 
  content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://api.yourdomain.com"
>
*/

// ==================== EXPRESS.JS SECURITY ====================

console.log('\n=== EXPRESS.JS SECURITY ===');

/*
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const csrf = require('csurf');

const app = express();

// 1. Security Headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https://api.yourdomain.com"],
      fontSrc: ["'self'"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },
  hsts: {
    maxAge: 31536000, // 1 рік
    includeSubDomains: true,
    preload: true,
  },
}));

// 2. Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 хвилин
  max: 100, // ліміт 100 запитів
  message: 'Too many requests from this IP',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Строгіший ліміт для login
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true,
});

app.use('/api/login', loginLimiter);

// 3. Body Parsing з лімітами
app.use(express.json({ limit: '10kb' })); // обмежити розмір
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// 4. Data Sanitization
// NoSQL injection
app.use(mongoSanitize());

// XSS
app.use(xss());

// 5. HTTP Parameter Pollution
app.use(hpp({
  whitelist: ['sort', 'fields'], // дозволені дублікати
}));

// 6. CORS
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? 'https://yourdomain.com'
    : 'http://localhost:3000',
  credentials: true, // дозволити cookies
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

// 7. CSRF Protection
const csrfProtection = csrf({ 
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  }
});

app.use(csrfProtection);

// Endpoint для отримання CSRF токена
app.get('/api/csrf-token', (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// 8. Secure Session
const session = require('express-session');
const MongoStore = require('connect-mongo');

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ 
    mongoUrl: process.env.MONGODB_URI,
    touchAfter: 24 * 3600, // lazy update
  }),
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 1000 * 60 * 60 * 24, // 24 години
  },
}));

// 9. Input Validation
const { body, validationResult } = require('express-validator');

app.post('/api/register',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/),
    body('username').trim().isLength({ min: 3, max: 20 }).matches(/^[a-zA-Z0-9_]+$/),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    // Proceed with registration
  }
);

// 10. SQL Injection Protection (якщо використовуєте SQL)
const mysql = require('mysql2/promise');

// ✅ БЕЗПЕЧНО - параметризовані запити
app.get('/api/users/:id', async (req, res) => {
  const connection = await mysql.createConnection({...});
  const [rows] = await connection.execute(
    'SELECT * FROM users WHERE id = ?',
    [req.params.id]
  );
  res.json(rows);
});

// 11. Error Handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  // Не показувати деталі помилки в production
  const message = process.env.NODE_ENV === 'production'
    ? 'Something went wrong'
    : err.message;
  
  res.status(err.status || 500).json({
    error: message,
    // stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
});

// 12. Security Best Practices
// Приховати Express
app.disable('x-powered-by');

// Trust proxy (якщо за reverse proxy)
if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

// 13. File Upload Security
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');

const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    // Безпечне ім'я файлу
    const uniqueName = crypto.randomBytes(16).toString('hex');
    const ext = path.extname(file.originalname);
    cb(null, uniqueName + ext);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  },
});

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  
  res.json({ filename: req.file.filename });
});
*/

// ==================== NEXT.JS SECURITY ====================

console.log('\n=== NEXT.JS SECURITY ===');

/*
// next.config.js
module.exports = {
  // Security Headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          {
            key: 'Content-Security-Policy',
            value: `
              default-src 'self';
              script-src 'self';
              style-src 'self' 'unsafe-inline';
              img-src 'self' data: https:;
              font-src 'self';
              connect-src 'self' https://api.yourdomain.com;
              frame-ancestors 'none';
            `.replace(/\s{2,}/g, ' ').trim()
          }
        ],
      },
    ];
  },
};

// API Route Security
// pages/api/secure-endpoint.js
import rateLimit from 'express-rate-limit';
import slowDown from 'express-slow-down';

// Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

// Speed limiter
const speedLimiter = slowDown({
  windowMs: 15 * 60 * 1000,
  delayAfter: 50,
  delayMs: 500,
});

export default function handler(req, res) {
  // Apply middleware
  limiter(req, res, () => {
    speedLimiter(req, res, () => {
      // Your handler logic
      res.status(200).json({ message: 'Success' });
    });
  });
}

// Environment Variables Security
// .env.local (НЕ комітити в git!)
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
DATABASE_URL=postgresql://...
SECRET_KEY=your-secret-key

// Використання
export default function Page() {
  // ✅ БЕЗПЕЧНО - NEXT_PUBLIC_ доступний на frontend
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  
  return <div>API: {apiUrl}</div>;
}

// API route
export default function handler(req, res) {
  // ✅ БЕЗПЕЧНО - доступний тільки на backend
  const dbUrl = process.env.DATABASE_URL;
  // Use dbUrl...
}
*/

// ==================== VITE SECURITY ====================

console.log('\n=== VITE SECURITY ===');

/*
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  
  server: {
    // HTTPS в development
    https: true,
    
    // CORS
    cors: {
      origin: 'http://localhost:3000',
      credentials: true,
    },
    
    // Proxy для API
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  
  build: {
    // Source maps тільки в dev
    sourcemap: process.env.NODE_ENV !== 'production',
    
    // Minify
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // видалити console.log в production
        drop_debugger: true,
      },
    },
  },
  
  // Environment variables
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
  },
});

// .env файли
// .env.local (git ignore!)
VITE_API_URL=https://api.yourdomain.com

// Використання
const apiUrl = import.meta.env.VITE_API_URL; // тільки VITE_ префікс доступний
*/

// ==================== NGINX SECURITY ====================

console.log('\n=== NGINX SECURITY CONFIG ===');

/*
# /etc/nginx/nginx.conf або /etc/nginx/sites-available/yourdomain

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    # SSL Configuration
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;
    
    # CSP
    add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';" always;

    # Hide Nginx version
    server_tokens off;

    # Rate Limiting
    limit_req_zone $binary_remote_addr zone=general:10m rate=10r/s;
    limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;
    
    location / {
        limit_req zone=general burst=20 nodelay;
        root /var/www/html;
        try_files $uri $uri/ /index.html;
    }

    location /api/login {
        limit_req zone=login burst=5 nodelay;
        proxy_pass http://backend;
    }

    location /api/ {
        # Proxy to backend
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        
        # Security
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Блокувати доступ до прихованих файлів
    location ~ /\. {
        deny all;
        access_log off;
        log_not_found off;
    }

    # Блокувати виконання PHP в uploads
    location /uploads {
        location ~ \.php$ {
            deny all;
        }
    }
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}
*/

// ==================== PACKAGE.JSON SCRIPTS ====================

console.log('\n=== SECURITY NPM SCRIPTS ===');

/*
{
  "scripts": {
    "audit": "npm audit",
    "audit:fix": "npm audit fix",
    "audit:check": "npm audit --production",
    "snyk": "snyk test",
    "snyk:monitor": "snyk monitor",
    "outdated": "npm outdated",
    "update": "npm update",
    "check-updates": "npx npm-check-updates",
    "security": "npm run audit && npm run snyk",
    "precommit": "npm run audit && npm run lint && npm run test"
  },
  "devDependencies": {
    "snyk": "^1.x.x",
    "npm-check-updates": "^16.x.x"
  }
}
*/

// ==================== .ENV EXAMPLE ====================

console.log('\n=== ENVIRONMENT VARIABLES ===');

/*
# .env.example (комітити в git як приклад)
# .env (НЕ комітити!)

# Application
NODE_ENV=production
PORT=3000
APP_URL=https://yourdomain.com

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/dbname

# Session
SESSION_SECRET=your-random-secret-here-min-32-chars

# JWT
JWT_SECRET=your-jwt-secret-here
JWT_EXPIRATION=24h

# API Keys (НЕ використовуйте на frontend!)
STRIPE_SECRET_KEY=sk_live_...
SENDGRID_API_KEY=SG....

# CORS
ALLOWED_ORIGINS=https://yourdomain.com,https://app.yourdomain.com

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Generating secrets:
# node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
*/

// ==================== GITIGNORE ====================

console.log('\n=== .GITIGNORE SECURITY ===');

/*
# .gitignore

# Environment variables
.env
.env.local
.env.production
.env.*.local

# Secrets
secrets/
*.pem
*.key
*.cert
*.crt

# API Keys
api-keys.json
credentials.json

# Logs
logs/
*.log
npm-debug.log*

# Build outputs
dist/
build/
.next/

# Dependencies
node_modules/

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/

# Config files з секретами
config/production.js
database.json
*/

console.log('\n✅ Конфігурації готові!');
console.log('Адаптуйте під свій проект та потреби.');
