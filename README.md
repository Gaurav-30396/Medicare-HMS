# MediCare HMS — Hospital Management System

A full-stack Hospital Management System designed to simplify hospital operations through dedicated interfaces for administrators, doctors, and patients.

## Features

### Patient
- User registration and login
- Secure authentication
- View and update profile
- Browse available doctors
- Book appointments
- View appointment details
- Cancel appointments

### Doctor
- Doctor dashboard
- View appointment requests
- Confirm or reject appointments
- Mark appointments as completed
- View patient information

### Admin
- Admin dashboard
- Manage doctors
- Manage appointments
- Manage hospital departments

## Technology Stack

**Frontend**
- HTML5
- CSS3
- JavaScript (ES6+)

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB
- Mongoose

**Authentication & Security**
- JSON Web Tokens (JWT)
- bcrypt
- HTTP-only cookies
- Role-based access control

**Deployment**
- Netlify
- Render

## Project Structure

```text
Medicare-HMS/
│
├── Backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/
│   ├── utils/
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── css/
│   ├── js/
│   └── *.html
│
├── .gitignore
└── README.md
```

## Getting Started

### 1. Install Dependencies

Navigate to the Backend directory:

```bash
cd Backend
npm install
```

### 2. Environment Variables

Create a `.env` file inside the Backend directory and configure the required environment variables:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
DB_NAME=your_database_name
ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d
FRONTEND_URL=http://127.0.0.1:5500
```

Use the exact variable names expected by your backend configuration.

### 3. Start the Backend

```bash
npm run dev
```

### 4. Run the Frontend

Open the `frontend` directory and run `index.html` using a local development server, such as the VS Code Live Server extension.

Ensure the API base URL in the frontend configuration points to your local backend.

## Authentication & Authorization

- Passwords are hashed using bcrypt.
- JWT access and refresh tokens are used for authentication.
- HTTP-only cookies are used to handle authentication tokens.
- Middleware validates user identity.
- Role-based authorization restricts access to specific resources.
- Separate permissions are maintained for patients, doctors, and administrators.

## Appointment Management

The appointment system supports the following lifecycle:

```text
Pending
   |
   ├── Confirmed
   |      |
   |      └── Completed
   |
   ├── Rejected
   |
   └── Cancelled
```

The backend validates appointment details and enforces ownership and authorization rules.

## Key Learnings

- REST API development using Express.js
- Frontend and backend integration
- JWT-based authentication
- Middleware and role-based authorization
- MongoDB schema design using Mongoose
- Appointment lifecycle management
- Backend validation and error handling
- Full-stack application deployment

## Future Improvements

- Online payment integration
- Email and appointment notifications
- Doctor availability calendar
- Improved appointment scheduling

## Author

**Gaurav Kumar**

Computer Science Undergraduate
