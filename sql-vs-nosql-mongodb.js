// SQL vs NoSQL (MongoDB) - Порівняння баз даних

/* 
================================
SQL БАЗИ ДАНИХ (Реляційні)
================================
*/

// Приклади: MySQL, PostgreSQL, Oracle, SQL Server

// ХАРАКТЕРИСТИКИ SQL:
// 1. Структурована схема (фіксована структура таблиць)
// 2. Використання таблиць з рядками та стовпцями
// 3. Зв'язки між таблицями (relations)
// 4. ACID транзакції (Atomicity, Consistency, Isolation, Durability)
// 5. Вертикальне масштабування (scaling up)

// Приклад структури SQL:
const sqlExample = {
  users: {
    id: 1,
    name: 'Іван',
    email: 'ivan@example.com'
  },
  orders: {
    id: 101,
    user_id: 1, // Foreign Key
    product: 'Ноутбук',
    price: 25000
  }
};

// SQL запити:
const sqlQueries = `
  -- Створення таблиці
  CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE
  );

  -- Вибірка даних
  SELECT * FROM users WHERE email = 'ivan@example.com';

  -- З'єднання таблиць
  SELECT users.name, orders.product 
  FROM users 
  JOIN orders ON users.id = orders.user_id;

  -- Оновлення
  UPDATE users SET name = 'Іван Петрович' WHERE id = 1;

  -- Видалення
  DELETE FROM users WHERE id = 1;
`;

/* 
================================
NoSQL БАЗИ ДАНИХ (MongoDB)
================================
*/

// ХАРАКТЕРИСТИКИ NoSQL/MongoDB:
// 1. Гнучка схема (schema-less або dynamic schema)
// 2. Документо-орієнтована структура (JSON/BSON)
// 3. Горизонтальне масштабування (scaling out)
// 4. Денормалізація даних
// 5. Висока продуктивність для читання/запису
// 6. Підходить для великих обсягів даних (Big Data)

// Приклад документа MongoDB:
const mongoDBExample = {
  _id: "507f1f77bcf86cd799439011",
  name: "Іван",
  email: "ivan@example.com",
  // Вкладені дані (embedded documents)
  address: {
    city: "Київ",
    street: "Хрещатик",
    zip: "01001"
  },
  // Масиви
  orders: [
    {
      product: "Ноутбук",
      price: 25000,
      date: new Date("2026-03-10")
    },
    {
      product: "Миша",
      price: 500,
      date: new Date("2026-03-09")
    }
  ],
  // Теги
  tags: ["vip", "active"]
};

// MongoDB операції (через Node.js driver):
class MongoDBOperations {
  constructor(db) {
    this.db = db;
    this.users = db.collection('users');
  }

  // Створення (Create)
  async createUser(userData) {
    const result = await this.users.insertOne({
      name: userData.name,
      email: userData.email,
      createdAt: new Date()
    });
    return result.insertedId;
  }

  // Множинне створення
  async createManyUsers(usersArray) {
    const result = await this.users.insertMany(usersArray);
    return result.insertedIds;
  }

  // Читання (Read)
  async findUser(email) {
    return await this.users.findOne({ email });
  }

  // Пошук з фільтрами
  async findUsers(filter = {}) {
    return await this.users.find(filter).toArray();
  }

  // Пошук з операторами
  async findActiveUsers() {
    return await this.users.find({
      status: "active",
      age: { $gte: 18, $lte: 65 }, // >= 18 AND <= 65
      tags: { $in: ["vip", "premium"] } // має хоча б один тег
    }).toArray();
  }

  // Оновлення (Update)
  async updateUser(id, updates) {
    return await this.users.updateOne(
      { _id: id },
      { $set: updates }
    );
  }

  // Оновлення з операторами
  async incrementUserPoints(userId, points) {
    return await this.users.updateOne(
      { _id: userId },
      { 
        $inc: { points: points }, // інкремент
        $push: { history: new Date() } // додати в масив
      }
    );
  }

  // Видалення (Delete)
  async deleteUser(id) {
    return await this.users.deleteOne({ _id: id });
  }

  // Множинне видалення
  async deleteInactiveUsers() {
    return await this.users.deleteMany({ 
      status: "inactive",
      lastLogin: { $lt: new Date('2025-01-01') }
    });
  }
}

/* 
================================
ПОРІВНЯННЯ SQL vs NoSQL
================================
*/

const comparison = {
  structure: {
    sql: "Таблиці з рядками та стовпцями",
    nosql: "Документи (JSON-подібні), колекції"
  },
  
  schema: {
    sql: "Фіксована схема, визначена заздалегідь",
    nosql: "Гнучка схема, може змінюватись"
  },
  
  scaling: {
    sql: "Вертикальне (більше потужності сервера)",
    nosql: "Горизонтальне (більше серверів)"
  },
  
  transactions: {
    sql: "Повна ACID підтримка",
    nosql: "Підтримка транзакцій (з 4.0), але не так строго"
  },
  
  relationships: {
    sql: "Зв'язки через foreign keys, JOIN запити",
    nosql: "Вкладені документи або посилання"
  },
  
  performance: {
    sql: "Добре для складних запитів та зв'язків",
    nosql: "Швидше для простих запитів та великих даних"
  }
};

/* 
================================
КОЛИ ВИКОРИСТОВУВАТИ
================================
*/

// Використовуйте SQL коли:
const useSQLWhen = [
  "Потрібні складні зв'язки між даними",
  "Важлива консистентність даних (ACID)",
  "Фіксована структура даних",
  "Потрібні складні JOIN запити",
  "Фінансові системи, бухгалтерія",
  "Традиційні бізнес-додатки"
];

// Використовуйте NoSQL/MongoDB коли:
const useMongoDBWhen = [
  "Великі обсяги даних (Big Data)",
  "Потрібна гнучкість схеми",
  "Швидкий розвиток з частими змінами структури",
  "Горизонтальне масштабування",
  "Робота з неструктурованими даними",
  "Real-time аналітика",
  "IoT додатки",
  "Контент-менеджмент системи"
];

/* 
================================
MONGODB - ДЕТАЛЬНІШЕ
================================
*/

// MongoDB Query Operators
const mongoDBOperators = {
  // Порівняння
  comparison: {
    $eq: "дорівнює (equal)",
    $ne: "не дорівнює (not equal)",
    $gt: "більше (greater than)",
    $gte: "більше або дорівнює",
    $lt: "менше (less than)",
    $lte: "менше або дорівнює",
    $in: "в масиві значень",
    $nin: "не в масиві значень"
  },
  
  // Логічні
  logical: {
    $and: "логічне І",
    $or: "логічне АБО",
    $not: "логічне НЕ",
    $nor: "не один з"
  },
  
  // Оновлення
  update: {
    $set: "встановити значення",
    $unset: "видалити поле",
    $inc: "інкремент",
    $mul: "множення",
    $push: "додати в масив",
    $pull: "видалити з масиву",
    $addToSet: "додати унікальне в масив"
  }
};

// Приклади складних запитів
class AdvancedMongoDBQueries {
  constructor(db) {
    this.users = db.collection('users');
    this.products = db.collection('products');
  }

  // Агрегація (Aggregation Pipeline)
  async getUserStatistics() {
    return await this.users.aggregate([
      // Етап 1: Фільтрація
      { $match: { status: "active" } },
      
      // Етап 2: Групування
      { 
        $group: {
          _id: "$city",
          totalUsers: { $sum: 1 },
          avgAge: { $avg: "$age" }
        }
      },
      
      // Етап 3: Сортування
      { $sort: { totalUsers: -1 } },
      
      // Етап 4: Обмеження
      { $limit: 10 }
    ]).toArray();
  }

  // Текстовий пошук
  async searchProducts(searchTerm) {
    // Потрібно створити текстовий індекс: db.products.createIndex({ name: "text", description: "text" })
    return await this.products.find({
      $text: { $search: searchTerm }
    }).toArray();
  }

  // Геопросторові запити
  async findNearbyLocations(longitude, latitude, maxDistance) {
    return await this.users.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [longitude, latitude]
          },
          $maxDistance: maxDistance // в метрах
        }
      }
    }).toArray();
  }
}

// Індекси в MongoDB
const indexingExamples = {
  // Простий індекс
  simpleIndex: "db.users.createIndex({ email: 1 })",
  
  // Складений індекс
  compoundIndex: "db.users.createIndex({ lastName: 1, firstName: 1 })",
  
  // Унікальний індекс
  uniqueIndex: "db.users.createIndex({ email: 1 }, { unique: true })",
  
  // Текстовий індекс
  textIndex: "db.products.createIndex({ name: 'text', description: 'text' })",
  
  // TTL індекс (автовидалення)
  ttlIndex: "db.sessions.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 })"
};

/* 
================================
MONGOOSE (ODM для MongoDB)
================================
*/

// Mongoose - популярна бібліотека для роботи з MongoDB в Node.js
const mongooseExample = `
const mongoose = require('mongoose');

// Підключення
await mongoose.connect('mongodb://localhost:27017/mydb');

// Схема
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, min: 0, max: 120 },
  createdAt: { type: Date, default: Date.now },
  tags: [String],
  // Вкладений об'єкт
  address: {
    city: String,
    street: String
  }
});

// Методи
userSchema.methods.getFullInfo = function() {
  return \`\${this.name} (\${this.email})\`;
};

// Модель
const User = mongoose.model('User', userSchema);

// Використання
const user = new User({
  name: 'Іван',
  email: 'ivan@example.com',
  age: 30
});
await user.save();

// Пошук
const users = await User.find({ age: { $gte: 18 } });
`;

/* 
================================
ТРАНЗАКЦІЇ В MONGODB
================================
*/

async function mongoDBTransactionExample(client) {
  const session = client.startSession();
  
  try {
    await session.withTransaction(async () => {
      const usersCollection = client.db('mydb').collection('users');
      const accountsCollection = client.db('mydb').collection('accounts');
      
      // Операція 1
      await usersCollection.updateOne(
        { _id: 'user1' },
        { $inc: { balance: -100 } },
        { session }
      );
      
      // Операція 2
      await accountsCollection.insertOne(
        { userId: 'user1', amount: -100, type: 'withdrawal' },
        { session }
      );
      
      // Якщо все OK - commit, якщо помилка - rollback
    });
    
    console.log('Транзакція успішна');
  } catch (error) {
    console.error('Транзакція відхилена:', error);
  } finally {
    await session.endSession();
  }
}

/* 
================================
ВИСНОВОК
================================
*/

const conclusion = `
SQL і NoSQL - це не конкуренти, а інструменти для різних завдань.

SQL підходить для:
- Структурованих даних з чіткими зв'язками
- Фінансових операцій
- Складної бізнес-логіки

MongoDB/NoSQL підходить для:
- Гнучких, динамічних даних
- Великих обсягів інформації
- Швидкого масштабування
- Неструктурованого контенту

В сучасних проектах часто використовують обидва типи баз даних (Polyglot Persistence).
`;

module.exports = {
  sqlExample,
  mongoDBExample,
  comparison,
  useSQLWhen,
  useMongoDBWhen,
  MongoDBOperations,
  AdvancedMongoDBQueries,
  mongooseExample
};



for (let key in module.exports) {
  console.log(`\n=== ${key.toUpperCase()} ===`);
  console.log(module.exports[key]);
}

for (let i = 0; i < useSQLWhen.length; i++) {
  console.log(`\n${i + 1}. ${useSQLWhen[i]}`);
}

for(let i of useMongoDBWhen) {
  console.log(`\n- ${i}`);
}

for (let i = 0; i < useMongoDBWhen.length; i++) {
  console.log(`\n${i + 1}. ${useMongoDBWhen[i]}`);
}

useMongoDBWhen
const arr = [1, 2, 3, 4, 5]
const f = (arr, cb)=>{
    const newArr = []
    for(let i = 0; i < arr.length; i++) {
        if(cb(arr[i], i, arr)) {
            newArr.push(arr[i])
        }
    }
    return newArr
}

const f2 = (el, i, arr)=>{
  if(el % 2 === 0) {
        return false
    }
    return true
}

console.log(f(arr, f2))

console.log([[1, [2]], [3, 4], [5, 6]].flat(Infinity)) // [1, 2, 3, 4, 5, 6]

[1, [2, 3], [4, [5, 6]]].flatMap(x => x +1 ) // [1, 2, 3, 4, [5, 6]]