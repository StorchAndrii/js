// ============================================
// SINGLETON PATTERN (ПАТЕРН ОДИНАК)
// ============================================

/*
SINGLETON - це породжувальний патерн проєктування,
який гарантує, що у класу буде лише один екземпляр,
і надає глобальну точку доступу до нього.

ПРОСТОЮ МОВОЮ:
Ми не дозволяємо створити багато однакових об'єктів,
якщо за логікою програми потрібен лише один.

ПРИКЛАДИ З РЕАЛЬНИХ ПРОЄКТІВ:
1. Конфігурація застосунку
2. Логер
3. Підключення до бази даних
4. Кеш
5. Глобальний state manager
*/

// ═══════════════════════════════════════════════
// 1. НАВІЩО ПОТРІБЕН SINGLETON
// ═══════════════════════════════════════════════

console.log('--- SINGLETON: НАВІЩО ---');

/*
Уявімо, що застосунок кожного разу створює новий об'єкт конфігурації.
Тоді різні частини системи можуть працювати з різними налаштуваннями.

Singleton вирішує цю проблему:
✅ один спільний екземпляр
✅ єдине джерело правди
✅ контрольований доступ

Але важливо:
Singleton - не "чарівна паличка".
Він легко перетворюється на глобальний стан і ускладнює тести.
*/

// ═══════════════════════════════════════════════
// 2. ПРОСТИЙ ПРИКЛАД БЕЗ SINGLETON
// ═══════════════════════════════════════════════

console.log('--- БЕЗ SINGLETON ---');

class AppSettingsWithoutSingleton {
    constructor(theme) {
        this.theme = theme;
    }
}

const settingsA = new AppSettingsWithoutSingleton('dark');
const settingsB = new AppSettingsWithoutSingleton('light');

console.log(settingsA.theme); // "dark"
console.log(settingsB.theme); // "light"
console.log(settingsA === settingsB); // false

/*
Проблема:
Ми створили два різні об'єкти налаштувань.
Для конфігурації застосунку це часто небажано.
*/

// ═══════════════════════════════════════════════
// 3. КЛАСИЧНИЙ SINGLETON НА КЛАСІ
// ═══════════════════════════════════════════════

console.log('--- CLASS SINGLETON ---');

class AppSettings {
    static instance = null;

    constructor(theme, language) {
        if (AppSettings.instance) {
            return AppSettings.instance;
        }

        this.theme = theme;
        this.language = language;
        this.createdAt = new Date().toISOString();

        AppSettings.instance = this;
    }

    updateTheme(theme) {
        this.theme = theme;
    }

    getInfo() {
        return `Theme: ${this.theme}, language: ${this.language}`;
    }

    static getInstance(theme = 'light', language = 'uk') {
        if (!AppSettings.instance) {
            AppSettings.instance = new AppSettings(theme, language);
        }

        return AppSettings.instance;
    }
}

const appConfig1 = AppSettings.getInstance('dark', 'uk');
const appConfig2 = AppSettings.getInstance('light', 'en');

console.log(appConfig1.getInfo()); // Theme: dark, language: uk
console.log(appConfig2.getInfo()); // Theme: dark, language: uk
console.log(appConfig1 === appConfig2); // true

appConfig2.updateTheme('solarized');

console.log(appConfig1.theme); // "solarized"
console.log(appConfig2.theme); // "solarized"

/*
ЩО ВІДБУЛОСЯ:
1. Перший виклик створив екземпляр
2. Другий виклик не створив новий об'єкт
3. Обидві змінні посилаються на один і той самий екземпляр
*/

// ═══════════════════════════════════════════════
// 4. SINGLETON ДЛЯ ЛОГЕРА
// ═══════════════════════════════════════════════

console.log('--- SINGLETON LOGGER ---');

class Logger {
    static instance = null;

    constructor() {
        if (Logger.instance) {
            return Logger.instance;
        }

        this.logs = [];
        Logger.instance = this;
    }

    static getInstance() {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }

        return Logger.instance;
    }

    log(message) {
        const entry = `[${new Date().toLocaleTimeString()}] ${message}`;
        this.logs.push(entry);
        console.log(entry);
    }

    getLogs() {
        return [...this.logs];
    }
}

const logger1 = Logger.getInstance();
const logger2 = Logger.getInstance();

logger1.log('Застосунок запущено');
logger2.log('Користувач авторизувався');

console.log(logger1 === logger2); // true
console.log(logger1.getLogs());

/*
Тут Singleton логічний:
усі модулі програми пишуть у спільний логер,
а не створюють власні незалежні списки логів.
*/

// ═══════════════════════════════════════════════
// 5. SINGLETON ЧЕРЕЗ МОДУЛЬ
// ═══════════════════════════════════════════════

console.log('--- MODULE SINGLETON ---');

/*
У JavaScript модулі часто вже поводяться як Singleton.
Якщо ви експортуєте об'єкт з модуля, він зазвичай створюється один раз,
а потім повторно використовується імпортерами.

Ідея виглядає так:

// config.js
// export const config = { apiUrl: 'https://api.example.com' };

// user-service.js
// import { config } from './config.js';

// order-service.js
// import { config } from './config.js';

Обидва модулі отримають той самий об'єкт config.
*/

const cacheSingleton = (() => {
    const cache = new Map();

    return {
        set(key, value) {
            cache.set(key, value);
        },
        get(key) {
            return cache.get(key);
        },
        has(key) {
            return cache.has(key);
        },
        size() {
            return cache.size;
        }
    };
})();

cacheSingleton.set('user:1', { id: 1, name: 'Олег' });
cacheSingleton.set('user:2', { id: 2, name: 'Марія' });

console.log(cacheSingleton.get('user:1'));
console.log(cacheSingleton.size()); // 2

// ═══════════════════════════════════════════════
// 6. ПЕРЕВАГИ ТА НЕДОЛІКИ
// ═══════════════════════════════════════════════

console.log('--- ПЛЮСИ ТА МІНУСИ ---');

/*
ПЕРЕВАГИ:
✅ Контроль над єдиним екземпляром
✅ Менше дублювання ресурсів
✅ Зручна глобальна точка доступу
✅ Добре підходить для логера, конфігу, кешу

НЕДОЛІКИ:
❌ Глобальний стан ускладнює тестування
❌ Сильне зв'язування між модулями
❌ Важче контролювати залежності
❌ Може маскувати погану архітектуру
*/

// ═══════════════════════════════════════════════
// 7. КОЛИ ВИКОРИСТОВУВАТИ
// ═══════════════════════════════════════════════

/*
ВИКОРИСТОВУЙ, КОЛИ:
1. Справді потрібен лише один екземпляр
2. Спільний ресурс має бути узгодженим
3. Створення об'єкта дороге або небажано дублювати

НЕ ВИКОРИСТОВУЙ, КОЛИ:
1. Можна просто передати залежність параметром
2. Потрібно легко тестувати та мокати компонент
3. Об'єкт не є глобально унікальним за природою
*/

// ═══════════════════════════════════════════════
// 8. ВИСНОВОК
// ═══════════════════════════════════════════════

/*
Singleton - корисний патерн, але тільки там, де він справді потрібен.

Головна ідея:
один клас -> один екземпляр -> одна точка доступу.

У JavaScript часто достатньо:
1. одного експортованого об'єкта з модуля
2. або класу зі статичним getInstance()

Найчастіше помилка не в тому, що Singleton написаний неправильно,
а в тому, що його застосували там, де краще підійшли б модулі
або явне передавання залежностей.
*/