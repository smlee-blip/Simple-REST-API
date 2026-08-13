# Node-REST-API Assignment
Author: Seung Min Lee

- A simple REST API built with Node.js, Express, and Cloud Firestore.
- This project demonstrates fundamental back-end development concepts, including REST API design, CRUD operations, Firebase integration, environment variable management, error handling, and modular code organization.
- GitHub repository URL: https://github.com/smlee-blip/Simple-REST-API.git
- Live Vercel URL: https://simple-rest-api-five.vercel.app/

# Features
- Create, read, update, and delete users
- Create, read, update, and delete expenses
- Create, read, update, and delete income
- Store and retrieve data using Cloud Firestore
- Handle invalid requests and database errors
- Use environment variables for sensitive configuration
- Organize application logic using routes, controllers, and config files
- Return consistent JSON responses for successful and unsuccessful requests

# Technologies Used
- Node.js
- Express.js
- Firebase Admin SDK
- Cloud Firestore
- dotenv
- JavaScript
- npm
- Thunder Client for API testing

# Code Organization
The project separates responsibilities into different modules:
1. routes/ defines API endpoints and HTTP methods.
2. controllers/ contains the logic for CRUD operations.
3. config/firebase.js initializes Firebase Admin and Cloud Firestore.
4. server.js configures Express, connects the routes, and starts the server.
This structure helps keep the code organized, readable, and easier to maintain.

# Project Structure
Node-REST-API Assignment
|
|---- config/
|      |---- firebase.js
|
|---- controllers/
|      |---- expensesController.js
|      |---- incomeController.js
|      |---- usersController.js
|
|---- routes/
|      |---- expensesRoutes.js
|      |---- incomeRoutes.js
|      |---- usersRoutes.js
|
|---- .env                          // not committed
|---- .env.example
|---- .gitignore
|---- package-lock.json
|---- package.json
|---- README.md
|---- server.js                    
|---- serviceAccountKey.json        // not committed
   
NOTE: .env and serviceAccountKey.json contain sensitive information and should not be uploaded to GitHub.

# Prerequisites
- Before running the application, make sure the following are installed or available:
    - Node.js
    - npm
    - Firebase project
    - Cloud Firestore enabled in the Firebase project
    - Firebase service account private key

# Installation
1. Clone the repository and open the project folder.
 git clone https://github.com/smlee-blip/Simple-REST-API.git
- Navigate to the project directory
 cd Simple-REST-API
2. Install the required dependencies:
 npm install
  : This installs the dependencies listed in package.json.
  : The main dependencies used in this project are: express, firebase-admin, dotenv
3. Create a Firebase project and enable Cloud Firestore.
4. Generate a Firebase Admin SDK private key from:
- Firebase Console
    → Project Settings
    → Service Accounts
    → Firebase Admin SDK
    → Generate New Private Key
- Download the generated JSON file
- Rename the downloaded file to:
    serviceAccountKey.json
- Place it in the project root directory.

# Environment Variables 
1. Create .env file in the root directory of the project.
2. Add the following:
   PORT=3000
   GOOGLE_APPLICATION_CREDENTIALS=./serviceAccountKey.json
3. .env.example file is included to show which environment variables are required.
 .env.example
   PORT=3000
   GOOGLE_APPLICATION_CREDENTIALS=./serviceAccountKey.json

# Run the Application
- Start the server with:
    npm start
  or:
    node server.js
- The API will run at:
  http://localhost:3000
- A successful startup should display in the terminal:
  Server is running on port 3000
  API URL: http://localhost:3000

# API Overview
The root endpoint (`GET /`) provides a description of the API and the available endpoints.

# API Endpoints
1. users
| Method | Endpoint | Description |
|---|---|---|
| GET | `/users` | Retrieve all users |
| POST | `/users` | Add a new user |
| PUT | `/users/:id` | Update a user |
| DELETE | `/users/:id` | Delete a user |
2. expenses
| Method | Endpoint | Description |
|---|---|---|
| GET | `/expenses` | Retrieve all expenses |
| POST | `/expenses` | Add a new expense |
| PUT | `/expenses/:id` | Update a expense |
| DELETE | `/expenses/:id` | Delete a expense |
3. income
| Method | Endpoint | Description |
|---|---|---|
| GET | `/income` | Retrieve all income |
| POST | `/income` | Add a new income |
| PUT | `/income` | Update a income |
| DELETE | `/income` | Delete a income |

# Firestore
Firestore automatically generates a unique document ID when a new user, expense, or income record is created.

# Error Handling
The API includes error handling for:
- Empty request bodies
- Invalid or nonexistent document IDs
- Database or server operation failures
- Invalid API endpoints

# Testing
- The API endpoints can be tested using Thunder Client.
- For each resource, test the following operations:
 1. POST → Create a record 
 2. GET → Confirm the record was created 
 3. PUT → Update the record using its document ID 
 4. GET → Confirm the changes 
 5. DELETE → Delete the record using its document ID 
 6. GET → Confirm the record was removed
- This confirms that records can be created, retrieved, updated, and deleted successfully.

# Security
Sensitive Firebase credentials are not committed to the repository.
- The .gitignore file includes:
 node_modules/
 .env
 serviceAccountKey.json
 *.log
- Before pushing the project to GitHub, verify that .env and serviceAccountKey.json are not being tracked.