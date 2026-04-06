🚀 Scalable Task Manager API

A production-ready RESTful API for a multi-user Task Manager application built using Node.js, Express.js, and MongoDB. Designed with scalability, security, and clean architecture in mind.

🌐 Live Demo

API Base URL:
https://your-api-url.com (replace after deployment)

📌 Features
🔐 Authentication & Security
JWT-based authentication system
Password hashing using bcryptjs
Rate limiting to prevent brute-force attacks
Secure HTTP headers via helmet
Protected routes with middleware
📝 Task Management
Full CRUD operations for tasks
User-specific task isolation (multi-user support)
Task status tracking (pending, completed)
Pagination & filtering support
Clean and optimized database queries
⚙️ Developer Friendly
MVC architecture (Models, Controllers, Routes)
Input validation using express-validator
Centralized error handling
Clean and modular codebase
Ready-to-use .http file for API testing
🧠 Key Highlights
Scalable backend architecture following best practices
Secure authentication & authorization system
Performance optimization using pagination
Clean code separation for maintainability
Production-level middleware usage
🛠️ Technology Stack
Runtime: Node.js
Framework: Express.js
Database: MongoDB
ODM: Mongoose
📁 Project Structure
src/
 ├── controllers/     # Business logic
 ├── models/          # Database schemas
 ├── routes/          # API routes
 ├── middleware/      # Auth, validation, error handling
 ├── config/          # DB & environment configs
 └── app.js           # Entry point
⚙️ Requirements
Node.js v16+
MongoDB (Local or Cloud via Atlas)
🚀 Installation
1. Clone Repository
git clone <your-repo-link>
cd scalable_task_manager
2. Install Dependencies
npm install
3. Setup Environment Variables

Create a .env file:

PORT=5000
MONGO_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=your_secret_key
▶️ Running the Application
Development Mode
npm run dev
Production Mode
npm start
📬 API Endpoints
🔐 Authentication (/api/auth)
POST /register → Register user
POST /login → Login & get JWT
GET /profile → Get logged-in user
📋 Tasks (/api/tasks)
GET / → Get all tasks (filter + pagination supported)
POST / → Create task
GET /:id → Get single task
PUT /:id → Update task
DELETE /:id → Delete task
📦 Sample API Response
GET /api/tasks
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "661234abc",
      "title": "Learn DSA",
      "status": "pending",
      "createdAt": "2026-04-06T10:00:00.000Z"
    },
    {
      "_id": "661235def",
      "title": "Build Project",
      "status": "completed",
      "createdAt": "2026-04-05T09:00:00.000Z"
    }
  ]
}
🧪 API Testing

You can test APIs using:

VS Code REST Client extension
Postman

👉 Use the included requests.http file for quick testing

🖼️ Screenshots (Optional but Recommended)

Add screenshots of:

API responses
Postman testing
Terminal logs
🚀 Deployment

You can deploy this API using:

Render
Railway
MongoDB Atlas
🔮 Future Improvements
Role-Based Access Control (RBAC)
Task deadlines & reminders
Email notifications
Redis caching for performance
Docker containerization
API documentation using Swagger
🤝 Contributing

Contributions are welcome!
Feel free to fork the repo and submit a pull request.

📄 License

This project is licensed under the MIT License.

💡 Author

Developed by Syed Sameer
Passionate about Backend Development & Scalable Systems 🚀
