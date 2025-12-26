
# Query Planning

Query planning is the process by which a database determines the most efficient way to execute a query. The query planner evaluates possible query plans and chooses the one with the lowest cost.

## Types of Query Plans

### 1. Sequential Scan (Full Table Scan)
- **Description:** Reads every row in the table. Used when no suitable index exists.
- **Example (PostgreSQL):**
  ```sql
  EXPLAIN SELECT * FROM users WHERE age > 30;
  -- Output: Seq Scan on users
  ```

### 2. Index Scan
- **Description:** Uses an index to find matching rows, reducing the number of rows scanned.
- **Example (PostgreSQL):**
  ```sql
  EXPLAIN SELECT * FROM users WHERE name = 'Alice';
  -- Output: Index Scan using idx_name on users
  ```

### 3. Join Types (Nested Loop, Hash Join, Merge Join)
- **Description:** Different algorithms for joining tables, chosen based on data size and indexes.
- **Example (PostgreSQL):**
  ```sql
  EXPLAIN SELECT * FROM orders JOIN users ON orders.user_id = users.id;
  -- Output: Nested Loop, Hash Join, or Merge Join
  ```

### 4. Subquery and CTE Plans
- **Description:** Query plans for subqueries and Common Table Expressions (CTEs).
- **Example (PostgreSQL):**
  ```sql
  EXPLAIN WITH recent AS (SELECT * FROM orders WHERE created_at > NOW() - INTERVAL '7 days') SELECT * FROM recent;
  ```

### 5. Parallel Query Plans
- **Description:** Database splits work across multiple CPU cores for faster execution.
- **Example (PostgreSQL):**
  ```sql
  EXPLAIN SELECT * FROM large_table;
  -- Output: Gather, Parallel Seq Scan
  ```

## Practice Examples in Node.js

### Viewing a Query Plan (PostgreSQL)
```js
const { Client } = require('pg');
async function explainQuery() {
  const client = new Client();
  await client.connect();
  const res = await client.query('EXPLAIN SELECT * FROM users WHERE age > 30');
  console.log(res.rows);
  await client.end();
}
explainQuery();
```

### Viewing a Query Plan (MySQL)
```js
const mysql = require('mysql2/promise');
async function explainQuery() {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  const [rows] = await conn.execute('EXPLAIN SELECT * FROM users WHERE age > 30');
  console.log(rows);
  await conn.end();
}
explainQuery();
```

## Key Concepts
- Cost estimation
- Join order
- Index usage
- Parallelism

## Tools
- EXPLAIN (SQL)
- Query analyzers

---

## Practice Node.js Project

You can practice query planning using the provided Node.js app:

1. Install dependencies (from project root):
   ```sh
   npm install express pg mysql2 dotenv
   ```
2. Set up your PostgreSQL or MySQL database and update .env as needed in the query-planning/ folder.
3. Run the app:
   ```sh
   node query-planning/app.js
   ```

4. Use GET requests to view query plans and advanced concepts:
  - PostgreSQL basic plan: `GET http://localhost:7000/plan/pg`
  - MySQL basic plan: `GET http://localhost:7000/plan/mysql`
  - **Cost estimation:** `GET http://localhost:7000/plan/pg/cost`
  - **Join order:** `GET http://localhost:7000/plan/pg/join-order`
  - **Index usage:** `GET http://localhost:7000/plan/pg/index-usage`
  - **Parallelism:** `GET http://localhost:7000/plan/pg/parallel`

This app demonstrates how to view and experiment with query plans in Node.js, PostgreSQL, and MySQL.
