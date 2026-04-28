# iNotebook

A full-stack note-taking application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **User Authentication**: Sign up and login with JWT-based authentication
- **Create Notes**: Add new notes with title and description
- **Edit Notes**: Modify existing notes
- **Delete Notes**: Remove unwanted notes
- **Private Notes**: Each user can only see their own notes

## Tech Stack

### Frontend
- React 19
- Vite
- React Router DOM
- Framer Motion (animations)
- Bootstrap 5

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JSON Web Tokens (JWT)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd iNotebook
   ```

2. **Install dependencies for both Client and Server**
   ```bash
   # Install server dependencies
   cd Server
   npm install

   # Install client dependencies
   cd ../Client
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the Server directory:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   PORT=5000
   ```

### Running the Application

**Option 1: Run both concurrently**
```bash
# From Client directory
npm run dev
```

**Option 2: Run separately**

Server:
```bash
cd Server
npm start
```

Client:
```bash
cd Client
npm run dev
```

## Project Structure

```
iNotebook/
├── Client/                 # React frontend
│   ├── src/
│   │   ├── Component/     # React components
│   │   ├── Context/       # React context (state management)
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── Server/                 # Express backend
    ├── models/            # Mongoose models
    ├── routes/            # API routes
    ├── Middleware/        # Custom middleware
    ├── db.js              # Database connection
    ├── index.js           # Server entry point
    └── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/getuser` - Get current user (protected)

### Notes
- `GET /api/notes/fetchallnotes` - Get all notes (protected)
- `POST /api/notes/addnote` - Add new note (protected)
- `PUT /api/notes/updatenote/:id` - Update note (protected)
- `DELETE /api/notes/deletenote/:id` - Delete note (protected)

## License

MIT