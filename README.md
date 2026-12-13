# CloudNote – Cloud-Based Notes Management System

## Project Overview

CloudNote is a cloud-based notes management application developed using the MERN stack. It allows users to create, view, edit, delete, search and organize their notes easily.

The application stores notes in MongoDB Atlas and provides a responsive React interface.

## Technologies Used

- **MongoDB Atlas** – Database
- **Express.js** – Backend framework
- **React.js** – Frontend library
- **Node.js** – Server environment
- **CSS** – Responsive user interface

## Features

1. Create new notes.
2. View all saved notes.
3. Edit existing notes.
4. Delete notes with confirmation.
5. Search notes by title and content.
6. Filter notes by category.
7. Automatic creation and update timestamps.
8. Success and error messages.
9. Loading indicators.
10. Responsive design for mobile, tablet and desktop.

## Project Structure

```text
CloudNote/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kkarunya34/CloudNotes.git
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=mongodb+srv://kkarunya34_db_user:<db_password>@cloudnotesdb.dgpcqcf.mongodb.net/
```

### 4. Start the Backend

Run the backend using the start command configured in backend/package.json.

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Application Details

- Frontend: React.js
- Backend: Node.js and Express.js
- Database: MongoDB Atlas
- API Base URL: http://localhost:5000/api/notes

## Conclusion

CloudNote provides a simple and responsive platform for managing notes. This project demonstrates the practical implementation of all four MERN stack technologies.