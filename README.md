# Campus Facility Complaint Management System (`fsd3-mt2`)

A full-stack web application built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** for submitting, tracking, filtering, and managing campus facility complaints.

## Links & Student Details

- **Live Frontend (Render):** https://fsd3-mt2-frontend-9w6m.onrender.com/
- **GitHub Repository:** https://github.com/anchalkushwaha-12/fsd3-mt2
- **Student:** Anchal Kushwaha (`2500320100191`)

## Project Structure

```text
fsd3-mt2/
├── frontend/                  # React (Vite) application
│   ├── public/
│   ├── src/
│   │   ├── components/        # Navbar, ComplaintForm, ComplaintList, StatusBadge, Footer
│   │   ├── pages/             # Dashboard, SubmitComplaint, Complaints, ComplaintDetails
│   │   ├── services/          # Fetch API services (complaint.service.js, dashboard.service.js)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/                   # Express.js + Mongoose REST API
│   ├── config/db.js
│   ├── models/Complaint.js
│   ├── controllers/
│   ├── routes/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── README.md
```

## Features

- **Dashboard**: Displays total, pending, in-progress, and resolved complaint counts along with recent submissions.
- **Submit Complaint**: Validated form for students to submit complaints (`Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`) with automatic initial status `Pending`.
- **View & Manage Complaints**: Search by roll number, filter by category and status, view full complaint details, update status (`Pending`, `In Progress`, `Resolved`), and delete complaints.

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/complaints` | Submit a new complaint |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=`, `?category=`, `?status=`) |
| `GET` | `/api/complaints/:id` | Get complaint details by ID |
| `PUT` | `/api/complaints/:id` | Update complaint details/status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |
| `GET` | `/api/dashboard` | Get complaint statistics |

## Setup & Execution

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (refer to `backend/.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusComplaintDB
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.
