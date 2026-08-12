const db = require("../config/firebase");

// GET income
const getIncome = async (req, res) => {
    try {
        // Retrieve all income documents from the "income" collection
        const snapshot = await db.collection("income").get();
        const income = [];
        
        // Iterate through each document in the snapshot and push the data into the income array
        snapshot.forEach((doc) => {
            income.push({
                id: doc.id,
                ...doc.data(),
            });
        });
        // Send the retrieved income data in the response
        res.status(200).json({
            success: true,
            message: "Income retrieved successfully",
            data: income,
        });
    // Handle any errors that occur during the retrieval process
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve income",
            error: error.message,
        });
    }
};
        
// POST income
const createIncome = async (req, res) => {
    try {
      // Check if the request body is empty
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
          success: false,
          message: "Income data is required",
        });
      }
      // Add the new income document to the "income" collection
      const docRef = await db.collection("income").add(req.body);
      // Create a new income object with the generated ID and request body data
      const newIncome = {
        id: docRef.id,
        ...req.body,
      };
      
      // Send the response with the newly created income data
      res.status(201).json({
        success: true,
        message: "Income created successfully",
        data: newIncome,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to create income",
        error: error.message,
      });
    }
};

// PUT income
const updateIncome = async (req, res) => {
    try {
        // Extract the income ID from the request parameters
        const { id } = req.params;
        // Check if the request body is empty
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Updated income data is required",
            });
        }
        // Get the income document reference
        const incomeRef = db.collection("income").doc(id);
        // Check if the income exists
        const incomeDoc = await incomeRef.get();
        // If the income document does not exist, return a 404 response
        if (!incomeDoc.exists) {
            return res.status(404).json({
                success: false,
                message: "Income not found",
            });
        }
        // Update the income document with the new data
        await incomeRef.update(req.body);
        // Get the updated income document
        const updatedDoc = await incomeRef.get();
        
        // Send updated income data in the response
        res.status(200).json({
            success: true,
            message: "Income updated successfully",
            data: {
                id: updatedDoc.id,
                ...updatedDoc.data(),
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update income",
            error: error.message,
        });
    }   
};

// DELETE income
const deleteIncome = async (req, res) => {
  try {
    // Extract the income ID from the request parameters
    const { id } = req.params;
    const incomeRef = db.collection("income").doc(id);
    const incomeDoc = await incomeRef.get();
    // Check if the income document exists before attempting to delete it
    if (!incomeDoc.exists) {
      return res.status(404).json({
        success: false,
        message: "Income not found",
      });
    }
    // Delete the income document from the "income" collection
    await incomeRef.delete();
    // Send a success response after successful deletion
    res.status(200).json({
      success: true,
      message: "Income deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete income",
      error: error.message,
    });
  }
};

module.exports = {
    getIncome,
    createIncome,
    updateIncome,
    deleteIncome,
};
    