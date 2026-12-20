# LMS – Learning Management System

A full-stack Learning Management System built to simplify access to educational resources, course management, and student enrollment. The application provides a centralized platform where students can explore learning materials, browse courses, and manage their learning activities, while administrators can manage courses and resources.

**Repository:** [GitHub – LMS](https://github.com/AdarshK03/LMS)

**Live Demo:** [VU Library – Netlify](https://vu-library.netlify.app/)

---

## 1. Project Overview

The Learning Management System (LMS) is a full-stack web application developed using React and Vite for the frontend, Node.js and Express.js for the backend, and PostgreSQL for data management.

The application provides a centralized interface for managing educational resources and learning activities. It implements user authentication, role-based access, course browsing, enrollment management, and administrative resource management.

The primary objective is to make learning resources easily accessible while providing administrators with an organized way to manage educational content.

## 2. Features and Functionality

### User Authentication and Authorization
- User registration and login.
- JWT-based authentication for secure access.
- Protected routes for authenticated users.
- Role-based access control for students and administrators.

### Course Management
- Browse available courses and learning materials.
- View individual course details.
- Enroll in available courses.
- Administrative functionality to create, update, and delete courses.

### Library and Resource Management
- Browse available books and educational resources.
- Search and filter learning content.
- Administrative management of books and learning resources.
- Support for registering and uploading educational materials.

### User Management
- Retrieve authenticated user profile information.
- Manage user-specific enrollment information.
- Maintain separate access permissions for students and administrators.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| API Integration | Axios |
| Backend | Node.js, Express.js |
| Authentication | JSON Web Tokens (JWT) |
| Database | PostgreSQL |
| Development Tools | npm, Git, GitHub |
| Deployment | Netlify |

## 4. Application Architecture

The application follows a client-server architecture with a separation of frontend, backend, and database responsibilities.

### Architecture Overview

```text
             USER
               |
               v
       REACT FRONTEND
        (Vite + Tailwind)
               |
               v
        AXIOS API LAYER
               |
       HTTP Requests/Responses
               |
               v
       NODE.JS + EXPRESS
               |
       +-------+--------+
       |       |        |
       v       v        v
     Routes Controllers Middleware
               |
               v
          DATA MODELS
               |
               v
          POSTGRESQL
```

### Frontend Architecture
- **Pages:** Handle application screens and navigation.
- **Components:** Provide reusable UI elements.
- **Services:** Manage communication with backend APIs using Axios.
- **Authentication:** JWT tokens are stored in localStorage.
- **Axios Interceptors:** Automatically attach authentication tokens to API requests.

### Backend Architecture
- **Routes:** Define REST API endpoints.
- **Controllers:** Handle application logic and HTTP requests.
- **Models:** Manage database interactions.
- **Middleware:** Handle authentication and authorization.
- **Express Server:** Initializes the backend and coordinates API requests.

### Database
PostgreSQL is used for persistent storage of application data, including user information, courses, books, and enrollment records.

## 5. Setup and Installation

### Prerequisites
Make sure the following tools are installed:

- Node.js (v16 or higher)
- npm
- PostgreSQL
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/AdarshK03/LMS.git

cd LMS
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/lms_db
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Create the PostgreSQL database:

```bash
createdb lms_db
```

### Step 3: Start the Backend

Run the backend development server:

```bash
npm run dev
```

Alternatively:

```bash
node src/index.js
```

The backend will be available at:

`http://localhost:5000`

### Step 4: Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 5: Start the Frontend

```bash
npm run dev
```

The frontend will generally be available at:

`http://localhost:5173`

## 6. API Documentation

The backend exposes RESTful APIs for authentication, user management, courses, books, and enrollments.

**Base URL:**

`http://localhost:5000/api`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate an existing user |

### User Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users/me` | Retrieve authenticated user details |
| GET | `/users/:id/enrollments` | Retrieve user enrollments |

### Courses

| Method | Endpoint | Description |
|---|---|---|
| GET | `/courses` | Retrieve available courses |
| GET | `/courses/:id` | Retrieve specific course details |
| POST | `/courses` | Create a course (Admin) |
| PUT | `/courses/:id` | Update a course |
| DELETE | `/courses/:id` | Delete a course |

### Books and Library Resources

| Method | Endpoint | Description |
|---|---|---|
| GET | `/books` | Retrieve available books |
| POST | `/books` | Add or register a book (Admin) |

### Enrollments

| Method | Endpoint | Description |
|---|---|---|
| POST | `/enrollments` | Enroll a user in a course |

### File Upload

| Method | Endpoint | Description |
|---|---|---|
| POST | `/uploads` | Upload a learning resource |

**Note:** Protected endpoints require a valid JWT token in the Authorization header.

Example:

```http
Authorization: Bearer JWT_TOKEN
```

## 7. Screenshots and Demonstration

The application can be explored through the deployed frontend.

**Live Application:** [https://vu-library.netlify.app/](https://vu-library.netlify.app/)

**Source Code:** [https://github.com/AdarshK03/LMS](https://github.com/AdarshK03/LMS)

Screenshots of the following application workflows can be added here:

- User registration and login.
- Course and resource browsing.
- Course details and enrollment.
- Administrative resource management.

## 8. AI Development Experience – Code0

During the development of this project, Code0 was used as an AI-powered development assistant to support implementation, improve development efficiency, and assist with debugging.

Instead of relying entirely on generated code, Code0 was used to understand implementation approaches, accelerate repetitive development tasks, and identify potential issues. Its suggestions were reviewed and adapted to fit the application's existing architecture and requirements.

### Specific Tasks Performed Using Code0

1. **Frontend Component Development:** Used Code0 to assist in developing and refining reusable React components and structuring application pages for better maintainability.

2. **REST API Integration:** Used AI assistance to understand and implement communication between the React frontend and Express backend using Axios, including handling API requests and responses.

3. **Authentication Implementation:** Utilized Code0 to assist with JWT-based authentication workflows, protected routes, and attaching authentication tokens to API requests.

4. **Backend Debugging:** Used Code0 to analyze backend implementation issues, understand errors, and identify improvements in Express routes, controllers, and middleware.

5. **Code Optimization and Understanding:** Leveraged AI-generated suggestions to improve code readability, reduce repetitive code, and better understand the interaction between frontend components, backend APIs, and PostgreSQL.

### Key Takeaway

Working with Code0 provided practical experience in AI-assisted software development. It helped me understand how AI tools can be integrated into the development workflow while reinforcing the importance of reviewing generated code, understanding the underlying implementation, and validating functionality before integrating changes.

## 9. Future Enhancements

Potential improvements to the application include:

- AI-powered semantic search for educational resources.
- Personalized course and book recommendations.
- Natural-language search for learning materials.
- Improved administrative analytics and dashboards.
- Enhanced resource categorization and filtering.

---

## Conclusion

The LMS project demonstrates the development of a full-stack web application using modern JavaScript technologies, REST APIs, JWT authentication, and relational database management.

It provided practical exposure to frontend and backend integration, database-driven application development, authentication workflows, and the use of AI-assisted development tools such as Code0.
