# MEAN Stack User Registration App

A full-stack CRUD application built with **MongoDB, Express, Angular, Node.js** featuring cascading dropdowns, e-signature capture, age prediction API, and PDF generation.

---

## Screenshots

### User Registration Form and Registered Users List with Edit / PDF / Delete

 ![alt text](<Screenshot 2026-04-03 155541.png>)
 ![alt text](<Screenshot 2026-04-03 155408.png>) 
 ![alt text](<Screenshot 2026-04-03 155426.png>)
 ![alt text](<Screenshot 2026-04-03 155459.png>)

---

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
│   │   └── users.js          ← CRUD + PDF routes
│   ├── .env                  ← MongoDB URI & PORT
│   └── server.js             ← Express app entry point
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
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v16+
- [Angular CLI](https://angular.io/cli) v15+
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (for MongoDB)

---

## Docker Database Setup

MongoDB runs in a Docker container — no local installation needed.

### 1. Create `docker-compose.yml` in project root

```yaml
version: "3.8"
services:
  mongodb:
    image: mongo:latest
    container_name: mongodb_container
    restart: always
    ports: ["27017:27017"]
    environment:
      MONGO_INITDB_DATABASE: meanApp
    volumes: [mongo_data:/data/db]

volumes:
  mongo_data:
```

### 2. Start / Stop Containers

```bash
# Start MongoDB in background
docker compose up -d

# Stop containers
docker compose down

# Verify running containers
docker ps
```

### 3. MongoDB Connection

Config in `server.js`:

```javascript
mongoose.connect("mongodb://localhost:27017/meanApp");
```
MONGO_URI=mongodb://localhost:27017/meanApp
PORT=3000
```

---

## Installation & Run

### Step 1 — Clone & install backend

```bash
npm install
```

### Step 2 — Start MongoDB via Docker

```bash
docker compose up -d
```

### Step 3 — Start backend server

```bash
node server.js
# Server runs at http://localhost:3000
```

### Step 4 — Install & start frontend

```bash
cd frontend        # or project root where Angular lives
npm install
ng serve
# App runs at http://localhost:4200
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/users` | Get all users |
| `POST` | `/api/users` | Create new user |
| `PUT` | `/api/users/:id` | Update user by ID |
| `DELETE` | `/api/users/:id` | Delete user by ID |
| `GET` | `/api/users/:id/pdf` | Download PDF for user |

---

## External API Used

| API | Purpose | URL |
|-----|---------|-----|
| agify.io | Predict age from name | `https://api.agify.io/?name={name}` |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Angular 15, TypeScript |
| Backend | Node.js, Express.js |
| Database | MongoDB (Docker) |
| ODM | Mongoose |
| PDF | PDFKit |
| Styling | Custom CSS (Dark Glassmorphism) |

---

## Notes

- Signature is captured as base64 PNG from HTML Canvas and stored in MongoDB
- Cascading dropdowns: USA / India / Canada → States → Cities
- Age prediction triggers on blur of the Full Name field
- Edit mode loads existing user data back into the form with a blue banner indicator
- PDF is generated server-side using PDFKit with styled sections and embedded signature