require('dotenv').config();

module.exports = {
  pg: {
    connectionString: process.env.PG_URL || 'postgresql://postgres:postgres@localhost:5432/test',
  },
  mysql: {
    host: process.env.MYSQL_HOST || 'localhost',
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'test',
  },
  port: process.env.PORT || 7000,
};
