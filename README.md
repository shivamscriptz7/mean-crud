# MEAN Stack User Registration App

A full-stack CRUD application built with **MongoDB, Express, Angular, Node.js** featuring cascading dropdowns, e-signature capture, age prediction API, and PDF generation.

---

## Screenshots

### User Registration Form and Registered Users List with Edit / PDF / Delete

 ![alt text](<Screenshot 2026-04-03 155541.png>)
 ![alt text](<Screenshot 2026-04-03 155408.png>) 
 ![alt text](<Screenshot 2026-04-03 155426.png>)

---

## Screenshots
Generated Pdf
![alt text](image.png)

## Features

- 14-field registration form with live validation
- 3-level cascading dropdowns (Country → State → City)
- Age prediction via [agify.io](https://api.agify.io) external API
- Canvas-based e-signature capture
- Full CRUD — Create, Read, Update, Delete users
- PDF generation with styled layout and embedded signature
- MongoDB for persistent storage

---
## Project Structure

```
MEAN-CRUD/
├── backend/
│   ├── models/
│   │   └── User.js           ← Mongoose schema
│   ├── routes/
│       └── users.js          ← CRUD + PDF routes
│
└── src/
    └── app/
        ├── services/
        │   └── user.service.ts       ← HTTP calls to backend
        ├── user-form/
        │   ├── user-form.component.ts
        │   ├── user-form.component.html
        │   └── user-form.component.css
        ├── user-list/
        │   ├── user-list.component.ts
        │   ├── user-list.component.html
        │   └── user-list.component.css
        ├── app.component.ts
        ├── app.component.html
        ├── app.module.ts
        └── styles.css

────────── server.js   ← server entry point 
────────── .env        ← MongoDB URI & PORT  
```

---

## Prerequisites

* Node.js v16.20.2
* Angular CLI (Angular 14.3.0)
* MongoDB (Local installation or MongoDB Atlas)

---

## Environment Configuration

Create a `.env` file in the root:

```
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

---

## Installation & Run

### Step 1 — Install backend dependencies

```bash
npm install
```

### Step 2 — Start MongoDB

👉 Option 1: Local MongoDB

* Ensure MongoDB service is running locally (default: mongodb://127.0.0.1:27017)

👉 Option 2: MongoDB Atlas (Cloud)

* Use your Atlas connection string in `.env`

### Step 3 — Start backend server

```bash
node server.js
# Server runs at http://localhost:3000
```

### Step 4 — Install & start frontend (Angular 14)

```bash
cd frontend
npm install
ng serve
# App runs at http://localhost:4200
```

---

## API Endpoints

| Method | Endpoint           | Description           |
| ------ | ------------------ | --------------------- |
| GET    | /api/users         | Get all users         |
| POST   | /api/users         | Create new user       |
| PUT    | /api/users/:id     | Update user by ID     |
| DELETE | /api/users/:id     | Delete user by ID     |
| GET    | /api/users/:id/pdf | Download PDF for user |

---

## External API Used

| API      | Purpose               | URL                                                                    |
| -------- | --------------------- | ---------------------------------------------------------------------- |
| agify.io | Predict age from name | [https://api.agify.io/?name={name}](https://api.agify.io/?name={name}) |

---

## Tech Stack

| Layer    | Technology                      |
| -------- | ------------------------------- |
| Frontend | Angular 14, TypeScript          |
| Backend  | Node.js (v16), Express.js       |
| Database | MongoDB (Local / Atlas)         |
| ODM      | Mongoose                        |
| PDF      | PDFKit                          |
| Styling  | Custom CSS (Dark Glassmorphism) |

---

## Features / Notes

* Signature is captured as base64 PNG from HTML Canvas and stored in MongoDB
* Cascading dropdowns: USA / India / Canada → States → Cities
* Age prediction triggers on blur of the Full Name field
* Edit mode loads existing user data back into the form with a blue banner indicator
* PDF is generated server-side using PDFKit with styled sections and embedded signature

---

## Version Info (Important for Interview)

* Angular Version: 14
* Node.js Version: 16
* MongoDB: Local or Atlas

---

## Author Notes

This project demonstrates a complete MEAN stack CRUD application with additional features like PDF generation and external API integration, suitable for interview and practical use.
