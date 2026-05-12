# Smart Management System (Role-Based Application)

A complete full-stack web application with a role-based access control system. Built with React.js (Frontend) and Java Spring Boot (Backend).

## Features
- **Role-Based Authorization**: Distinct dashboards and access levels for Admin, Operator, and End User.
- **Secure Authentication**: JWT-based authentication with Spring Security.
- **Modern UI**: Built with React and Vanilla CSS, featuring a responsive layout and Dark/Light mode.
- **RESTful APIs**: Full CRUD operations for Users, Records, and Activities.

## Tech Stack
- **Frontend**: React.js, Vite, React Router, Axios, Lucide React
- **Backend**: Java 21, Spring Boot 3.2, Spring Security, Spring Data JPA, JWT
- **Database**: MySQL

## Prerequisites
- Java 21+
- Node.js & npm
- MySQL Server

## Setup Instructions

### 1. Database Configuration
1. Open MySQL and ensure a database named `smart_management` can be created, or create it manually:
   ```sql
   CREATE DATABASE smart_management;
   ```
2. Update the database credentials in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=Abhi@121
   ```

### 2. Backend Setup
1. Open a terminal and navigate to the `backend` directory.
2. Run the Spring Boot application using Maven:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   The backend server will start on `http://localhost:8080`.

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory.
2. Install the dependencies:
   ```bash
   cd frontend
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will be accessible at `http://localhost:5173` (or port specified by Vite).

## Default User Roles (for testing)
Once the application is running, you can register new users from the frontend. The `Role` dropdown allows you to select the user's role (Admin, Operator, User) for testing purposes.

## System Architecture & API Flow
- **Client (React)** sends a login request (`POST /api/auth/login`) with credentials.
- **Server (Spring Boot)** validates credentials and returns a signed JWT.
- **Client** stores the JWT in `localStorage` and attaches it as a `Bearer` token in the `Authorization` header for subsequent requests.
- **Server** filters intercept incoming requests, validate the JWT, extract the user's roles, and apply `@PreAuthorize` rules before executing controller logic.
