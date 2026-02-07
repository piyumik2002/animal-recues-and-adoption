# 🐾 Animal Rescue & Adoption Platform

A full-stack web application designed to connect animal rescue organizations with potential adopters. This platform allows users to post animals available for adoption and facilitates the adoption process through a user-friendly interface.

---

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technologies & Tools](#technologies--tools)
4. [Architecture](#architecture)
5. [Project Structure](#project-structure)
6. [API Documentation](#api-documentation)
7. [Development Methodology](#development-methodology)
8. [Getting Started](#getting-started)
9. [Installation & Setup](#installation--setup)

---

## 🎯 Project Overview

**Animal Rescue & Adoption Platform** is a modern web application built to streamline the animal rescue and adoption process. The platform connects animal rescue organizations with potential adopters, making it easy to post animals available for adoption and find the perfect pet.

### Project Goals:
- Provide a user-friendly platform for posting animals available for adoption
- Enable users to search and filter animals by location (district, town)
- Facilitate secure user authentication and account management
- Support image uploads for animal listings
- Create a safe and organized adoption matching system

---

## ✨ Features

### User Management
✅ **User Registration** - Create new account with email and password  
✅ **User Login** - Secure authentication with bcryptjs password hashing  
✅ **Session Management** - Persistent login using localStorage  
✅ **Protected Routes** - Role-based access control for authenticated users  

### Animal Posting & Management
✅ **Add Animal Post** - Create new animal listings with details and images  
✅ **View All Animals** - Browse all available animals with latest posts first  
✅ **View Animal Details** - Access comprehensive information about each animal  
✅ **Delete Posts** - Remove animal listings from the platform  
✅ **Image Upload** - Upload and store animal photos on the server  

### Search & Filtering
✅ **Location-based Search** - Filter animals by district and town  
✅ **Animal Information** - Filter by species, breed, age, and condition  
✅ **Sort by Date** - View newest posts first  

### Responsive Design
✅ **Mobile Optimized** - Fully responsive UI for all devices  
✅ **Modern UI** - Clean and intuitive user interface  

---

## 🛠️ Technologies & Tools

### Frontend Technologies
| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 19.2.0 | UI framework for building interactive components |
| **Vite** | 7.2.4 | Next-generation build tool and dev server |
| **React Router DOM** | 7.12.0 | Client-side routing and navigation |
| **React Context API** | Built-in | State management for authentication |
| **ESLint** | 9.39.1 | Code quality and linting |
| **CSS3** | Built-in | Styling and responsive design |

### Backend Technologies
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | LTS | JavaScript runtime for server |
| **Express.js** | 5.2.1 | Web framework for building APIs |
| **MongoDB** | Latest | NoSQL database for data storage |
| **Mongoose** | 9.1.5 | ODM (Object Data Modeling) for MongoDB |
| **Nodemon** | 3.1.11 | Auto-reload server during development |

### Security & Authentication
| Library | Version | Purpose |
|---------|---------|---------|
| **bcryptjs** | 3.0.3 | Password hashing and encryption |
| **jsonwebtoken** | 9.0.3 | JWT token generation (for future authentication) |
| **CORS** | 2.8.5 | Cross-Origin Resource Sharing |

### File Handling
| Library | Version | Purpose |
|---------|---------|---------|
| **Multer** | 2.0.2 | Middleware for handling file uploads |
| **Path Module** | Built-in | File path management |

### Development Tools
| Tool | Purpose |
|------|---------|
| **dotenv** | Environment variable management |
| **Git** | Version control |
| **npm** | Package management |


### Data Flow
1. User interacts with React UI
2. Frontend sends HTTP requests to backend APIs
3. Express.js handles requests with middleware
4. Mongoose communicates with MongoDB
5. File uploads stored in /uploads directory
6. Response sent back to frontend
7. React updates UI based on response

---


---

## 🔌 API Documentation

### Base URL

http://localhost:5000/api


### 1. Authentication Endpoints

#### Register User

POST /api/register
Content-Type: application/json


#### Login User  

POST /api/login
Content-Type: application/json

#### Add Animal Post

POST /api/animals
Content-Type: multipart/form-data

Request Body (Form Data):

image: [file]
species: "Dog"
breed: "Golden Retriever"
condition: "Healthy"
age: "2 years"
description: "Friendly and playful"
contact: "0771234567"
postedBy: "John Doe"
district: "Colombo"
town: "Nugegoda"
Response (201):
{
"message": "Animal Posted Successfully!"
}


#### Get Animal by ID

GET /api/animals/:id


#### Delete Animal Post
DELETE /api/animals/:id

Response (200):
{
"message": "Post deleted successfully!"
}

Error Response (400):
{
"error": "Invalid Animal ID format"
}

Error Response (404):
{
"error": "Post not found in database"
}


#### Serve Animal Images

GET /uploads/:imageName

## 🔧 Development Methodology

### 1. Frontend Development Approach
- **Component-Based Architecture**: Modular React components for reusability
- **Context API**: Centralized state management for authentication
- **Routing**: React Router for multi-page navigation
- **Protected Routes**: PrivateRoute wrapper for authenticated pages
- **Responsive Design**: Mobile-first CSS with responsive breakpoints
- **ES6+ JavaScript**: Modern JavaScript features and syntax

### 2. Backend Development Approach
- **RESTful API Design**: Standard HTTP methods (GET, POST, DELETE)
- **Middleware Pattern**: CORS, JSON parsing, file upload handling
- **MVC Architecture**: Models, API routes, and controllers
- **Error Handling**: Comprehensive try-catch blocks and error responses
- **File Upload Management**: Multer for secure file handling on server

### 3. Database Design
- **Schema-Based Modeling**: Mongoose schemas with validation
- **User Model**: Stores user credentials with hashed passwords
- **Animal Model**: Stores animal details with image references
- **Relationships**: Foreign key references between users and animals

### 4. Security Practices
- **Password Hashing**: bcryptjs for secure password storage (10 salt rounds)
- **CORS Configuration**: Allow frontend to communicate with backend
- **Input Validation**: Check MongoDB ObjectId validity
- **Environment Variables**: Sensitive data in .env file
- **Error Messages**: Detailed but secure error handling


---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- MongoDB instance (local or cloud)
- Git for version control

### Required Environment Variables
Create a `.env` file in the `server` folder:

MONGO_URI=mongodb://localhost:27017/animal-adoption
PORT=5000
NODE_ENV=development


---

## 📦 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/piyumik2002/animal-recues-and-adoption.git
cd softwareEngineering


2. Install Backend Dependencies

cd server
npm install

Install Frontend Dependencies
cd client
npm install

4. Setup Environment Variables
# In server folder
cp .env.example .env
# Edit .env with your MongoDB URI and port

5. Start MongoDB

# If using local MongoDB
mongod

6. Run the Backend Server

cd server
npm start
# Server runs on http://localhost:5000

7. Run the Frontend Development Server

cd client
npm run dev
# Frontend runs on http://localhost:5173

8. Build for Production

# Frontend build
cd client
npm run build

# For production, deploy the `dist` folder

🔐 Security Features

✅ Password Encryption: All passwords hashed with bcryptjs
✅ CORS Protection: Cross-origin requests validated
✅ Input Validation: MongoDB ObjectId format checking
✅ Environment Variables: Sensitive data protected
✅ Session Management: Secure localStorage usage
✅ Protected Routes: Authentication required for certain pages

🐛 Error Handling
The API returns appropriate HTTP status codes:

201: Created (successful POST)
200: OK (successful GET/DELETE)
400: Bad Request (invalid input)
404: Not Found (resource doesn't exist)
500: Internal Server Error (server issues)


📝 Future Enhancements
 JWT token-based authentication
 Email verification for registration
 Admin dashboard for managing posts
 Advanced search and filtering
 User profile management
 Adoption history tracking
 Reviews and ratings
 Real-time notifications
 Payment integration for donations





