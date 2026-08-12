require("dotenv").config();

const express = require("express");

// Import route files 
const usersRoutes = require("./routes/usersRoutes");
const expensesRoutes = require("./routes/expensesRoutes");
const incomeRoutes = require("./routes/incomeRoutes");

// Initialize Express app
const app = express();

// Allow Express to read JSON data from request bodies
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Simple REST API using Node.js, Express, and Firestore",
    endpoints: {
      users: [
        "GET /users",
        "POST /users",
        "PUT /users/:id",
        "DELETE /users/:id",
      ],
      expenses: [
        "GET /expenses",
        "POST /expenses",
        "PUT /expenses/:id",
        "DELETE /expenses/:id",
      ],
      income: [
        "GET /income",
        "POST /income",
        "PUT /income/:id",
        "DELETE /income/:id",
      ],
    },
  });
});

// API routes
app.use("/users", usersRoutes);
app.use("/expenses", expensesRoutes);
app.use("/income", incomeRoutes);

// Invalid endpoint handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
  });
});

// Start the server
const PORT = process.env.PORT || 3000;

// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API URL: http://localhost:${PORT}`);
});