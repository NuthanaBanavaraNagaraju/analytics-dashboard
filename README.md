# InsightHub – Full Stack Analytics Dashboard

## Project Overview

InsightHub is a Full Stack Analytics Dashboard that helps users manage and visualize analytics data through interactive charts and reports. The application provides secure authentication, analytics management, CSV export functionality, and an admin panel for monitoring users and analytics records.

---

## Features

### User Features

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Add Analytics Records
* Delete Analytics Records
* Search Analytics
* Export Analytics to CSV
* Dashboard Statistics
* Bar Chart Visualization
* Pie Chart Visualization

### Admin Features

* View All Users
* View All Analytics Records
* Admin Role Management
* Protected Admin Routes

---

## Tech Stack

### Frontend

* React.js
* Vite
* React Router DOM
* Axios
* Bootstrap
* Chart.js
* React ChartJS 2
* React CSV

### Backend

* Node.js
* Express.js
* JWT Authentication
* BcryptJS

### Database

* MongoDB Atlas
* Mongoose

---

## Folder Structure

analytics-app/

client/

* src/

  * components/
  * pages/
  * services/
  * App.jsx

server/

* config/
* controllers/
* middleware/
* models/
* routes/
* server.js

---

## Installation

### Clone Repository

git clone YOUR_GITHUB_REPOSITORY_LINK

### Backend Setup

cd server

npm install

Create a .env file:

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

Start backend:

npm run dev

### Frontend Setup

cd client

npm install

npm run dev

---

## API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

### Analytics

GET /api/analytics

POST /api/analytics

DELETE /api/analytics/:id

### Admin

GET /api/admin/users

GET /api/admin/analytics

---

## Dashboard Features

* Total Records Card
* Total Analytics Value Card
* Category Summary Cards
* Analytics Table
* Search Functionality
* CSV Export
* Bar Chart
* Pie Chart

---


## Project Outcome

This project demonstrates:

* Frontend Development
* Backend API Development
* Authentication & Authorization
* Database Integration
* Data Visualization
* Admin Panel Development
* Full Stack MERN Development

---

## Author

Nuthana Banavara nagaraju

 Project – Full Stack Analytics Dashboard
