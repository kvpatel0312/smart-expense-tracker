# AUTHORS

1. KARTIK PATEL - 25148281
2. DIVYA PATEL - 25521408

# Smart Expense Tracker

Smart Expense Tracker is a full-stack single-page web application for managing personal expenses. Users can register, log in, add expenses, edit expenses, delete expenses, search expenses in real time, and view spending summaries. Admin users can manage users, manage categories, and view activity logs.

## Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Recharts
- CSS

### Backend
- Java 21
- Spring Boot
- Spring Web
- Spring Data JPA
- Spring Security
- JWT Authentication
- BCrypt Password Hashing
- Jakarta Validation
- Maven

### Database
- MySQL
- MySQL Workbench

### Tools
- IntelliJ IDEA
- Visual Studio Code
- Postman
- Git and GitHub

## Main Features

- User registration and login
- JWT-based authentication
- Password hashing with BCrypt
- Expense CRUD operations
- Category CRUD operations
- Live expense search
- Category-wise spending summary
- Monthly spending summary
- Admin user management
- User activity logs
- Single-page application behaviour using React Router

## Project Structure

```text
smart-expense-tracker/
│
├── backend/       # Spring Boot backend
├── frontend/      # React frontend
├── database/      # MySQL database export
├── .gitignore
└── README.md



##DATABASE SETUP

Open MySQL Workbench.
Create the database:
CREATE DATABASE smart_expense_tracker;
Import the database export file:
database/smart_expense_tracker.sql


##Backend Setup
Open the backend folder in IntelliJ IDEA.
Check application.properties:
spring.datasource.url=jdbc:mysql://localhost:3306/smart_expense_tracker
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:your_mysql_password_here}

server.port=8080

DB_USERNAME : root
DB_PASSWORD : root

Backend runs on:

http://localhost:8080


##Frontend Setup
Open the frontend folder in VS Code.
Install dependencies:
npm install
Start frontend:
npm run dev

Frontend runs on:

http://localhost:5173

##Demo Login Details

##Admin
Email: user@example.com
Password: User@123

##Normal User
Email: normal@example.com
Password: User@123

API Overview
Authentication
POST /api/auth/register
POST /api/auth/login
Expenses
POST /api/expenses
GET /api/expenses
GET /api/expenses/search?query=
PUT /api/expenses/{id}
DELETE /api/expenses/{id}
GET /api/expenses/summary/category
GET /api/expenses/summary/monthly
Categories
GET /api/categories
POST /api/categories
PUT /api/categories/{id}
DELETE /api/categories/{id}

Admin
GET /api/users
PUT /api/users/{id}
DELETE /api/users/{id}
GET /api/activities