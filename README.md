# 🎬 YouTube Clone – MERN Stack

A full-stack **YouTube Clone** built using the MERN stack (MongoDB, Express, React, Node.js).  
Users can register, login, create channels, upload videos, and comment on videos.

---

## 🚀 Tech Stack

### Frontend
- React.js
- React Router
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

---

## 📂 Project Structure

### Backend

backend/
│
├── controllers/
├── routes/
├── models/
├── middleware/
├── server.js
├── seed.js
└── .env


### Frontend

frontend/
│
├── components/
├── pages/
├── App.jsx
└── main.jsx

---

## ✨ Features Implemented

### 🔐 Authentication
- User Registration
- User Login
- JWT-based authentication
- Password hashing using bcrypt

### 👤 Channels
- Each user has one channel
- View channel by user ID
- Fetch channel dynamically using route params

### 🎥 Videos
- Upload videos
- Fetch videos by channel
- Display videos inside channel page
- Delete videos

### 💬 Comments
- Add comments on videos
- Fetch comments per video

### 🌱 Database Seeding
`seed.js` populates:
- 3 users
- Each user has 1 channel
- Each channel has 3–4 videos
- Each video has 3–4 comments

---

## 🔄 How to Run the Project

### 1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd youtube-clone
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside backend:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

Seed database (optional):

```bash
node seed.js
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 📌 API Routes

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Channels
- `GET /api/channels/user/:userId`
- `GET /api/channels/:id`

### Videos
- `GET /api/videos/channel/:channelId`
- `POST /api/videos`
- `DELETE /api/videos/:id`

### Comments
- `GET /api/comments/:videoId`
- `POST /api/comments`

---

## 📷 Future Improvements

- Like & Subscribe functionality
- Video thumbnail upload
- Protected routes (frontend)
- Pagination
- Search functionality
- Role-based access
- Cloud video storage (AWS / Cloudinary)
- Deployment (Render + Vercel)

---

## 🧠 Learning Outcomes

- REST API design
- MongoDB data modeling & relationships
- JWT authentication
- React dynamic routing
- Backend–Frontend integration
- Seeding structured relational data
- Full-stack debugging

---

## 👨‍💻 Author

Built as a Full Stack MERN project for learning and portfolio development.