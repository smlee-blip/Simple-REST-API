require("dotenv").config();

// Import the necessary Firebase Admin SDK modules
const { 
  initializeApp, 
  cert, 
} = require("firebase-admin/app");

// Import the Firestore module from Firebase Admin SDK
const { 
  getFirestore 
} = require("firebase-admin/firestore");

// Initialize Firebase Admin
initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  }),
});

// Initialize Cloud Firestore
const db = getFirestore();

module.exports = db;