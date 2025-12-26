const mysql = require('mysql2/promise');
const { mysql: config } = require('../config');

async function getMysqlConnection() {
  return mysql.createConnection(config);
}

module.exports = { getMysqlConnection };
