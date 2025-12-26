const { Client } = require('pg');
const { pg: config } = require('../config');

async function getPgClient() {
  const client = new Client(config.connectionString);
  await client.connect();
  return client;
}

module.exports = { getPgClient };
