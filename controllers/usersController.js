const db = require("../config/firebase");

// GET users
const getUsers = async (req, res) => {
    try {
        // Retrieve all user documents from the "users" collection
        const snapshot = await db.collection("users").get();
        const users = [];
        
        // Iterate through each document in the snapshot and push the data into the users array
        snapshot.forEach((doc) => {
            users.push({
                id: doc.id,
                ...doc.data(),
            });
        });
        // Send the retrieved users data in the response
        res.status(200).json({
            success: true,
            message: "Users retrieved successfully",
            data: users,
        });
    // Handle any errors that occur during the retrieval process    
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve users",
            error: error.message,
        });
    }
};
        
// POST user
const createUser = async (req, res) => {
    try {
      // Check if the request body is empty
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
          success: false,
          message: "User data is required",
        });
      }
      // Add the new user document to the "users" collection
      const docRef = await db.collection("users").add(req.body);
      // Create a new user object with the generated ID and request body data
      const newUser = {
        id: docRef.id,
        ...req.body,
      };
      
      // Send the response with the newly created user data
      res.status(201).json({
        success: true,
        message: "User created successfully",
        data: newUser,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to create user",
        error: error.message,
      });
    }
};

// PUT user
const updateUser = async (req, res) => {
    try {
        // Extract the user ID from the request parameters
        const { id } = req.params;
        // Check if the request body is empty
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Updated user data is required",
            });
        }
        // Get the user document reference 
        const userRef = db.collection("users").doc(id);
        // Check if the user exists
        const userDoc = await userRef.get();
        // If the user document does not exist, return a 404 response
        if (!userDoc.exists) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        // Update the user document with the new data
        await userRef.update(req.body);
        // Get theupdated user document
        const updatedDoc = await userRef.get();
        
        // Send updated user data in the response
        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: {
                id: updatedDoc.id,
                ...updatedDoc.data(),
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update user",
            error: error.message,
        });
    }   
};

// DELETE user
const deleteUser = async (req, res) => {
  try {
    // Extract the user ID from the request parameters
    const { id } = req.params;
    const userRef = db.collection("users").doc(id);
    const userDoc = await userRef.get();
    
    // Check if the user document exists before attempting to delete it 
    if (!userDoc.exists) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    // Delete the user document from the "users" collection
    await userRef.delete();
    // Send a success response after successful deletion 
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete user",
      error: error.message,
    });
  }
};

module.exports = {
    getUsers,
    createUser,
    updateUser,
    deleteUser,
};
    