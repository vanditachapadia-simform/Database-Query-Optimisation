const mysql = require('mysql2/promise');
const { mysql: config } = require('../config');

async function getConnection() {
  return mysql.createConnection(config);
}

module.exports = { getConnection };
