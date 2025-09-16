# A simplified Trello-like Kanban board built as part of an assignment at IIIT Bhagalpur.
This project demonstrates HLD, LLD, and full-stack development skills, covering both frontend and backend with real-time collaboration.



# Tech Stack----

! [Frontend]
React (Vite) – Component-based UI
React DnD – Drag and drop for lists & cards
Axios – API communication
React Router DOM – Routing & protected routes
CSS Modules / Custom styles – UI styling

! [Backend]
Node.js + Express – REST API
MongoDB + Mongoose – Database & schema management
JWT (jsonwebtoken) – Authentication
Socket.IO – Real-time events (card move, comments)
bcrypt – Password hashing


# The MERN stack was chosen for its simplicity, productivity, and ease of building real-time apps. React DnD provides smooth drag-and-drop, and Socket.IO ensures live updates across clients


# Features
Authentication – Signup, Login, Logout (JWT-based)
Boards – Create boards, view personal boards
Lists – Add lists (Backlog, In-progress, Done)
Cards – Add, move (drag-and-drop), update cards
Comments – Add and view comments on cards
Search – Search cards by title/label/assignee
Activity Log – Recent actions displayed
Real-time Sync – Moves & comments instantly visible across client


# Database Schema (Key Collections)
User: { name, email, password, avatar }
Board: { title, visibility, owner, members, lists[] }
List: { title, boardId, position }
Card: { title, description, listId, boardId, position, labels[], assignees[], dueDate }
Comment: { cardId, author, text, createdAt }
Activity: { boardId, type, actorName, details, createdAt }



## 📸 Screenshots

### 🔑 Login Page
![Login](./frontend/public/screenshots/login.png)

### 🔑 signup Page
![Login](./frontend/public/screenshots/signup.png)

### 🗂️ Boards Page
![Boards](./frontend/public/screenshots/boards.png)

### 📝 create board page
![Kanban](./frontend/public/screenshots/create.png)

### 🎯 Drag & Drop Example
![Drag & Drop](./frontend/public/screenshots/dragdrop.png)




## 🚀 Setup & Run

1️⃣ Clone the Repository
git clone https://github.com/your-username/mini-trello.git
cd mini-trello

2️⃣ Backend Setup
cd backend
npm install

# Create a .env file inside backend/:

# Run backend:
npm run dev
Backend runs on → http://localhost:5001

3️⃣ Frontend Setup
cd frontend
npm install

# Create a .env file inside frontend/:

# Run frontend:
npm run dev
Frontend runs on → http://localhost:5173

4️⃣ Access the App


# Frontend → http://localhost:5173
# Backend API → http://localhost:5001/api