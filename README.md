# TaskFlow – Task Management Application

## 1. Project Overview

TaskFlow is a full-stack task management application built using the MERN stack. It helps users organize, manage, track, and monitor their daily tasks through a simple and interactive interface.

## 2. Features

- Create new tasks with title, description, category, priority, and due date.
- View all tasks.
- Edit existing tasks.
- Delete tasks.
- Update task status.
- Organize tasks by category and priority.
- Board, List, and Calendar views.
- Search and filter tasks.
- Dashboard analytics and activity information.
- Persistent data storage using MongoDB.

## 3. Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API Communication | Axios |
| Development Tools | Visual Studio, VS Code, Git, CodeZero |

## 4. Project Architecture

```text
Taskflow/
│
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── models/
│   └── Task.js
│
├── routes/
│   └── Tasks.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

### Architecture Flow

React Frontend → Axios → Express REST API → Mongoose → MongoDB

## 5. API Endpoints

Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 6. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Taskflow
```

### Step 2: Install Backend Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own value. Never commit your `.env` file.

### Step 4: Start the Backend

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### Step 5: Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### Step 6: Start the Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## 7. Testing and Debugging

The following application workflows were tested during development:

- Creating tasks and verifying database storage.
- Retrieving tasks from the backend API.
- Updating task details.
- Changing task status.
- Deleting tasks.
- Refreshing the application and checking data persistence.
- Checking frontend-to-backend API communication.
- Debugging and resolving the frontend/backend CORS configuration issue.

## 8. CodeZero AI Development Experience

CodeZero was used as an AI-assisted development tool during the development process.

The following activities were carried out with AI assistance:

1. **Project Understanding:** Used CodeZero to understand the existing TaskFlow project structure and the responsibilities of its frontend and backend files.
2. **Validation Review:** Reviewed task input validation and identified areas requiring appropriate validation and error handling.
3. **API Development and Testing:** Used AI assistance to review the REST API workflows and verify task creation, retrieval, updating, and deletion.
4. **Debugging:** Investigated frontend-to-backend communication issues and verified the CORS configuration.
5. **Code Quality Review:** Reviewed code organization, readability, maintainability, and possible improvements.

AI-generated suggestions were reviewed and independently checked against the application behavior. The implementation was tested to ensure that the application workflows worked as expected.

## 9. Screenshots and Demonstration

Screenshots of the application will be added here.

Suggested screenshots:
- Dashboard
- Task Board
- Task Creation Form
- Task List
- Calendar View
- Analytics Dashboard

## 10. Known Limitations

- The current application does not implement user authentication or role-based access.
- Tasks are stored in a shared database rather than being separated by individual user accounts.
- The application requires a running backend server and a valid MongoDB connection.
- The application is currently intended for local development and demonstration.

## 11. Future Improvements

- User authentication and authorization.
- User-specific task management.
- Deployment to a cloud hosting platform.
- Automated unit and integration testing.
- Enhanced reporting and notifications.

## 12. Author

Developed as a practical full-stack software development project using the MERN stack.