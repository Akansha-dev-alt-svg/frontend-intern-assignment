# Frontend Developer Intern Assignment

## Overview
Full-stack web application with authentication and dashboard functionality.

## Tech Stack
- React
- Node.js + Express
- MongoDB
- JWT Authentication

## Features
- User Registration & Login
- JWT-based Authentication
- Protected Dashboard
- CRUD Operations on Tasks
- Logout Flow

## Setup Instructions

### Backend
cd backend ––>
npm install––>
npm run dev

### Frontend
cd frontend ––>
npm install ––>
npm start


MongoDB is configured locally.

## Scalability Notes
For production, this app can be extended with:
- Refresh tokens
- Role-based access control
- API pagination
- Environment-based configs
- Next.js frontend
- Dockerized deployment

screenshots/
## Screenshots

### Register
![Login](images/Register.png)


### Login
![Login](images/Login.png)

### Dashboard
![Dashboard](images/Dashboard.png)


## Engineering Decisions
- Frontend-focused implementation with clean separation of concerns
- JWT-based authentication with protected routes
- Backend structured for scalability using middleware and modular routes

## Trade-offs
- Minimal UI styling to prioritize functionality and architecture
- Local MongoDB used due to network constraints (Atlas-ready setup)

## Future Improvements
- Refresh token strategy
- Role-based access control
- Pagination & search on tasks
- Deployment using Docker
