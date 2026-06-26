// ==================== WEBPACK: ПРИКЛАД + ПОЯСНЕННЯ ====================

/*
Webpack - це bundler (збирач) фронтенд-ресурсів.
Він бере ваші JS/CSS/зображення/шрифти, обробляє їх та складає у фінальні файли для браузера.

Коли корисно:
1. Є багато модулів і залежностей.
2. Потрібні loaders/plugins (CSS, зображення, Babel тощо).
3. Потрібна production-оптимізація (мінімізація, кешування, split chunks).
*/

// ==================== 1) БАЗОВІ ПОНЯТТЯ ====================

const webpackTerms = {
  entry: 'Точка входу: з якого файлу Webpack починає збірку',
  output: 'Куди покласти зібраний bundle',
  loader: 'Як обробляти не-JS файли (наприклад CSS)',
  plugin: 'Додаткова логіка під час збірки (HTML, оптимізація)',
  mode: 'development або production',
  devServer: 'Локальний сервер для розробки'
};

console.log('Webpack terms:', webpackTerms);

// ==================== 2) ВСТАНОВЛЕННЯ ====================

/*
npm init -y
npm i -D webpack webpack-cli webpack-dev-server html-webpack-plugin style-loader css-loader
*/

// ==================== 3) СТРУКТУРА ПРОЄКТУ ====================

/*
project/
  src/
    index.js
    styles.css
  public/
    index.html
  webpack.config.js
  package.json
*/

// ==================== 4) package.json (scripts) ====================

/*
{
  "scripts": {
    "dev": "webpack serve",
    "build": "webpack --mode production"
  }
}
*/

// ==================== 5) webpack.config.js ====================

/*
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development', // для локальної розробки
  entry: './src/index.js',
  output: {
    filename: 'bundle.[contenthash].js', // hash для кешування в браузері
    path: path.resolve(__dirname, 'dist'),
    clean: true // очищення dist перед кожною збіркою
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html'
    })
  ],
  devServer: {
    static: './dist',
    open: true,
    port: 3000
  },
  devtool: 'source-map'
};
*/

// ==================== 6) src/index.js ====================

/*
import './styles.css';

const app = document.createElement('h1');
app.textContent = 'Webpack працює!';
document.body.append(app);
*/

// ==================== 7) src/styles.css ====================

/*
body {
  margin: 0;
  font-family: sans-serif;
  background: #f3f7ff;
}

h1 {
  color: #1f3a8a;
  padding: 24px;
}
*/

// ==================== 8) public/index.html ====================

/*
<!doctype html>
<html lang="uk">
  <head>
    <meta charset="UTF-8" />
    <title>Webpack Demo</title>
  </head>
  <body></body>
</html>
*/

// ==================== 9) ЗАПУСК ====================

/*
npm run dev
npm run build
*/

// ==================== 10) ЩО РОБИТЬ WEBPACK ПО КРОКАХ ====================

const buildFlow = [
  '1. Читає entry (src/index.js).',
  '2. Проходить по всіх import/export залежностях.',
  '3. Застосовує loaders (наприклад для CSS).',
  '4. Запускає plugins (генерація HTML, оптимізації).',
  '5. Пише фінальні файли в dist.'
];

console.log('Webpack build flow:');
buildFlow.forEach(step => console.log(step));

// ==================== 11) ТИПОВІ ПОМИЛКИ ====================

/*
1. Забули встановити webpack-cli -> команда webpack не працює.
2. Неправильний шлях у entry/template -> "Module not found".
3. Немає css-loader/style-loader -> CSS не імпортується в JS.
4. Запускаєте build без production mode -> неоптимізований bundle.
*/
