# SQL vs NoSQL: Best Practices

## SQL Databases
- Use normalization for data integrity
- Leverage indexes for performance
- Use transactions for consistency

## NoSQL Databases
- Design schema for queries (denormalize as needed)
- Use appropriate data models (document, key-value, etc.)
- Leverage built-in sharding and replication

## Example: MongoDB Query
```js
const { MongoClient } = require('mongodb');
async function findUser() {
  const client = new MongoClient('mongodb://localhost:27017');
  await client.connect();
  const db = client.db('test');
  const user = await db.collection('users').findOne({ name: 'Alice' });
  console.log(user);
  await client.close();
}
findUser();
```

## When to Use Which
- SQL: Structured data, complex queries, transactions
- NoSQL: Flexible schema, high scalability, big data
