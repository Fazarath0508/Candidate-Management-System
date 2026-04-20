# ZeloraTech - Candidate Management System

A full-stack web application for managing job candidates using a Kanban-style board. Track candidates through different application stages with an intuitive drag-and-drop interface.

## Project Overview

ZeloraTech is a candidate management system consisting of:
- **Frontend**: React.js application with a Kanban board UI
- **Backend**: Node.js/Express REST API with in-memory data storage

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Setup Instructions

### 1. Install Dependencies

#### Frontend Dependencies
```bash
npm install
```

#### Backend Dependencies
```bash
cd server
npm install
cd ..
```

### 2. Run the Application

#### Option A: Run Both Frontend and Backend Concurrently
From the root directory:
```bash
npm run dev
```
This will start both the React frontend (port 3000) and Express backend (port 5000).

#### Option B: Run Frontend and Backend Separately

**Backend:**
```bash
npm run server
```
The API will be available at http://localhost:5000

**Frontend** (in a new terminal):
```bash
npm start
```
The application will open at http://localhost:3000

## Available Scripts

### Root Directory
- `npm start` - Start React frontend in development mode
- `npm run server` - Start Express backend server
- `npm run dev` - Run both frontend and backend concurrently
- `npm run build` - Build React app for production
- `npm test` - Run React tests

### Server Directory
```bash
cd server
npm test
```

## Architecture

### Frontend (`/src`)
- **App.js**: Main application component
- **Components/**: React components for UI
  - Dashboard: Main page layout
  - KanbanBoard: Kanban board container
  - StageColumn: Individual stage columns
  - CandidateCard: Candidate card component
  - Sidebar, TopNav, RightRail: Navigation components
- **Data/**: Candidate data
- **Utils/**: Utility functions

### Backend (`/server`)
- **index.js**: Express server with REST API endpoints
- **data.js**: Initial candidate data
- **candidateSeed.js**: Data seeding utilities

## API Endpoints

The backend provides the following REST API endpoints:

### GET Endpoints
- `GET /api/candidates` - Get all candidates (with optional filtering, sorting, pagination)
  - Query parameters: `stage`, `sortBy`, `order`, `page`, `limit`
- `GET /api/candidates/:id` - Get a specific candidate

### POST Endpoints
- `POST /api/candidates` - Create a new candidate

### PUT Endpoints
- `PUT /api/candidates/:id` - Update candidate details

### PATCH Endpoints
- `PATCH /api/candidates/:id/stage` - Update candidate stage (for drag-and-drop)

### DELETE Endpoints
- `DELETE /api/candidates/:id` - Delete a candidate

## Assumptions and Decisions

### Data Storage
- **In-Memory Storage**: The backend uses in-memory storage for simplicity. Data is reset when the server restarts. No database is configured as this is a prototype/demo application.

### Frontend Architecture
- **Component-Based Design**: React components are organized by feature/functionality
- **State Management**: Props are used for state management. For production, Redux or Context API would be recommended.

### Port Configuration
- **Frontend**: Runs on port 3000 (React default)
- **Backend**: Runs on port 5000
- **Proxy**: The React app is configured with a proxy to the backend API (see `package.json`)

### CORS
- CORS is enabled on the backend to allow cross-origin requests from the React frontend running on a different port.

### Data Model
- Candidates have the following properties:
  - `id`: Unique identifier
  - `name`: Candidate name
  - `stage`: Application stage (Applying Period, Initial Review, Screening, etc.)
  - `appliedAt`: Date of application
  - `score`: Candidate score/rating
  - `isReferred`: Referral status
  - `assessmentStatus`: Status of assessment (Pending, Completed)
  - `avatar`: Candidate avatar/initials

## Browser Support

The application supports all modern browsers (Chrome, Firefox, Safari, Edge).

## Future Enhancements

- Add persistent database (MongoDB, PostgreSQL)
- Implement user authentication and authorization
- Add advanced filtering and search capabilities
- Implement real-time updates with WebSockets
- Add data export functionality
- Create mobile-responsive design improvements

## License

ISC