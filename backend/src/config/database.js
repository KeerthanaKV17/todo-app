// require('dotenv').config();

// module.exports = {
//   development: {
//     username: process.env.DB_USER || 'postgres',
//     password: process.env.DB_PASSWORD || 'postgres',
//     database: process.env.DB_NAME || 'todo_db',
//     host: process.env.DB_HOST || 'localhost',
//     port: parseInt(process.env.DB_PORT) || 5432,
//     dialect: 'postgres',
//     logging: false,
//     pool: {
//       max: 10,
//       min: 0,
//       acquire: 30000,
//       idle: 10000,
//     },
//   },
//   test: {
//     username: process.env.DB_USER || 'postgres',
//     password: process.env.DB_PASSWORD || 'postgres',
//     database: process.env.DB_NAME + '_test' || 'todo_db_test',
//     host: process.env.DB_HOST || 'localhost',
//     port: parseInt(process.env.DB_PORT) || 5432,
//     dialect: 'postgres',
//     logging: false,
//   },
//   production: {
//     username: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME,
//     host: process.env.DB_HOST,
//     port: parseInt(process.env.DB_PORT) || 5432,
//     dialect: 'postgres',
//     logging: false,
//     pool: {
//       max: 20,
//       min: 5,
//       acquire: 30000,
//       idle: 10000,
//     },
//   },
// };


require('dotenv').config();

module.exports = {
  development: {
    username: 'postgres',
    password: '12345678',          // ✅ your password
    database: 'todo_app',          // ✅ your existing DB
    host: 'localhost',
    dialect: 'postgres',
    port: 5432,

    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },

  test: {
    username: 'postgres',
    password: '12345678',
    database: 'todo_app',
    host: 'localhost',
    dialect: 'postgres',
  },

  production: {
    username: 'postgres',
    password: '12345678',
    database: 'todo_app',
    host: 'localhost',
    dialect: 'postgres',
  },
};