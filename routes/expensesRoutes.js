const express = require("express");

// Import the necessary controller functions from the expensesController.js file
const {
    getExpenses,
    createExpense,
    updateExpense,
    deleteExpense,   
} = require("../controllers/expensesController");

// Create a new router instance 
const router = express.Router();

// GET expenses
router.get("/", getExpenses);

// POST expense
router.post("/", createExpense);

// PUT expense
router.put("/:id", updateExpense);

// DELETE expense
router.delete("/:id", deleteExpense);

module.exports = router;
