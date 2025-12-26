
# Query Profiling

Query profiling is the process of analyzing query performance to identify bottlenecks and optimize execution. Profiling helps you understand where time is spent and how to optimize queries and system resources.

## Types of Profiling

### 1. Query Profiling
- **Description:** Analyzing the execution plan and resource usage of individual queries.
- **Example:** MySQL `SHOW PROFILE`, PostgreSQL `EXPLAIN ANALYZE`.

### 2. Server Profiling
- **Description:** Monitoring server-level metrics (CPU, memory, disk, network) to identify system bottlenecks.
- **Example:** Using tools like `top`, `htop`, or cloud monitoring dashboards.

### 3. Application Profiling
- **Description:** Measuring how the application interacts with the database (e.g., number of queries, latency, connection pooling).
- **Example:** Using Node.js profilers or APM tools (New Relic, Datadog).

### 4. Index Profiling
- **Description:** Analyzing index usage and effectiveness for queries.
- **Example:** MySQL `SHOW INDEX`, PostgreSQL `pg_stat_user_indexes`.

## Practice Examples in Node.js

### Query Profiling (MySQL)
```js
const mysql = require('mysql2/promise');
async function profileQuery() {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  await conn.execute('SET PROFILING = 1');
  await conn.execute('SELECT * FROM users WHERE age > 30');
  const [rows] = await conn.execute('SHOW PROFILE FOR QUERY 1');
  console.log(rows);
  await conn.end();
}
profileQuery();
```

### Query Plan Analysis (PostgreSQL)
```js
const { Client } = require('pg');
async function explainQuery() {
  const client = new Client();
  await client.connect();
  const res = await client.query('EXPLAIN ANALYZE SELECT * FROM users WHERE age > 30');
  console.log(res.rows);
  await client.end();
}
explainQuery();
```

### Index Profiling (MySQL)
```js
const mysql = require('mysql2/promise');
async function showIndexes() {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('SHOW INDEX FROM users');
  console.log(rows);
  await conn.end();
}
showIndexes();
```

## Tools
- SHOW PROFILE (MySQL)
- EXPLAIN ANALYZE (PostgreSQL)
- MongoDB Profiler
- Application Performance Monitoring (APM) tools

## What to Look For
- Slow operations
- Full table scans
- Missing indexes
- High query latency
- Excessive connections

---

## Practice Node.js Project

You can practice query and index profiling using the provided Node.js app:

1. Install dependencies (from project root):
   ```sh
   npm install express mysql2 dotenv
   ```
2. Set up your MySQL database and update .env as needed in the profiling/ folder.
3. Run the app:
   ```sh
   node profiling/app.js
   ```
4. Use GET requests to profile queries and indexes:
   - Query profile: `GET http://localhost:6000/profile/query`
   - Index profile: `GET http://localhost:6000/profile/indexes`

This app demonstrates how to profile queries and indexes in Node.js and MySQL.
