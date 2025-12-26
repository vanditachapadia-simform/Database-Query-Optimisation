# Avoiding N+1 Query Problem

## What is N+1?
- Multiple queries for related data instead of batching or joining

## Solutions
- Batch queries
- Use JOINs
- Eager loading

## Node.js Practice
- See app.js/routes for N+1 vs batch/join examples.
