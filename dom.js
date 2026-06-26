// ============================================
// DOM (Document Object Model) - ДЕРЕВО ДОКУМЕНТА
// ============================================

/*
DOM - це програмний інтерфейс для HTML/XML документів.
Представляє документ як дерево об'єктів, які можна змінювати
за допомогою JavaScript.

КЛЮЧОВІ ПОНЯТТЯ:
✅ Document - кореневий об'єкт
✅ Nodes (вузли) - елементи, текст, коментарі
✅ Elements - HTML теги
✅ Tree Structure - деревоподібна структура
✅ DOM API - методи для роботи з документом
*/

// ═══════════════════════════════════════════════
// 1. СТРУКТУРА DOM ДЕРЕВА
// ═══════════════════════════════════════════════

/*
HTML ДОКУМЕНТ:

<!DOCTYPE html>
<html lang="uk">
<head>
    <title>Моя сторінка</title>
</head>
<body>
    <h1>Заголовок</h1>
    <p>Текст параграфа</p>
    <ul>
        <li>Пункт 1</li>
        <li>Пункт 2</li>
    </ul>
</body>
</html>

DOM ДЕРЕВО:

                    document
                        │
                    #document
                        │
                   ┌────┴────┐
              <!DOCTYPE>   <html>
                              │
                    ┌─────────┴─────────┐
                  <head>              <body>
                    │                   │
                <title>        ┌────────┼────────┐
                    │          │        │        │
              "Моя сторінка"  <h1>    <p>      <ul>
                              │        │         │
                        "Заголовок" "Текст" ┌────┴────┐
                                            │         │
                                          <li>      <li>
                                            │         │
                                       "Пункт 1" "Пункт 2"

ТИПИ ВУЗЛІВ (Node Types):
1. ELEMENT_NODE (1) - HTML елементи
2. TEXT_NODE (3) - текстовий вміст
3. COMMENT_NODE (8) - коментарі
4. DOCUMENT_NODE (9) - корінь документа
5. DOCUMENT_TYPE_NODE (10) - <!DOCTYPE>
*/

// Приклад перевірки типу вузла
const element = document.querySelector('h1');
console.log(element.nodeType); // 1 (ELEMENT_NODE)
console.log(element.nodeName); // "H1"
console.log(element.nodeValue); // null (для елементів)

const textNode = element.firstChild;
console.log(textNode.nodeType); // 3 (TEXT_NODE)
console.log(textNode.nodeValue); // "Заголовок"

// ═══════════════════════════════════════════════
// 2. ПОШУК ЕЛЕМЕНТІВ (SELECTORS)
// ═══════════════════════════════════════════════

// --- getElementById ---
const header = document.getElementById('main-header');
// Швидкий, але тільки за ID
// Повертає: один елемент або null

// --- getElementsByClassName ---
const buttons = document.getElementsByClassName('btn');
// Повертає: HTMLCollection (живий!)
// HTMLCollection автоматично оновлюється при змінах DOM
console.log(buttons.length); // 3
document.body.appendChild(newButton); // Додали кнопку
console.log(buttons.length); // 4 (автоматично оновився!)

// --- getElementsByTagName ---
const paragraphs = document.getElementsByTagName('p');
// Повертає: HTMLCollection (всі <p> елементи)

const allElements = document.getElementsByTagName('*');
// Всі елементи на сторінці

// --- querySelector (найкращий!) ---
const firstButton = document.querySelector('.btn');
// CSS селектор, повертає ПЕРШИЙ знайдений елемент
// Повертає: Element або null

const container = document.querySelector('#container > .item:first-child');
// Підтримує складні CSS селектори

// --- querySelectorAll ---
const allButtons = document.querySelectorAll('.btn');
// Повертає: NodeList (статичний!)
// NodeList НЕ оновлюється автоматично

allButtons.forEach(btn => {
    console.log(btn); // ✅ NodeList має forEach
});

// РІЗНИЦЯ: HTMLCollection vs NodeList
/*
┌─────────────────────────────────────────────────────────┐
│ HTMLCollection          │ NodeList                      │
├─────────────────────────┼───────────────────────────────┤
│ Живий (live)            │ Статичний (static)            │
│ Тільки елементи         │ Будь-які вузли                │
│ Немає forEach           │ Має forEach                   │
│ getElementsBy...        │ querySelectorAll              │
└─────────────────────────┴───────────────────────────────┘
*/

// Конвертація в масив
const buttonsArray = Array.from(buttons);
const nodesArray = [...allButtons]; // Spread operator

// ═══════════════════════════════════════════════
// 3. НАВІГАЦІЯ ПО DOM ДЕРЕВУ
// ═══════════════════════════════════════════════

const elem = document.querySelector('.item');

// --- БАТЬКІВСЬКІ ЕЛЕМЕНТИ ---
elem.parentNode;           // Батьківський вузол (може бути будь-який)
elem.parentElement;        // Батьківський елемент (тільки Element)
elem.closest('.container'); // Найближчий батьківський елемент за селектором

// Приклад closest
const button = document.querySelector('.delete-btn');
const card = button.closest('.card'); // Знайде батьківську картку

// --- ДОЧІРНІ ЕЛЕМЕНТИ ---
elem.childNodes;           // NodeList всіх дочірніх вузлів (включно з текстом)
elem.children;             // HTMLCollection тільки дочірніх елементів
elem.firstChild;           // Перший дочірній вузол (може бути текст/коментар)
elem.firstElementChild;    // Перший дочірній елемент
elem.lastChild;            // Останній дочірній вузол
elem.lastElementChild;     // Останній дочірній елемент
elem.childElementCount;    // Кількість дочірніх елементів

// Приклад childNodes vs children
const div = document.querySelector('div');
/*
HTML: <div>
        Текст
        <span>Елемент</span>
      </div>
*/
console.log(div.childNodes.length); // 3 (текст, span, текст)
console.log(div.children.length);   // 1 (тільки span)

// --- СУСІДНІ ЕЛЕМЕНТИ ---
elem.nextSibling;          // Наступний вузол
elem.nextElementSibling;   // Наступний елемент
elem.previousSibling;      // Попередній вузол
elem.previousElementSibling; // Попередній елемент

// Приклад навігації
const list = document.querySelector('ul');
const firstItem = list.firstElementChild;
const secondItem = firstItem.nextElementSibling;
const thirdItem = secondItem.nextElementSibling;

// ═══════════════════════════════════════════════
// 4. СТВОРЕННЯ ЕЛЕМЕНТІВ
// ═══════════════════════════════════════════════

// --- createElement ---
const div = document.createElement('div');
div.className = 'card';
div.id = 'main-card';
div.textContent = 'Текст картки';

// --- createTextNode ---
const text = document.createTextNode('Привіт, світ!');

// --- cloneNode ---
const original = document.querySelector('.template');
const clone = original.cloneNode(true); // true = глибоке копіювання (з дітьми)
const shallowClone = original.cloneNode(false); // Без дочірніх елементів

// Складний приклад
function createCard(title, content) {
    const card = document.createElement('div');
    card.className = 'card';
    
    const cardHeader = document.createElement('h2');
    cardHeader.textContent = title;
    
    const cardBody = document.createElement('p');
    cardBody.textContent = content;
    
    const button = document.createElement('button');
    button.textContent = 'Детальніше';
    button.className = 'btn btn-primary';
    
    card.appendChild(cardHeader);
    card.appendChild(cardBody);
    card.appendChild(button);
    
    return card;
}

const myCard = createCard('Заголовок', 'Це текст картки');

// ═══════════════════════════════════════════════
// 5. ДОДАВАННЯ/ВИДАЛЕННЯ ЕЛЕМЕНТІВ
// ═══════════════════════════════════════════════

const container = document.querySelector('.container');
const newElement = document.createElement('div');

// --- appendChild (додає в кінець) ---
container.appendChild(newElement);

// --- insertBefore (додає перед елементом) ---
const reference = container.firstElementChild;
container.insertBefore(newElement, reference); // Додає на початок

// --- append (сучасний метод, може додавати кілька) ---
container.append(newElement, 'текст', anotherElement);

// --- prepend (додає на початок) ---
container.prepend(newElement);

// --- insertAdjacentElement ---
const target = document.querySelector('.target');

target.insertAdjacentElement('beforebegin', elem); // Перед target
target.insertAdjacentElement('afterbegin', elem);  // На початок target
target.insertAdjacentElement('beforeend', elem);   // В кінець target
target.insertAdjacentElement('afterend', elem);    // Після target

/*
ВІЗУАЛІЗАЦІЯ insertAdjacentElement:

    beforebegin
    <div class="target">
        afterbegin
        ... існуючий контент ...
        beforeend
    </div>
    afterend
*/

// --- insertAdjacentHTML (швидше для великих блоків) ---
target.insertAdjacentHTML('beforeend', '<p>Новий параграф</p>');

// --- removeChild ---
const child = container.firstElementChild;
container.removeChild(child);

// --- remove (сучасний метод) ---
const elementToRemove = document.querySelector('.old');
elementToRemove.remove(); // Елемент видаляє сам себе

// --- replaceChild ---
const oldChild = container.querySelector('.old');
const newChild = document.createElement('div');
container.replaceChild(newChild, oldChild);

// --- replaceWith (сучасний) ---
oldElement.replaceWith(newElement);

// Приклад очищення контейнера
container.innerHTML = ''; // ❌ Повільно, не видаляє event listeners
container.textContent = ''; // ❌ Те саме
// ✅ Краще:
while (container.firstChild) {
    container.removeChild(container.firstChild);
}
// АБО ✅
container.replaceChildren(); // Сучасний метод (видаляє все)

// ═══════════════════════════════════════════════
// 6. АТРИБУТИ ЕЛЕМЕНТІВ
// ═══════════════════════════════════════════════

const link = document.querySelector('a');

// --- getAttribute / setAttribute ---
link.getAttribute('href');           // "/about"
link.setAttribute('href', '/contact');
link.hasAttribute('target');         // false
link.removeAttribute('target');

// --- Властивості (properties) ---
link.href;                           // "http://example.com/contact" (повний URL!)
link.id = 'main-link';
link.className = 'btn btn-primary';
link.classList; // DOMTokenList (краще за className)

// РІЗНИЦЯ: Атрибут vs Властивість
/*
HTML: <input type="text" value="Привіт">
*/
const input = document.querySelector('input');

// Атрибут (не змінюється)
input.getAttribute('value'); // "Привіт"

// Користувач вводить "Світ"

input.getAttribute('value'); // "Привіт" (атрибут не змінився)
input.value;                 // "Світ" (властивість оновилась)

// --- classList (робота з класами) ---
const element = document.querySelector('.box');

element.classList.add('active');              // Додати клас
element.classList.remove('hidden');           // Видалити клас
element.classList.toggle('visible');          // Переключити (якщо є - видалити, якщо немає - додати)
element.classList.contains('active');         // Перевірити наявність
element.classList.replace('old', 'new');      // Замінити клас

// Додати кілька класів
element.classList.add('class1', 'class2', 'class3');

// --- data-* атрибути ---
/*
HTML: <div data-user-id="123" data-role="admin"></div>
*/
const userElement = document.querySelector('[data-user-id]');

userElement.dataset.userId;  // "123"
userElement.dataset.role;    // "admin"

userElement.dataset.status = 'active'; // Додати data-status="active"
delete userElement.dataset.role;       // Видалити data-role

// Використання data-атрибутів для зберігання даних
const button = document.querySelector('.delete-btn');
button.dataset.productId = '456';
button.dataset.productName = 'Ноутбук';

button.addEventListener('click', (e) => {
    const id = e.target.dataset.productId;
    const name = e.target.dataset.productName;
    console.log(`Видалити ${name} (ID: ${id})?`);
});

// ═══════════════════════════════════════════════
// 7. СТИЛІ ЕЛЕМЕНТІВ
// ═══════════════════════════════════════════════

const box = document.querySelector('.box');

// --- Inline стилі (style) ---
box.style.backgroundColor = 'blue';
box.style.fontSize = '20px';
box.style.margin = '10px';

// CSS властивість → camelCase
// background-color → backgroundColor
// font-size → fontSize

// Видалити inline стиль
box.style.backgroundColor = '';

// Отримати всі inline стилі
const inlineStyles = box.style.cssText;
box.style.cssText = 'color: red; font-size: 24px;';

// --- getComputedStyle (фінальні стилі) ---
const computedStyle = getComputedStyle(box);
computedStyle.backgroundColor; // "rgb(255, 0, 0)"
computedStyle.fontSize;        // "24px"

// getComputedStyle враховує ВСІ стилі (CSS, inline, браузер)
const width = computedStyle.width; // "200px"

// Приклад: показати/сховати елемент
function hide(element) {
    element.style.display = 'none';
}

function show(element) {
    element.style.display = '';
}

function toggle(element) {
    if (element.style.display === 'none') {
        element.style.display = '';
    } else {
        element.style.display = 'none';
    }
}

// Краще через класи
function toggleVisibility(element) {
    element.classList.toggle('hidden');
}
// CSS: .hidden { display: none; }

// ═══════════════════════════════════════════════
// 8. РОЗМІРИ ТА КООРДИНАТИ
// ═══════════════════════════════════════════════

const elem2 = document.querySelector('.element');

// --- Розміри елемента ---
elem2.offsetWidth;    // Ширина (border + padding + content)
elem2.offsetHeight;   // Висота (border + padding + content)
elem2.clientWidth;    // Ширина (padding + content, БЕЗ border і scrollbar)
elem2.clientHeight;   // Висота (padding + content, БЕЗ border і scrollbar)
elem2.scrollWidth;    // Повна ширина контенту (з прокруткою)
elem2.scrollHeight;   // Повна висота контенту (з прокруткою)

/*
ВІЗУАЛІЗАЦІЯ:

┌─────────────────────────────────────────────┐
│ margin                                       │
│  ┌───────────────────────────────────────┐  │
│  │ border                                 │  │
│  │  ┌─────────────────────────────────┐  │  │
│  │  │ padding                          │  │  │
│  │  │  ┌───────────────────────────┐  │  │  │
│  │  │  │ content                   │  │  │  │
│  │  │  │                           │  │  │  │
│  │  │  │   clientWidth             │  │  │  │
│  │  │  │   clientHeight            │  │  │  │
│  │  │  └───────────────────────────┘  │  │  │
│  │  │                                  │  │  │
│  │  │         offsetWidth              │  │  │
│  │  │         offsetHeight             │  │  │
│  │  └─────────────────────────────────┘  │  │
│  └───────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
*/

// --- Позиція елемента ---
elem2.offsetLeft;     // Відстань від offsetParent (лівий край)
elem2.offsetTop;      // Відстань від offsetParent (верхній край)
elem2.offsetParent;   // Найближчий positioned батьківський елемент

// --- getBoundingClientRect (відносно viewport) ---
const rect = elem2.getBoundingClientRect();
rect.top;      // Відстань від верху viewport
rect.left;     // Відстань від лівого краю viewport
rect.right;    // Відстань від лівого краю до правого краю елемента
rect.bottom;   // Відстань від верху до низу елемента
rect.width;    // Ширина
rect.height;   // Висота
rect.x;        // Те саме що left
rect.y;        // Те саме що top

// Перевірка, чи елемент у viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= window.innerHeight &&
        rect.right <= window.innerWidth
    );
}

// --- Прокрутка ---
window.pageYOffset;    // window.scrollY - вертикальна прокрутка сторінки
window.pageXOffset;    // window.scrollX - горизонтальна прокрутка
elem2.scrollTop;       // Вертикальна прокрутка всередині елемента
elem2.scrollLeft;      // Горизонтальна прокрутка

// Прокрутити сторінку
window.scrollTo(0, 100);              // До координат
window.scrollBy(0, 50);               // На відносну відстань
elem2.scrollIntoView();               // Прокрутити до елемента
elem2.scrollIntoView({ behavior: 'smooth', block: 'center' });

// Перевірка, чи весь контент видимий (без прокрутки)
function hasScroll(element) {
    return element.scrollHeight > element.clientHeight;
}

// ═══════════════════════════════════════════════
// 9. INNERHTML vs TEXTCONTENT
// ═══════════════════════════════════════════════

const container2 = document.querySelector('.container');

// --- innerHTML (HTML як рядок) ---
container2.innerHTML = '<h1>Заголовок</h1><p>Параграф</p>';
console.log(container2.innerHTML); // "<h1>Заголовок</h1><p>Параграф</p>"

// ⚠️ НЕБЕЗПЕКА XSS (Cross-Site Scripting)
const userInput = '<img src=x onerror="alert(\'XSS\')">';
container2.innerHTML = userInput; // ❌ Виконає шкідливий код!

// --- textContent (тільки текст) ---
container2.textContent = '<h1>Заголовок</h1>'; // Вставить як текст, не HTML
console.log(container2.textContent); // "<h1>Заголовок</h1>" (як текст)

// ✅ Безпечно для користувацького вводу
container2.textContent = userInput; // Просто текст, не виконується

// --- innerText (враховує стилі) ---
/*
HTML: <div>
        Привіт
        <span style="display: none;">Прихований</span>
      </div>
*/
const div2 = document.querySelector('div');
div2.textContent; // "Привіт Прихований" (весь текст)
div2.innerText;   // "Привіт" (тільки видимий текст)

// РІЗНИЦЯ
/*
┌──────────────────────────────────────────────────────────┐
│ innerHTML       │ textContent      │ innerText           │
├─────────────────┼──────────────────┼─────────────────────┤
│ HTML парсинг    │ Тільки текст     │ Враховує CSS        │
│ Повільніше      │ Швидше           │ Найповільніше       │
│ XSS вразливість │ Безпечно         │ Безпечно            │
│ Форматування    │ Без форматування│ Враховує display    │
└─────────────────┴──────────────────┴─────────────────────┘
*/

// Коли використовувати
// innerHTML - коли потрібен HTML (але з обережністю!)
// textContent - для простого тексту (найшвидше)
// innerText - коли важливі CSS стилі

// Безпечна вставка HTML (санітізація)
function sanitizeHTML(html) {
    const temp = document.createElement('div');
    temp.textContent = html; // Ескейпить HTML
    return temp.innerHTML;
}

const safeHTML = sanitizeHTML('<script>alert("XSS")</script>');
// "&lt;script&gt;alert("XSS")&lt;/script&gt;"

// ═══════════════════════════════════════════════
// 10. DOCUMENT FRAGMENT (ОПТИМІЗАЦІЯ)
// ═══════════════════════════════════════════════

/*
DocumentFragment - легковаговий контейнер для групування вузлів
Не є частиною DOM, тому зміни в ньому не викликають reflow
*/

// ❌ ПОГАНО - 1000 reflow
const list = document.querySelector('ul');
for (let i = 0; i < 1000; i++) {
    const li = document.createElement('li');
    li.textContent = `Пункт ${i}`;
    list.appendChild(li); // Кожен append викликає reflow!
}

// ✅ ДОБРЕ - 1 reflow
const fragment = document.createDocumentFragment();
for (let i = 0; i < 1000; i++) {
    const li = document.createElement('li');
    li.textContent = `Пункт ${i}`;
    fragment.appendChild(li); // Додаємо в fragment (не в DOM)
}
list.appendChild(fragment); // Один reflow

// Альтернатива - innerHTML (швидше для великих блоків)
let html = '';
for (let i = 0; i < 1000; i++) {
    html += `<li>Пункт ${i}</li>`;
}
list.innerHTML = html;

// Або template literals
const items = Array.from({ length: 1000 }, (_, i) => {
    return `<li>Пункт ${i}</li>`;
}).join('');
list.innerHTML = items;

// ═══════════════════════════════════════════════
// 11. TEMPLATE ELEMENT
// ═══════════════════════════════════════════════

/*
<template> - HTML5 елемент для шаблонів
Контент не рендериться, поки не буде клонований
*/

// HTML:
/*
<template id="card-template">
    <div class="card">
        <h2 class="card-title"></h2>
        <p class="card-content"></p>
        <button class="card-btn">Детальніше</button>
    </div>
</template>
*/

const template = document.querySelector('#card-template');

function createCardFromTemplate(title, content) {
    // Клонуємо вміст шаблону
    const clone = template.content.cloneNode(true);
    
    // Заповнюємо дані
    clone.querySelector('.card-title').textContent = title;
    clone.querySelector('.card-content').textContent = content;
    
    return clone;
}

// Використання
const cardsContainer = document.querySelector('.cards');
const newCard = createCardFromTemplate('Заголовок', 'Текст картки');
cardsContainer.appendChild(newCard);

// Переваги <template>
// ✅ Швидше за createElement
// ✅ Чистіше за innerHTML
// ✅ Можна редагувати в HTML
// ✅ Підтримка браузерами

// ═══════════════════════════════════════════════
// 12. ПРАКТИЧНІ ПРИКЛАДИ
// ═══════════════════════════════════════════════

// --- Створення списку з масиву ---
const users = [
    { id: 1, name: 'Олег', age: 25 },
    { id: 2, name: 'Марія', age: 30 },
    { id: 3, name: 'Іван', age: 22 }
];

function renderUserList(users) {
    const ul = document.createElement('ul');
    ul.className = 'user-list';
    
    users.forEach(user => {
        const li = document.createElement('li');
        li.className = 'user-item';
        li.dataset.userId = user.id;
        li.innerHTML = `
            <span class="user-name">${user.name}</span>
            <span class="user-age">${user.age} років</span>
        `;
        ul.appendChild(li);
    });
    
    return ul;
}

// --- Табличка (Table) ---
function createTable(data) {
    const table = document.createElement('table');
    
    // Заголовок
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    Object.keys(data[0]).forEach(key => {
        const th = document.createElement('th');
        th.textContent = key;
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    // Тіло таблиці
    const tbody = document.createElement('tbody');
    data.forEach(row => {
        const tr = document.createElement('tr');
        Object.values(row).forEach(value => {
            const td = document.createElement('td');
            td.textContent = value;
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    
    return table;
}

const tableData = [
    { name: 'Олег', age: 25, city: 'Київ' },
    { name: 'Марія', age: 30, city: 'Львів' }
];

const table = createTable(tableData);
document.body.appendChild(table);

// --- Динамічний пошук/фільтр ---
const searchInput = document.querySelector('#search');
const items = document.querySelectorAll('.item');

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
});

// --- Модальне вікно ---
function createModal(title, content) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-header">
            <h2>${title}</h2>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            ${content}
        </div>
    `;
    
    overlay.appendChild(modal);
    
    // Закриття по кліку на overlay
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.remove();
        }
    });
    
    // Закриття по кнопці
    modal.querySelector('.modal-close').addEventListener('click', () => {
        overlay.remove();
    });
    
    document.body.appendChild(overlay);
    
    return overlay;
}

// Використання
// createModal('Заголовок', '<p>Це контент модального вікна</p>');

// ═══════════════════════════════════════════════
// ПІДСУМОК
// ═══════════════════════════════════════════════

/*
┌────────────────────────────────────────────────────────────────┐
│                      DOM API ОСНОВИ                            │
└────────────────────────────────────────────────────────────────┘

СТРУКТУРА DOM:
- Document → HTML → Head + Body → Elements → Text
- Типи вузлів: Element, Text, Comment, Document
- Дерево: parent, children, siblings

ПОШУК ЕЛЕМЕНТІВ:
✅ querySelector('.class') - найкращий, CSS селектори
✅ querySelectorAll('.class') - всі елементи, NodeList
- getElementById('id') - тільки ID
- getElementsByClassName('class') - HTMLCollection (живий!)
- getElementsByTagName('div') - всі теги

НАВІГАЦІЯ:
- parentElement, parentNode
- children, childNodes
- firstElementChild, lastElementChild
- nextElementSibling, previousElementSibling
- closest('.selector')

СТВОРЕННЯ:
- document.createElement('div')
- element.cloneNode(true)
- document.createDocumentFragment()
- <template> element

ДОДАВАННЯ/ВИДАЛЕННЯ:
- appendChild(child)
- append(...nodes)
- prepend(...nodes)
- insertBefore(new, ref)
- insertAdjacentElement(position, elem)
- remove()
- replaceWith(newElem)

АТРИБУТИ:
- getAttribute/setAttribute/removeAttribute
- element.id, element.className
- element.classList (add, remove, toggle, contains)
- element.dataset (data-* атрибути)

СТИЛІ:
- element.style.property = 'value'
- getComputedStyle(element)
- element.classList для класів (краще!)

РОЗМІРИ:
- offsetWidth/Height (border + padding + content)
- clientWidth/Height (padding + content)
- scrollWidth/Height (весь контент)
- getBoundingClientRect()

КОНТЕНТ:
- innerHTML - HTML як рядок (⚠️ XSS!)
- textContent - тільки текст (✅ безпечно)
- innerText - видимий текст (враховує CSS)

ОПТИМІЗАЦІЯ:
✅ DocumentFragment для множинних вставок
✅ Template element для шаблонів
✅ Batch DOM operations
✅ Мінімізувати reflow/repaint
✅ classList замість style
✅ querySelectorAll замість циклів

BEST PRACTICES:
✅ querySelector замість getElementById
✅ textContent замість innerHTML (якщо можливо)
✅ classList замість className
✅ dataset для data-атрибутів
✅ Кешуйте DOM посилання
✅ Використовуйте event delegation
✅ DocumentFragment для batch операцій

АНТИПАТЕРНИ:
❌ innerHTML з user input (XSS!)
❌ DOM операції в циклах
❌ Частий reflow (читання offsetHeight в циклі)
❌ Глобальні змінні для DOM елементів
❌ Зміна стилів через style (використовуйте класи)
❌ Використання document.write

MEMORY LEAKS:
❌ Event listeners на видалених елементах
❌ Замикання з посиланнями на DOM
❌ Глобальні змінні з DOM посиланнями
✅ removeEventListener при видаленні
✅ WeakMap для зберігання метаданих

PERFORMANCE:
- Reflow - перерахунок layout (повільно!)
  Викликають: offsetHeight, clientHeight, getBoundingClientRect
- Repaint - перемалювання (швидше)
  Викликають: зміна кольору, background
  
Мінімізація:
✅ Batch читання + запис
✅ requestAnimationFrame для анімацій
✅ CSS transforms замість top/left
✅ will-change для анімацій
*/

console.log('--- DOM TREE COMPLETE ---');
