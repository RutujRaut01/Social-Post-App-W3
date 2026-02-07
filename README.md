# Mini Social Post Application

A full-stack social media application built with the **MERN Stack** (MongoDB, Express.js, React, Node.js). This project allows users to share thoughts, images, and interact with the community through likes and comments in real-time.

## Features

- **User Authentication**: Secure Signup and Login functionality.
- **Create Posts**: Share text-based updates or include image URLs.
- **Interactive Feed**: View the latest posts from all users in reverse chronological order.
- **Social Interactions**:
  - **Like/Unlike**: Express appreciation for posts with instant UI updates.
  - **Comments**: Engage in discussions on any post.
- **Responsive Design**: Built with React Bootstrap for a clean, mobile-friendly interface.

## Tech Stack

- **Frontend**: React.js, Vite, React Bootstrap, Axios, Context API
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose Schema)
- **Deployment**: Render (Backend & Frontend)

## Installation & Setup

Follow these steps to run the project locally.

### Prerequisites
- Node.js installed
- MongoDB URI (local or Atlas)

### 1. Clone the Repository
```bash
git clone https://github.com/RutujRaut01/Social-Post-App-W3.git
cd Social-Post-App-W3
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```
Start the server:
```bash
node server.js
```

### 3. Frontend Setup
Open a new terminal and navigate to the client folder:
```bash
cd client
npm install
npm run dev
```
The application will start at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Register a new user |
| `POST` | `/api/auth/login` | Authenticate user |
| `GET` | `/api/posts` | Fetch all posts |
| `POST` | `/api/posts` | Create a new post |
| `PUT` | `/api/posts/:id/like` | Toggle like on a post |
| `POST` | `/api/posts/:id/comment` | Add a comment to a post |


Feel free to fork this repository and submit queries or pull requests.

