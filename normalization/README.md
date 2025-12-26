
# Normalization & Denormalization

## What is Normalization?
Normalization is the process of structuring a relational database to minimize redundancy and improve data integrity. It involves dividing large tables into smaller, related tables and defining relationships between them.

## Types of Normal Forms

### 1. First Normal Form (1NF)
- **Rule:** Eliminate repeating groups; each field contains only atomic (indivisible) values.
- **Example:**
	- Not 1NF: `{ id: 1, phones: ['123', '456'] }`
	- 1NF: `{ id: 1, phone: '123' }`, `{ id: 1, phone: '456' }`

### 2. Second Normal Form (2NF)
- **Rule:** Be in 1NF and remove partial dependencies (no non-prime attribute is dependent on a part of a candidate key).
- **Example:**
	- Not 2NF: `{ order_id, product_id, product_name }`
	- 2NF: Split into `orders(order_id, product_id)` and `products(product_id, product_name)`

### 3. Third Normal Form (3NF)
- **Rule:** Be in 2NF and remove transitive dependencies (non-prime attributes depend only on candidate keys).
- **Example:**
	- Not 3NF: `{ student_id, advisor_id, advisor_name }`
	- 3NF: Split into `students(student_id, advisor_id)` and `advisors(advisor_id, advisor_name)`

### 4. Boyce-Codd Normal Form (BCNF)
- **Rule:** Every determinant is a candidate key (a stricter version of 3NF).
- **Example:**
	- Not BCNF: `{ course, instructor, room }` where instructor teaches only one course, but a course can have multiple instructors.

## Denormalization
Denormalization is the process of combining tables to improve read performance at the cost of introducing redundancy. It is often used in analytics or read-heavy workloads.

### Example: Denormalizing for Performance
- Combine user and address tables for faster reads

## When to Use
- Normalize for data integrity and update efficiency
- Denormalize for read-heavy workloads

---

## Practice Node.js Project

You can practice normalization and denormalization using the provided Node.js app:

1. Install dependencies (from project root):
	 ```sh
	 npm install express mysql2 dotenv
	 ```
2. Set up your MySQL database and update .env as needed in the normalization/ folder.
3. Run the app:
	 ```sh
	 node normalization/app.js
	 ```
4. Use POST requests to create normalized and denormalized tables:
	 - 1NF: `POST http://localhost:5000/normalize/1nf`
	 - 2NF: `POST http://localhost:5000/normalize/2nf`
	 - 3NF: `POST http://localhost:5000/normalize/3nf`
	 - BCNF: `POST http://localhost:5000/normalize/bcnf`
	 - Denormalize: `POST http://localhost:5000/normalize/denormalize`

This app demonstrates how to create and experiment with different normalization forms and denormalization in Node.js and MySQL.
