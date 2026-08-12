const express = require("express");

// Import the necessary controller functions from the incomeController.js file
const {
    getIncome,
    createIncome,
    updateIncome,
    deleteIncome,   
} = require("../controllers/incomeController");

// Create a new router instance 
const router = express.Router();

// GET income
router.get("/", getIncome);

// POST income
router.post("/", createIncome);

// PUT income
router.put("/:id", updateIncome);

// DELETE income
router.delete("/:id", deleteIncome);

module.exports = router;
