// ============================================
// BOX MODEL ТА DISPLAY: BLOCK
// ============================================

/*
Цей файл винесений окремо для тем:
1. display: block (блокове відображення)
2. CSS Box Model (Content, Padding, Border, Margin)
*/

console.log('--- DISPLAY: BLOCK ---');

/*
BLOCK ELEMENT:
- Починається з нового рядка
- За замовчуванням займає всю доступну ширину контейнера
- Поважає width/height, margin, padding, border

Типові block елементи:
<div>, <p>, <section>, <article>, <h1>-<h6>, <ul>, <li>
*/

const BLOCK_EXAMPLE = `
<div class="container">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
</div>

<style>
.container {
  border: 1px solid #333;
  padding: 12px;
}

.card {
  display: block;
  width: 240px;
  margin: 8px 0;
  padding: 12px;
  border: 1px solid #999;
}
</style>
`;

console.log(BLOCK_EXAMPLE);

/*
Порівняння display:
- block: новий рядок, можна задавати width/height
- inline: в одному рядку, width/height зазвичай не працюють як очікується
- inline-block: в рядку, але підтримує width/height
*/

const DISPLAY_COMPARE = `
.box-block { display: block; width: 200px; }
.box-inline { display: inline; }
.box-inline-block { display: inline-block; width: 200px; }
`;

console.log(DISPLAY_COMPARE);

console.log('--- BOX MODEL ---');

/*
Кожен елемент у браузері розглядається як коробка (box):

+------------------------------+
| Margin                       |
|  +------------------------+  |
|  | Border                 |  |
|  |  +------------------+  |  |
|  |  | Padding          |  |  |
|  |  |  +------------+  |  |  |
|  |  |  | Content    |  |  |  |
|  |  |  +------------+  |  |  |
|  |  +------------------+  |  |
|  +------------------------+  |
+------------------------------+
*/

/*
Формула фактичного розміру (content-box за замовчуванням):
actualWidth = width + padding-left + padding-right + border-left + border-right
actualHeight = height + padding-top + padding-bottom + border-top + border-bottom

Margin додається зовні та впливає на відстань між елементами.
*/

const BOX_MODEL_EXAMPLE = `
.card {
  width: 300px;
  padding: 20px;
  border: 4px solid #333;
  margin: 16px;
}

/* Фактична ширина: 300 + 40 + 8 = 348px */
`;

console.log(BOX_MODEL_EXAMPLE);

/*
box-sizing керує тим, що входить у width/height:
- content-box (default): width/height тільки для content
- border-box: width/height вже включають padding і border
*/

const BOX_SIZING_EXAMPLE = `
/* Рекомендований reset */
*, *::before, *::after {
  box-sizing: border-box;
}

.panel {
  width: 300px;
  padding: 20px;
  border: 4px solid #333;
  /* Фактична ширина залишиться 300px */
}
`;

console.log(BOX_SIZING_EXAMPLE);

console.log('--- BLOCK + BOX MODEL У LAYOUT ---');

/*
Під час Layout (Reflow) браузер обчислює:
1. Тип відображення елемента (block/inline/flex/grid)
2. Розміри коробки елемента (box model)
3. Позицію елемента відносно інших елементів

Чим більше змін, що впливають на layout (width/height/padding/margin),
тим дорожчий Reflow.
*/

const PERFORMANCE_TIPS = [
  'Уникайте частих змін width/height у анімаціях',
  'Для анімацій використовуйте transform та opacity',
  'Ставте box-sizing: border-box для передбачуваного layout'
];

console.log('Поради:', PERFORMANCE_TIPS);
console.log('--- КІНЕЦЬ BOX MODEL ТА BLOCK ---');
