const db = require("../config/firebase");

// GET expenses
const getExpenses = async (req, res) => {
    try {
        // Retrieve all expense documents from the "expenses" collection
        const snapshot = await db.collection("expenses").get();
        const expenses = [];

        // Iterate through each document in the snapshot and push the data into the expenses array
        snapshot.forEach((doc) => {
            expenses.push({
                id: doc.id,
                ...doc.data(),
            });
        });
        // Send the retrieved expenses data in the response
        res.status(200).json({
            success: true,
            message: "Expenses retrieved successfully",
            data: expenses,
        });
    // Handle any errors that occur during the retrieval process
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve expenses",
            error: error.message,
        });
    }
};
        
// POST expense
const createExpense = async (req, res) => {
    try {
      // Check if the request body is empty
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
          success: false,
          message: "Expense data is required",
        });
      }
      // Add the new expense document to the "expenses" collection
      const docRef = await db.collection("expenses").add(req.body);
      // Create a new expense object with the generated ID and request body data
      const newExpense = {
        id: docRef.id,
        ...req.body,
      };
      
      // Send the response with the newly created expense data
      res.status(201).json({
        success: true,
        message: "Expense created successfully",
        data: newExpense,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to create expense",
        error: error.message,
      });
    }
};

// PUT expense
const updateExpense = async (req, res) => {
    try {
        // Extract the expense ID from the request parameters
        const { id } = req.params;
        // Check if the request body is empty
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Updated expense data is required",
            });
        }
        // Get the expense document reference
        const expenseRef = db.collection("expenses").doc(id);
        // Check if the expense exists
        const expenseDoc = await expenseRef.get();
        // If the expense document does not exist, return a 404 response
        if (!expenseDoc.exists) {
            return res.status(404).json({
                success: false,
                message: "Expense not found",
            });
        }
        // Update the expense document with the new data
        await expenseRef.update(req.body);
        // Get the updated expense document
        const updatedDoc = await expenseRef.get();
        
        // Send updated expense data in the response
        res.status(200).json({
            success: true,
            message: "Expense updated successfully",
            data: {
                id: updatedDoc.id,
                ...updatedDoc.data(),
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update expense",
            error: error.message,
        });
    }   
};

// DELETE expense
const deleteExpense = async (req, res) => {
  try {
    // Extract the expense ID from the request parameters
    const { id } = req.params;
    const expenseRef = db.collection("expenses").doc(id);
    const expenseDoc = await expenseRef.get();
    // Check if the expense document exists before attempting to delete it
    if (!expenseDoc.exists) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }
    // Delete the expense document from the "expenses" collection
    await expenseRef.delete();
    // Send a success response after successful deletion 
    res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete expense",
      error: error.message,
    });
  }
};

module.exports = {
    getExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
};
    