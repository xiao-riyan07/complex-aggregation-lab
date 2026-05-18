// =====================================
// MONGODB COMPLEX AGGREGATION LAB
// =====================================

// =====================================
// STEP 0 - CREATE DATABASE
// =====================================

// use salesData

// =====================================
// STEP 1 - CHECK DATA
// =====================================

// db.transactions.find().limit(5)

// =====================================
// STEP 2 - TOTAL SPENDING PER CUSTOMER
// =====================================

db.transactions.aggregate([
  {
    $group: {
      _id: "$customerId",
      totalSpending: {
        $sum: {
          $multiply: ["$quantity", "$price"],
        },
      },
    },
  },
]);

// =====================================
// EXPECTED OUTPUT
// =====================================

/*
[
  { "_id": "A123", "totalSpending": 2575 },
  { "_id": "B456", "totalSpending": 350 },
  { "_id": "C789", "totalSpending": 1380 },
  { "_id": "D012", "totalSpending": 150 },
  { "_id": "E345", "totalSpending": 60 }
]
*/

// =====================================
// STEP 3 - FILTER CUSTOMER > 500
// =====================================

db.transactions.aggregate([
  {
    $group: {
      _id: "$customerId",
      totalSpending: {
        $sum: {
          $multiply: ["$quantity", "$price"],
        },
      },
    },
  },
  {
    $match: {
      totalSpending: { $gt: 500 },
    },
  },
]);

// =====================================
// EXPECTED OUTPUT
// =====================================

/*
[
  { "_id": "A123", "totalSpending": 2575 },
  { "_id": "C789", "totalSpending": 1380 }
]
*/

// =====================================
// STEP 4 - PROJECT FIELD
// =====================================

db.transactions.aggregate([
  {
    $group: {
      _id: "$customerId",
      totalSpending: {
        $sum: {
          $multiply: ["$quantity", "$price"],
        },
      },
    },
  },
  {
    $match: {
      totalSpending: { $gt: 500 },
    },
  },
  {
    $project: {
      _id: 0,
      customerId: "$_id",
      total: "$totalSpending",
    },
  },
]);

// =====================================
// EXPECTED OUTPUT
// =====================================

/*
[
  { "customerId": "A123", "total": 2575 },
  { "customerId": "C789", "total": 1380 }
]
*/

// =====================================
// STEP 5 - ADD CATEGORY ARRAY
// =====================================

db.transactions.updateMany({}, [
  {
    $set: {
      categories: {
        $cond: {
          if: { $gt: ["$price", 500] },
          then: ["expensive", "electronics"],
          else: ["cheap", "accessories"],
        },
      },
    },
  },
]);

// =====================================
// CHECK UPDATED DOCUMENT
// =====================================

// db.transactions.findOne()

// =====================================
// STEP 6 - UNWIND ARRAY
// =====================================

db.transactions.aggregate([
  {
    $unwind: "$categories",
  },
  {
    $group: {
      _id: "$categories",
      count: { $sum: 1 },
    },
  },
]);

// =====================================
// EXPECTED OUTPUT
// =====================================

/*
[
  { "_id": "cheap", "count": 6 },
  { "_id": "accessories", "count": 6 },
  { "_id": "expensive", "count": 4 },
  { "_id": "electronics", "count": 4 }
]
*/

// =====================================
// STEP 7 - SORT RESULT
// =====================================

db.transactions.aggregate([
  {
    $group: {
      _id: "$customerId",
      totalSpending: {
        $sum: {
          $multiply: ["$quantity", "$price"],
        },
      },
    },
  },
  {
    $match: {
      totalSpending: { $gt: 500 },
    },
  },
  {
    $project: {
      _id: 0,
      customerId: "$_id",
      total: "$totalSpending",
    },
  },
  {
    $sort: {
      total: -1,
    },
  },
]);

// =====================================
// EXPECTED OUTPUT
// =====================================

/*
[
  { "customerId": "A123", "total": 2575 },
  { "customerId": "C789", "total": 1380 }
]
*/
