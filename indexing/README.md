## Practice Node.js Project

You can practice different types of indexing using the provided Node.js app:

1. Install dependencies (from project root):
  ```sh
  npm install express mysql2 dotenv
  ```
2. Set up your MySQL database and update .env as needed in the indexing/ folder.
3. Run the app:
  ```sh
  node indexing/app.js
  ```
4. Use POST requests to create indexes:
  - Single-column: `POST http://localhost:4000/index/single`
  - Composite: `POST http://localhost:4000/index/composite`
  - Unique: `POST http://localhost:4000/index/unique`
  - Full-text: `POST http://localhost:4000/index/fulltext`
  - Spatial: `POST http://localhost:4000/index/spatial`

This app demonstrates how to create and experiment with different index types in Node.js and MySQL.

# Indexing in Databases

Indexing is a technique to speed up data retrieval operations on a database table at the cost of additional space and maintenance time. Indexes are created on columns that are frequently used in WHERE clauses or as JOIN keys.

## Types of Indexes

### 1. Single-Column Index
**Description:** Index on a single column. Most common and simple.
**Example (MySQL):**
```sql
CREATE INDEX idx_name ON users(name);
```

### 2. Composite (Multi-Column) Index
**Description:** Index on two or more columns. Useful for queries filtering on multiple columns.
**Example (MySQL):**
```sql
CREATE INDEX idx_name_age ON users(name, age);
```

### 3. Unique Index
**Description:** Ensures all values in the indexed column(s) are unique.
**Example (MySQL):**
```sql
CREATE UNIQUE INDEX idx_email ON users(email);
```

### 4. Full-Text Index
**Description:** Used for efficient text searching (e.g., searching within articles or descriptions).
**Example (MySQL):**
```sql
CREATE FULLTEXT INDEX idx_content ON articles(content);
```

### 5. Spatial Index
**Description:** Used for indexing spatial data (e.g., coordinates, GIS data).
**Example (MySQL):**
```sql
CREATE SPATIAL INDEX idx_location ON places(location);
```

## Practice Examples in Node.js

### Creating a Single-Column Index (mysql2)
```js
const mysql = require('mysql2/promise');
async function createSingleIndex() {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  await conn.execute('CREATE INDEX idx_name ON users(name)');
  console.log('Single-column index created!');
  await conn.end();
}
createSingleIndex();
```

### Creating a Composite Index (mysql2)
```js
const mysql = require('mysql2/promise');
async function createCompositeIndex() {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  await conn.execute('CREATE INDEX idx_name_age ON users(name, age)');
  console.log('Composite index created!');
  await conn.end();
}
createCompositeIndex();
```

### Creating a Unique Index (mysql2)
```js
const mysql = require('mysql2/promise');
async function createUniqueIndex() {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  await conn.execute('CREATE UNIQUE INDEX idx_email ON users(email)');
  console.log('Unique index created!');
  await conn.end();
}
createUniqueIndex();
```

### Creating a Full-Text Index (mysql2)
```js
const mysql = require('mysql2/promise');
async function createFullTextIndex() {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  await conn.execute('CREATE FULLTEXT INDEX idx_content ON articles(content)');
  console.log('Full-text index created!');
  await conn.end();
}
createFullTextIndex();
```

### Creating a Spatial Index (mysql2)
```js
const mysql = require('mysql2/promise');
async function createSpatialIndex() {
  const conn = await mysql.createConnection({host:'localhost', user:'root', database:'test'});
  await conn.execute('CREATE SPATIAL INDEX idx_location ON places(location)');
  console.log('Spatial index created!');
  await conn.end();
}
createSpatialIndex();
```

## When to Use Indexes
- On columns used in WHERE, JOIN, ORDER BY
- For large tables with frequent read operations

## Drawbacks
- Slower writes (INSERT/UPDATE/DELETE)
- Extra storage required
