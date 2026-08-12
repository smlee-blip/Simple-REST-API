require("dotenv").config();

// Import the necessary Firebase Admin SDK modules
const { 
  initializeApp, 
  applicationDefault 
} = require("firebase-admin/app");

// Import the Firestore module from Firebase Admin SDK
const { 
  getFirestore 
} = require("firebase-admin/firestore");

// Initialize Firebase Admin
initializeApp({
  credential: applicationDefault(),
});

// Initialize Cloud Firestore
const db = getFirestore();

module.exports = db;