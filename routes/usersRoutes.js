const express = require("express");

// Import the necessary controller functions from the usersController.js file 
const {
    getUsers,
    createUser,
    updateUser,
    deleteUser, 
} = require("../controllers/usersController");

// Create a new router instance
const router = express.Router();

// GET users
router.get("/", getUsers);

// POST user
router.post("/", createUser);

// PUT user
router.put("/:id", updateUser);

// DELETE user
router.delete("/:id", deleteUser);

module.exports = router;