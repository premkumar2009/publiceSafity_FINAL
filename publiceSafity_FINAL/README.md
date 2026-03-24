# Public Safety Application

## Overview
This is a full-stack application for public safety management, featuring a Spring Boot backend and a React (Vite) frontend.

## Tech Stack
- **Backend**: Java 21, Spring Boot 3.2.5, Spring Data JPA, MySQL
- **Frontend**: React 18, Vite 5.0

## Prerequisites
- Java JDK 21
- Maven
- Node.js & npm
- MySQL Server

## Configuration
Before running the application, ensure your MySQL database is set up.

1. Create a database named `publiceSafity`.
2. Update database credentials in `backend/src/main/resources/application.properties` if they differ from the defaults:
   - Username: `root`
   - Password: `Siddhu`

## Running the Application

### Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Run the application using Maven:
   ```bash
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`.

### Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will start on `http://localhost:5173`.

## API Endpoints
- Base URL: `http://localhost:8080/api`
- Alerts: `/api/alerts`
