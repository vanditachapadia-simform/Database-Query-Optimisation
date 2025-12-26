## Practice Node.js Project

You can practice caching mechanisms using the provided Node.js app:

1. Install dependencies (from project root):
  ```sh
  npm install express node-cache redis
  ```
2. Start Redis server (if using Redis caching):
  ```sh
  redis-server
  ```
3. Run the app:
  ```sh
  node caching/app.js
  ```
4. Try endpoints in your browser or with curl:
  - In-memory cache: [http://localhost:3000/user/memory/1](http://localhost:3000/user/memory/1)
  - Redis cache: [http://localhost:3000/user/redis/1](http://localhost:3000/user/redis/1)

This app demonstrates both in-memory and Redis-based caching in Node.js.
## Practice Examples

### In-Memory Caching (node-cache)
```js
const NodeCache = require('node-cache');
const cache = new NodeCache();
// Set value
cache.set('greeting', 'Hello, World!', 60); // expires in 60s
// Get value
console.log(cache.get('greeting'));
```

### Distributed Caching (Redis)
```js
const redis = require('redis');
const client = redis.createClient();
client.set('user:2', JSON.stringify({ name: 'Bob' }));
client.get('user:2', (err, reply) => {
  if (reply) console.log('Distributed cache hit:', JSON.parse(reply));
  client.quit();
});
```

### Write-Through Caching (Pseudo-logic)
```js
async function writeThroughSet(key, value, db, cache) {
  await db.save(key, value); // Save to DB
  cache.set(key, value);    // Save to cache
}
```

### Write-Back (Write-Behind) Caching (Pseudo-logic)
```js
async function writeBackSet(key, value, db, cache) {
  cache.set(key, value);
  setTimeout(() => db.save(key, value), 1000); // Async write to DB
}
```

### Application-Level Caching (API Response)
```js
let apiCache = {};
async function getExpensiveData() {
  if (apiCache['expensive']) return apiCache['expensive'];
  // Simulate expensive operation
  const data = await fetchExpensiveData();
  apiCache['expensive'] = data;
  return data;
}
```
# Caching in Databases

Caching stores frequently accessed data in memory to reduce database load and improve response times. Common caching solutions include Redis and Memcached.

## Types of Caching Mechanisms

### 1. In-Memory Caching
**Description:** Stores data in the memory of the application process (e.g., Node.js process memory, or using libraries like `node-cache`).
**Use Case:** Small datasets, single-server apps, session storage, fast lookups.

### 2. Distributed Caching
**Description:** Uses external systems like Redis or Memcached to cache data across multiple servers.
**Use Case:** Scalable web apps, microservices, shared cache for multiple app instances.

### 3. Write-Through Caching
**Description:** Data is written to the cache and the database simultaneously. Ensures cache is always up-to-date.
**Use Case:** Read-heavy workloads where consistency is important.

### 4. Write-Back (Write-Behind) Caching
**Description:** Data is written to the cache first, and then asynchronously persisted to the database.
**Use Case:** High write throughput, when occasional data loss is acceptable.

### 5. Application-Level Caching
**Description:** Caching at the application logic level, such as storing computed results or API responses.
**Use Case:** Expensive computations, third-party API calls, template rendering.

## Example: Using Redis for Caching
## Example: Using Redis for Caching
```js
const redis = require('redis');
const client = redis.createClient();
client.on('connect', () => console.log('Connected to Redis'));

// Set cache
client.set('user:1', JSON.stringify({ name: 'Alice' }));
// Get cache
client.get('user:1', (err, reply) => {
  if (reply) console.log('Cache hit:', JSON.parse(reply));
  else console.log('Cache miss');
  client.quit();
});
```

## When to Use Caching
 - To reduce load on primary databases
 - To improve scalability and response times

## Drawbacks
 - Increased infrastructure complexity (for distributed caches)
 - Potential for data inconsistency if not managed properly
