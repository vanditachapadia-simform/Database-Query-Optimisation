
# Joins Optimization

Joins combine rows from two or more tables based on related columns. Choosing the right join type and conditions is crucial for performance and correctness.

## Types of Joins & Examples

### 1. INNER JOIN
- **Description:** Returns rows when there is a match in both tables.
- **SQL Example:**
	```sql
	SELECT * FROM orders INNER JOIN users ON orders.user_id = users.id;
	```
- **Node.js Example:**
	```js
	const [rows] = await conn.execute('SELECT * FROM orders INNER JOIN users ON orders.user_id = users.id');
	```

### 2. LEFT JOIN (LEFT OUTER JOIN)
- **Description:** Returns all rows from the left table, and matched rows from the right table. Unmatched right rows are NULL.
- **SQL Example:**
	```sql
	SELECT * FROM users LEFT JOIN orders ON users.id = orders.user_id;
	```
- **Node.js Example:**
	```js
	const [rows] = await conn.execute('SELECT * FROM users LEFT JOIN orders ON users.id = orders.user_id');
	```

### 3. RIGHT JOIN (RIGHT OUTER JOIN)
- **Description:** Returns all rows from the right table, and matched rows from the left table. Unmatched left rows are NULL.
- **SQL Example:**
	```sql
	SELECT * FROM orders RIGHT JOIN users ON orders.user_id = users.id;
	```
- **Node.js Example:**
	```js
	const [rows] = await conn.execute('SELECT * FROM orders RIGHT JOIN users ON orders.user_id = users.id');
	```

### 4. FULL JOIN (FULL OUTER JOIN)
- **Description:** Returns all rows when there is a match in one of the tables. Not supported in MySQL directly, but can be emulated.
- **SQL Example (MySQL Emulation):**
	```sql
	SELECT * FROM users LEFT JOIN orders ON users.id = orders.user_id
	UNION
	SELECT * FROM users RIGHT JOIN orders ON users.id = orders.user_id;
	```
- **Node.js Example:**
	```js
	const [rows] = await conn.query(`SELECT * FROM users LEFT JOIN orders ON users.id = orders.user_id
		UNION
		SELECT * FROM users RIGHT JOIN orders ON users.id = orders.user_id`);
	```

### 5. CROSS JOIN
- **Description:** Returns the Cartesian product of both tables (every combination).
- **SQL Example:**
	```sql
	SELECT * FROM users CROSS JOIN orders;
	```
- **Node.js Example:**
	```js
	const [rows] = await conn.execute('SELECT * FROM users CROSS JOIN orders');
	```

## Join Order and Conditions
- The order of joins and the use of ON conditions can affect performance and result set size.
- Always use ON to avoid accidental Cartesian joins.

## Avoiding Cartesian Joins
- Always specify join conditions to prevent huge result sets.

## Node.js Practice
- See app.js for join examples and query plans.
