# User Management System

A full-stack web application for managing users, built with React frontend and Node.js/Express backend.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![React](https://img.shields.io/badge/Frontend-React-blue)
![Node.js](https://img.shields.io/badge/Backend-Node.js-green)
![Express](https://img.shields.io/badge/Server-Express-lightgrey)

## 🚀 Features

- **User CRUD Operations**: Create, Read, Update, and Delete users
- **Modern UI**: Responsive React components with intuitive interface
- **RESTful API**: Clean backend API with Express.js
- **Form Validation**: Client and server-side validation
- **Success Feedback**: User-friendly notifications and messages
- **Environment Configuration**: Secure configuration using environment variables

## 📁 Project Structure
```
USER_MANAGEMENT_SYSTEM/
├── client/ # React Frontend
│ ├── src/
│ │ ├── components/ # React components (adduser, edituser, getuser, success)
│ │ ├── assets/ # Images, icons, and static files
│ │ ├── App.jsx # Main application component
│ │ └── main.jsx # Application entry point
│ ├── public/ # Static public assets
│ └── vite.config.js # Vite configuration
├── server/ # Node.js Backend
│ ├── Controller/ # Business logic for routes
│ ├── Middleware/ # Custom middleware functions
│ ├── Model/ # Database models and schemas
│ ├── Routes/ # API route definitions
│ ├── views/ # Server-side templates (if any)
│ ├── index.js # Server entry point
│ └── .env # Environment variables
└── README.md # Project documentation
```


## 🛠️ Technologies Used

### Frontend
- **React** - UI library
- **Vite** - Build tool and development server
- **CSS** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (or your preferred DB)
- **Environment Variables** - Configuration management

## 📋 Prerequisites

Before running this project, make sure you have installed:

- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)
- **MongoDB** (or your preferred database)

## ⚡ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/qwertykaran/User-Management-System.git
cd User-Management-System
```
Backend Setup
```
# Navigate to server directory
cd server
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env  # If you have an example file
# Or create .env file manually and add:
# PORT=5000
# DB_URI=your_database_connection_string

# Start the backend server
npm start
# or for development with auto-restart
npm run dev
```
The backend will run on http://localhost:5000
Frontend Setup
```

# Open a new terminal and navigate to client directory
cd client

# Install dependencies
npm install

# Start the development server
npm run dev

```
The frontend will run on http://localhost:5173


## 🔧 Configuration
# Environment Variables
Create a .env file in the server directory with the following variables:

```
PORT=5000
DB_URI=mongodb://localhost:27017/user_management
# Add other variables as needed for your database and authentication
```
## Database Setup
Install MongoDB locally or use a cloud service like MongoDB Atlas

Update the DB_URI in your .env file with your connection string

## 🎯 Usage
Access the Application: Open your browser and go to http://localhost:5173

Add Users: Use the "Add User" form to create new users

View Users: Browse the user list in the "Get User" section

Edit Users: Click edit buttons to modify user information

Delete Users: Remove users using the delete functionality

## 📚 API Endpoints
Method	Endpoint	Description
GET	/api/users	Get all users
GET	/api/users/:id	Get user by ID
POST	/api/users	Create a new user
PUT	/api/users/:id	Update a user
DELETE	/api/users/:id	Delete a user

## 🚀 Deployment
Frontend Deployment (Vercel/Netlify)
```
cd client
npm run build
```
Upload the dist folder to your hosting service.

## Backend Deployment (Heroku/Railway)

```
cd server
# Set environment variables in your hosting platform
# Deploy using your preferred method
```
## 🤝 Contributing
Fork the project

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Author
qwertykaran
