# MongoDB Complex Aggregation Lab

## Overview

This lab demonstrates complex aggregation pipelines in MongoDB using:

- $group
- $match
- $project
- $unwind
- $sort

---

# Setup

## Start MongoDB

```bash
mongod
```

## Open Mongo Shell

```bash
mongosh
```

## Create Database

```javascript
use salesData
```

---

# Import Data

Run:

```bash
mongoimport --db salesData --collection transactions --file sales.json --jsonArray
```

---

# Verify Data

```javascript
db.transactions.find().limit(5)
```

---

# Step 1 - Group Customer Spending

Calculates total spending for each customer.

---

# Step 2 - Filter Customers

Displays customers with spending greater than 500.

---

# Step 3 - Project Fields

Displays only customerId and total.

---

# Step 4 - Add Categories Array

Adds categories field into documents.

---

# Step 5 - Unwind Array

Breaks category arrays into separate documents.

---

# Step 6 - Sort Results

Sorts total spending descending.

---

# Validation

- Total spending calculated correctly
- Filtering works
- Projection works
- Unwind works
- Sorting works

---

# Troubleshooting

## mongoimport not recognized

Add MongoDB tools to PATH.

## No data found

Run:

```javascript
use salesData
```

---

# Author

Riyan