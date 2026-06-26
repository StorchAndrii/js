// ============================================
// FLEXBOX - CSS FLEXIBLE BOX LAYOUT
// ============================================

/*
FLEXBOX - одновимірна модель компонування, яка дозволяє
організовувати елементи в рядках або стовпцях.

КОЛИ ВИКОРИСТОВУВАТИ:
✅ Одновимірні макети (рядок АБО стовпець)
✅ Вирівнювання елементів
✅ Розподіл простору між елементами
✅ Динамічний розмір елементів
✅ Адаптивні макети

НЕ ВИКОРИСТОВУВАТИ:
❌ Складні двовимірні сітки (використовуйте Grid)
❌ Коли потрібен точний контроль позицій
*/

// ═══════════════════════════════════════════════
// 1. ОСНОВИ FLEX КОНТЕЙНЕРА
// ═══════════════════════════════════════════════

/*
FLEX МОДЕЛЬ:

┌─────────────────────────────────────────────┐
│  Flex Container (батько)                     │
│  ┌────────┐ ┌────────┐ ┌────────┐           │
│  │ Item 1 │ │ Item 2 │ │ Item 3 │           │
│  │ (дитя) │ │ (дитя) │ │ (дитя) │           │
│  └────────┘ └────────┘ └────────┘           │
└─────────────────────────────────────────────┘

Main Axis (головна вісь) →
Cross Axis (перехресна вісь) ↓
*/

const HTML_EXAMPLE_1 = `
<!-- HTML -->
<div class="container">
    <div class="item">1</div>
    <div class="item">2</div>
    <div class="item">3</div>
</div>

<!-- CSS -->
<style>
.container {
    display: flex; /* Активує Flexbox */
    /* Всі діти стають flex items */
}

/* Альтернативно */
.container {
    display: inline-flex; /* Flex контейнер як inline елемент */
}
</style>
`;

// ═══════════════════════════════════════════════
// 2. FLEX-DIRECTION (НАПРЯМОК)
// ═══════════════════════════════════════════════

/*
flex-direction - визначає напрямок головної осі

ЗНАЧЕННЯ:
- row (за замовчуванням) - →  (зліва направо)
- row-reverse            - ←  (справа наліво)
- column                 - ↓  (зверху вниз)
- column-reverse         - ↑  (знизу вгору)
*/

const CSS_FLEX_DIRECTION = `
/* Row (за замовчуванням) */
.container {
    display: flex;
    flex-direction: row;
}
/* ┌────┬────┬────┐
   │ 1  │ 2  │ 3  │
   └────┴────┴────┘ */

/* Row-reverse */
.container {
    flex-direction: row-reverse;
}
/* ┌────┬────┬────┐
   │ 3  │ 2  │ 1  │
   └────┴────┴────┘ */

/* Column */
.container {
    flex-direction: column;
}
/* ┌────┐
   │ 1  │
   ├────┤
   │ 2  │
   ├────┤
   │ 3  │
   └────┘ */

/* Column-reverse */
.container {
    flex-direction: column-reverse;
}
/* ┌────┐
   │ 3  │
   ├────┤
   │ 2  │
   ├────┤
   │ 1  │
   └────┘ */
`;

// ═══════════════════════════════════════════════
// 3. JUSTIFY-CONTENT (ВИРІВНЮВАННЯ ПО ГОЛОВНІЙ ОСІ)
// ═══════════════════════════════════════════════

/*
justify-content - вирівнює елементи по ГОЛОВНІЙ осі (main axis)

ЗНАЧЕННЯ:
- flex-start     - на початку
- flex-end       - в кінці
- center         - по центру
- space-between  - рівномірно, крайні елементи по краях
- space-around   - рівномірно, з відступами навколо
- space-evenly   - рівномірно, однакові відступи
*/

const CSS_JUSTIFY_CONTENT = `
/* flex-start (за замовчуванням) */
.container {
    justify-content: flex-start;
}
/* ┌────┬────┬────┐               │
   │ 1  │ 2  │ 3  │               │
   └────┴────┴────┘               │ */

/* flex-end */
.container {
    justify-content: flex-end;
}
/* │               ┌────┬────┬────┐
   │               │ 1  │ 2  │ 3  │
   │               └────┴────┴────┘ */

/* center */
.container {
    justify-content: center;
}
/* │        ┌────┬────┬────┐       │
   │        │ 1  │ 2  │ 3  │       │
   │        └────┴────┴────┘       │ */

/* space-between */
.container {
    justify-content: space-between;
}
/* ┌────┐       ┌────┐       ┌────┐
   │ 1  │       │ 2  │       │ 3  │
   └────┘       └────┘       └────┘ */

/* space-around */
.container {
    justify-content: space-around;
}
/*   ┌────┐     ┌────┐     ┌────┐  
    │ 1  │     │ 2  │     │ 3  │  
    └────┘     └────┘     └────┘   */

/* space-evenly */
.container {
    justify-content: space-evenly;
}
/*    ┌────┐    ┌────┐    ┌────┐   
     │ 1  │    │ 2  │    │ 3  │   
     └────┘    └────┘    └────┘    */
`;

// ═══════════════════════════════════════════════
// 4. ALIGN-ITEMS (ВИРІВНЮВАННЯ ПО ПЕРЕХРЕСНІЙ ОСІ)
// ═══════════════════════════════════════════════

/*
align-items - вирівнює елементи по ПЕРЕХРЕСНІЙ осі (cross axis)

ЗНАЧЕННЯ:
- stretch        - розтягує (за замовчуванням)
- flex-start     - на початку
- flex-end       - в кінці
- center         - по центру
- baseline       - по базовій лінії тексту
*/

const CSS_ALIGN_ITEMS = `
/* stretch (за замовчуванням) */
.container {
    align-items: stretch;
    height: 200px;
}
/* ┌────────┬────────┬────────┐
   │        │        │        │
   │   1    │   2    │   3    │
   │        │        │        │
   └────────┴────────┴────────┘ */

/* flex-start */
.container {
    align-items: flex-start;
    height: 200px;
}
/* ┌────┬────┬────┐
   │ 1  │ 2  │ 3  │
   └────┴────┴────┘
   │              │             */

/* flex-end */
.container {
    align-items: flex-end;
    height: 200px;
}
/*
   │              │
   ┌────┬────┬────┐
   │ 1  │ 2  │ 3  │
   └────┴────┴────┘ */

/* center */
.container {
    align-items: center;
    height: 200px;
}
/*
   │              │
   ┌────┬────┬────┐
   │ 1  │ 2  │ 3  │
   └────┴────┴────┘
   │              │ */

/* baseline */
.container {
    align-items: baseline;
}
/* Вирівнює по базовій лінії тексту
   ┌────┐  ┌─────┐ ┌──────┐
   │Text│  │Text │ │Text  │
   └────┘  └─────┘ └──────┘
    ────────────────────────  ← baseline */
`;

// ═══════════════════════════════════════════════
// 5. FLEX-WRAP (ПЕРЕНЕСЕННЯ РЯДКІВ)
// ═══════════════════════════════════════════════

/*
flex-wrap - чи переносяться елементи на новий рядок

ЗНАЧЕННЯ:
- nowrap (за замовчуванням) - всі в одному рядку
- wrap                      - переносяться на новий рядок
- wrap-reverse              - переносяться в зворотньому порядку
*/

const CSS_FLEX_WRAP = `
/* nowrap (за замовчуванням) */
.container {
    flex-wrap: nowrap;
    width: 200px; /* Вузький контейнер */
}
/* Елементи стискаються, щоб вміститись
   ┌─┬─┬─┬─┬─┬─┬─┐
   │1│2│3│4│5│6│7│
   └─┴─┴─┴─┴─┴─┴─┘ */

/* wrap */
.container {
    flex-wrap: wrap;
    width: 200px;
}
/* ┌────┬────┬────┐
   │ 1  │ 2  │ 3  │
   ├────┼────┼────┤
   │ 4  │ 5  │ 6  │
   ├────┴────┴────┤
   │ 7  │
   └────┘          */

/* wrap-reverse */
.container {
    flex-wrap: wrap-reverse;
    width: 200px;
}
/* │ 7  │
   ├────┼────┼────┤
   │ 4  │ 5  │ 6  │
   ├────┼────┼────┤
   │ 1  │ 2  │ 3  │
   └────┴────┴────┘ */
`;

// ═══════════════════════════════════════════════
// 6. FLEX-FLOW (СКОРОЧЕННЯ)
// ═══════════════════════════════════════════════

/*
flex-flow - скорочена форма для flex-direction та flex-wrap
*/

const CSS_FLEX_FLOW = `
/* Окремо */
.container {
    flex-direction: row;
    flex-wrap: wrap;
}

/* Скорочена форма */
.container {
    flex-flow: row wrap;
}

/* Приклади */
.container {
    flex-flow: column nowrap;
}

.container {
    flex-flow: row-reverse wrap;
}
`;

// ═══════════════════════════════════════════════
// 7. ALIGN-CONTENT (ВИРІВНЮВАННЯ РЯДКІВ)
// ═══════════════════════════════════════════════

/*
align-content - вирівнює РЯДКИ (коли є flex-wrap)

ЗНАЧЕННЯ:
- stretch (за замовчуванням)
- flex-start, flex-end, center
- space-between, space-around, space-evenly

ВАЖЛИВО: Працює лише якщо є кілька рядків (flex-wrap: wrap)
*/

const CSS_ALIGN_CONTENT = `
.container {
    display: flex;
    flex-wrap: wrap;
    height: 400px;
    align-content: space-between;
}

/* ┌────┬────┬────┐
   │ 1  │ 2  │ 3  │
   └────┴────┴────┘
   
         SPACE
   
   ┌────┬────┬────┐
   │ 4  │ 5  │ 6  │
   └────┴────┴────┘ */

/* center */
.container {
    align-content: center;
}
/*
        SPACE
   ┌────┬────┬────┐
   │ 1  │ 2  │ 3  │
   ├────┼────┼────┤
   │ 4  │ 5  │ 6  │
   └────┴────┴────┘
        SPACE       */
`;

// ═══════════════════════════════════════════════
// 8. FLEX ITEMS ВЛАСТИВОСТІ
// ═══════════════════════════════════════════════

/*
Властивості для FLEX ITEMS (дітей контейнера)
*/

// --- ORDER (ПОРЯДОК) ---
const CSS_ORDER = `
/* order - змінює порядок елементів
   За замовчуванням: 0
   Менше значення = раніше в порядку */

.item-1 { order: 3; }  /* Буде третім */
.item-2 { order: 1; }  /* Буде першим */
.item-3 { order: 2; }  /* Буде другим */

/* Результат: 2, 3, 1 */

/* ┌────┬────┬────┐
   │ 2  │ 3  │ 1  │
   └────┴────┴────┘ */
`;

// --- FLEX-GROW (ЗРОСТАННЯ) ---
const CSS_FLEX_GROW = `
/* flex-grow - як розподіляється ВІЛЬНИЙ простір
   За замовчуванням: 0 (не зростає) */

.item-1 { flex-grow: 1; }
.item-2 { flex-grow: 1; }
.item-3 { flex-grow: 2; }

/* Item 3 отримає вдвічі більше вільного простору
   ┌──────┬──────┬────────────┐
   │  1   │  2   │     3      │
   └──────┴──────┴────────────┘
    25%    25%       50%        */

/* Приклад: рівномірний розподіл */
.item {
    flex-grow: 1; /* Всі елементи однакової ширини */
}
`;

// --- FLEX-SHRINK (СТИСНЕННЯ) ---
const CSS_FLEX_SHRINK = `
/* flex-shrink - як елементи стискаються при нестачі місця
   За замовчуванням: 1 (може стиснутись) */

.item-1 { flex-shrink: 1; }
.item-2 { flex-shrink: 1; }
.item-3 { flex-shrink: 2; } /* Стискається вдвічі більше */

/* Не дозволити стиснення */
.item {
    flex-shrink: 0;
}
`;

// --- FLEX-BASIS (БАЗОВИЙ РОЗМІР) ---
const CSS_FLEX_BASIS = `
/* flex-basis - початковий розмір елемента
   За замовчуванням: auto */

.item {
    flex-basis: 200px;  /* Початкова ширина 200px */
}

.item {
    flex-basis: 50%;    /* 50% від контейнера */
}

.item {
    flex-basis: auto;   /* Розмір контенту */
}

.item {
    flex-basis: 0;      /* Без базового розміру */
}

/* ПРІОРИТЕТ РОЗМІРІВ:
   flex-basis > width/height
   
   Якщо є flex-basis, width/height ігнорується! */
`;

// --- FLEX (СКОРОЧЕННЯ) ---
const CSS_FLEX = `
/* flex - скорочена форма для flex-grow, flex-shrink, flex-basis */

.item {
    /* flex: grow shrink basis */
    flex: 1 1 200px;
}

/* Типові значення */
.item {
    flex: 1;           /* flex: 1 1 0% */
    /* Елемент зростає і стискається */
}

.item {
    flex: auto;        /* flex: 1 1 auto */
    /* Базовий розмір = розмір контенту */
}

.item {
    flex: none;        /* flex: 0 0 auto */
    /* Не зростає і не стискається */
}

.item {
    flex: 0 1 auto;    /* За замовчуванням */
}

/* Приклади використання */

/* Рівномірний розподіл */
.item {
    flex: 1;
}

/* Фіксована ширина */
.item {
    flex: 0 0 200px;
    /* або */
    flex: none;
    width: 200px;
}

/* Sidebar + Content */
.sidebar {
    flex: 0 0 250px;  /* Фіксована ширина 250px */
}

.content {
    flex: 1;          /* Займає весь вільний простір */
}
`;

// --- ALIGN-SELF (ІНДИВІДУАЛЬНЕ ВИРІВНЮВАННЯ) ---
const CSS_ALIGN_SELF = `
/* align-self - перевизначає align-items для окремого елемента

ЗНАЧЕННЯ:
- auto (за замовчуванням) - наслідує align-items
- flex-start
- flex-end
- center
- baseline
- stretch
*/

.container {
    align-items: flex-start; /* Для всіх */
}

.item-3 {
    align-self: flex-end; /* Тільки для цього елемента */
}

/* ┌────┐┌────┐
   │ 1  ││ 2  │
   └────┘└────┘
   │            │
   │      ┌────┐│
   │      │ 3  ││
   │      └────┘│ */
`;

// ═══════════════════════════════════════════════
// 9. ПРАКТИЧНІ ПРИКЛАДИ
// ═══════════════════════════════════════════════

// --- ЦЕНТРУВАННЯ ЕЛЕМЕНТА ---
const EXAMPLE_CENTERING = `
/* ЦЕНТРУВАННЯ (ГОРИЗОНТАЛЬНО ТА ВЕРТИКАЛЬНО) */

.container {
    display: flex;
    justify-content: center;  /* Горизонтально */
    align-items: center;      /* Вертикально */
    height: 100vh;
}

/* АБО скорочено */
.container {
    display: flex;
    place-items: center;      /* align-items + justify-items */
    place-content: center;    /* align-content + justify-content */
    height: 100vh;
}
`;

// --- НАВІГАЦІЯ ---
const EXAMPLE_NAVIGATION = `
<!-- HTML -->
<nav class="navbar">
    <div class="logo">Logo</div>
    <ul class="nav-links">
        <li><a href="/">Головна</a></li>
        <li><a href="/about">Про нас</a></li>
        <li><a href="/contact">Контакти</a></li>
    </ul>
    <button class="login">Вхід</button>
</nav>

<!-- CSS -->
<style>
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background: #333;
}

.nav-links {
    display: flex;
    gap: 2rem;
    list-style: none;
}

/* ┌──────┬───────────────────────────┬───────┐
   │ Logo │  Home  About  Contact    │ Login │
   └──────┴───────────────────────────┴───────┘ */
</style>
`;

// --- КАРТКИ ---
const EXAMPLE_CARDS = `
<!-- HTML -->
<div class="cards">
    <div class="card">Card 1</div>
    <div class="card">Card 2</div>
    <div class="card">Card 3</div>
    <div class="card">Card 4</div>
</div>

<!-- CSS -->
<style>
.cards {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
}

.card {
    flex: 1 1 300px;  /* Мінімум 300px, потім зростає */
    padding: 2rem;
    background: #f5f5f5;
    border-radius: 8px;
}

/* На широкому екрані: 3 картки в рядок
   ┌─────────┬─────────┬─────────┐
   │ Card 1  │ Card 2  │ Card 3  │
   └─────────┴─────────┴─────────┘
   ┌─────────┐
   │ Card 4  │
   └─────────┘
   
   На вузькому: 1 картка
   ┌─────────┐
   │ Card 1  │
   ├─────────┤
   │ Card 2  │
   ├─────────┤
   │ Card 3  │
   └─────────┘ */
</style>
`;

// --- HOLY GRAIL LAYOUT ---
const EXAMPLE_HOLY_GRAIL = `
<!-- Holy Grail Layout -->
<div class="layout">
    <header class="header">Header</header>
    <div class="content">
        <aside class="sidebar">Sidebar</aside>
        <main class="main">Main Content</main>
        <aside class="ads">Ads</aside>
    </div>
    <footer class="footer">Footer</footer>
</div>

<style>
.layout {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.header, .footer {
    flex: 0 0 auto;  /* Фіксовані */
    padding: 1rem;
    background: #333;
    color: white;
}

.content {
    display: flex;
    flex: 1;  /* Займає весь вільний простір */
}

.sidebar {
    flex: 0 0 200px;  /* Фіксована ширина 200px */
    background: #f5f5f5;
}

.main {
    flex: 1;  /* Займає весь вільний простір */
    padding: 2rem;
}

.ads {
    flex: 0 0 150px;  /* Фіксована ширина 150px */
    background: #f5f5f5;
}

/* ┌────────────────────────────────┐
   │           Header               │
   ├─────────┬──────────────┬───────┤
   │         │              │       │
   │ Sidebar │     Main     │  Ads  │
   │  200px  │   (flexible) │ 150px │
   │         │              │       │
   ├─────────┴──────────────┴───────┤
   │           Footer               │
   └────────────────────────────────┘ */

/* Адаптивність */
@media (max-width: 768px) {
    .content {
        flex-direction: column;
    }
    
    .sidebar, .ads {
        flex: 0 0 auto;
    }
}
</style>
`;

// --- ФОРМА ---
const EXAMPLE_FORM = `
<!-- Форма з лейблами зліва -->
<form class="form">
    <div class="form-row">
        <label>Ім'я:</label>
        <input type="text" />
    </div>
    <div class="form-row">
        <label>Email:</label>
        <input type="email" />
    </div>
    <div class="form-row">
        <label></label>
        <button type="submit">Надіслати</button>
    </div>
</form>

<style>
.form {
    max-width: 500px;
}

.form-row {
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
}

.form-row label {
    flex: 0 0 100px;  /* Фіксована ширина лейбла */
    margin-right: 1rem;
}

.form-row input,
.form-row button {
    flex: 1;  /* Input займає весь простір */
}

/* ┌────────┬──────────────────────┐
   │ Ім'я:  │ [_______________]    │
   ├────────┼──────────────────────┤
   │ Email: │ [_______________]    │
   ├────────┼──────────────────────┤
   │        │ [ Надіслати ]        │
   └────────┴──────────────────────┘ */
</style>
`;

// --- МЕДІА ОБ'ЄКТ ---
const EXAMPLE_MEDIA_OBJECT = `
<!-- Media Object Pattern -->
<div class="media">
    <img src="avatar.jpg" alt="Avatar" class="media-image">
    <div class="media-content">
        <h3>Олег Іванов</h3>
        <p>Frontend Developer</p>
    </div>
</div>

<style>
.media {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
}

.media-image {
    flex: 0 0 60px;  /* Фіксований розмір 60px */
    width: 60px;
    height: 60px;
    border-radius: 50%;
}

.media-content {
    flex: 1;  /* Займає весь вільний простір */
}

/* ┌────┐  ┌──────────────────┐
   │    │  │ Олег Іванов      │
   │ 👤 │  │ Frontend Dev     │
   │    │  └──────────────────┘
   └────┘                        */
</style>
`;

// ═══════════════════════════════════════════════
// 10. GAP (ВІДСТУПИ МІЖ ЕЛЕМЕНТАМИ)
// ═══════════════════════════════════════════════

const CSS_GAP = `
/* gap - відступи між flex items (сучасний спосіб) */

.container {
    display: flex;
    gap: 1rem;  /* 16px між всіма елементами */
}

/* Різні відступи по осях */
.container {
    gap: 1rem 2rem;  /* row-gap column-gap */
}

/* Окремо */
.container {
    row-gap: 1rem;
    column-gap: 2rem;
}

/* ДО gap використовували margin (старий спосіб) */
.item {
    margin-right: 1rem;
}

.item:last-child {
    margin-right: 0;
}

/* gap набагато зручніше! */
`;

// ═══════════════════════════════════════════════
// 11. АДАПТИВНІСТЬ З FLEXBOX
// ═══════════════════════════════════════════════

const EXAMPLE_RESPONSIVE = `
/* Адаптивна сітка */
.container {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
}

.item {
    flex: 1 1 300px;  /* Базова ширина 300px */
}

/* Десктоп (4 колонки) */
@media (min-width: 1200px) {
    .item {
        flex: 1 1 calc(25% - 1rem);
    }
}

/* Планшет (2 колонки) */
@media (min-width: 768px) and (max-width: 1199px) {
    .item {
        flex: 1 1 calc(50% - 1rem);
    }
}

/* Мобільний (1 колонка) */
@media (max-width: 767px) {
    .item {
        flex: 1 1 100%;
    }
}

/* Напрямок залежно від екрану */
.container {
    flex-direction: row;
}

@media (max-width: 768px) {
    .container {
        flex-direction: column;
    }
}
`;

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│                      FLEXBOX ВЛАСТИВОСТІ                       │
└────────────────────────────────────────────────────────────────┘

КОНТЕЙНЕР (батько):
├─ display: flex | inline-flex
├─ flex-direction: row | row-reverse | column | column-reverse
├─ flex-wrap: nowrap | wrap | wrap-reverse
├─ flex-flow: <direction> <wrap>
├─ justify-content: flex-start | flex-end | center | space-between | space-around | space-evenly
├─ align-items: stretch | flex-start | flex-end | center | baseline
├─ align-content: stretch | flex-start | flex-end | center | space-between | space-around | space-evenly
└─ gap: <row-gap> <column-gap>

ITEMS (діти):
├─ order: <number>
├─ flex-grow: <number>
├─ flex-shrink: <number>
├─ flex-basis: <length> | auto
├─ flex: <grow> <shrink> <basis>
└─ align-self: auto | flex-start | flex-end | center | baseline | stretch

ОСНОВНІ ОСІ:
┌──────────────────────────────────────┐
│  ← Main Axis (justify-content) →    │
│  ↑                                   │
│  Cross Axis (align-items)            │
│  ↓                                   │
└──────────────────────────────────────┘

ТИПОВІ КОМБІНАЦІЇ:

Центрування:
.center {
    display: flex;
    justify-content: center;
    align-items: center;
}

Рівномірний розподіл:
.equal {
    display: flex;
}
.equal > * {
    flex: 1;
}

Sidebar + Content:
.layout {
    display: flex;
}
.sidebar {
    flex: 0 0 250px;
}
.content {
    flex: 1;
}

Адаптивна сітка:
.grid {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
}
.grid > * {
    flex: 1 1 300px;
}

КОЛИ ВИКОРИСТОВУВАТИ:
✅ Навігаційні меню
✅ Картки в рядок
✅ Форми
✅ Центрування
✅ Розподіл простору
✅ Адаптивні макети

FLEXBOX vs GRID:
┌────────────────────────────────────────┐
│ Flexbox        │ Grid                  │
├────────────────┼───────────────────────┤
│ 1D (рядок/стовп│ 2D (рядки + стовпці) │
│ Content first  │ Layout first          │
│ Гнучкий        │ Структурований        │
│ Для компонентів│ Для сторінок          │
└────────────────┴───────────────────────┘

БРАУЗЕРНА ПІДТРИМКА:
✅ 98%+ всіх браузерів
✅ IE11 (з префіксами -ms-)
✅ Gap - 94% (крім IE11)

BEST PRACTICES:
✅ Використовуйте gap замість margin
✅ flex: 1 для рівномірного розподілу
✅ min-width: 0 для довгого тексту
✅ flex-wrap для адаптивності
✅ Комбінуйте з Grid для складних макетів

АНТИПАТЕРНИ:
❌ Не використовуйте для складних сіток
❌ Не зловживайте !important
❌ Не фіксуйте розміри без потреби
❌ Не забувайте про flex-shrink
*/

console.log('--- FLEXBOX COMPLETE ---');
