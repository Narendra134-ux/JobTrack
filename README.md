# JobTrack – Full Stack Job Application Tracker

JobTrack is a full-stack web application designed to help job seekers organize job applications, track application statuses, manage interview schedules and monitor their job search progress through a centralized dashboard.

Built using Java, Spring Boot, React.js and MySQL, the application implements JWT-based authentication, user-specific data management and cloud deployment on AWS EC2.

## Features

- User registration and login
- JWT-based authentication and authorization
- Secure password hashing using BCrypt
- Create, read, update and delete job applications
- User-specific application management
- Search, filtering, sorting and pagination
- Application status tracking
- Interactive dashboard statistics
- Upcoming interview tracking
- Responsive user interface
- RESTful API integration
- Input validation and exception handling
- AWS cloud deployment with HTTPS

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Java |
| Backend | Spring Boot, Spring Security |
| Frontend | React.js, Vite, Bootstrap, Axios |
| Database | MySQL |
| ORM | Hibernate, Spring Data JPA |
| Authentication | JWT, BCrypt |
| Cloud Platform | AWS EC2 |
| Operating System | Ubuntu |
| Web Server | Nginx |
| SSL Certificate | Let's Encrypt |
| Build Tools | Maven, npm |
| API Testing | Postman |
| Version Control | Git, GitHub |
| Development Tools | IntelliJ IDEA, VS Code |

## System Architecture

```mermaid
flowchart TD
    A[User Browser] -->|HTTPS| B[Nginx Reverse Proxy]
    B --> C[React Frontend]
    B -->|REST API| D[Spring Boot Backend]
    D --> E[Spring Security and JWT]
    E --> F[Controller Layer]
    F --> G[Service Layer]
    G --> H[Repository Layer]
    H --> I[(MySQL Database)]
```

## Project Structure

```text
JobTrack/
├── jobtrack/
│   ├── src/main/java/com/jobtrack/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── entity/
│   │   ├── exception/
│   │   ├── repository/
│   │   ├── security/
│   │   └── service/
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
├── jobtrack-frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## Application Statuses

- Applied
- Interview
- Offered
- Selected
- Rejected

## REST API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate user |

### Job Applications

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve user applications |
| POST | `/api/applications` | Create application |
| GET | `/api/applications/{id}` | Retrieve application by ID |
| PUT | `/api/applications/{id}` | Update application |
| DELETE | `/api/applications/{id}` | Delete application |
| GET | `/api/applications/paginated` | Search and paginate applications |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard` | Retrieve dashboard statistics |
| GET | `/api/dashboard/interviews` | Retrieve upcoming interviews |

Protected endpoints require a valid JWT Bearer token.

## Local Installation and Setup

### Prerequisites

- Java 17 or a newer compatible JDK
- MySQL Server
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Narendra134-ux/JobTrack.git
cd JobTrack
```

### 2. Create the Database

Execute the following SQL command in MySQL:

```sql
CREATE DATABASE jobtrack_db;
```

### 3. Configure Environment Variables

The application uses environment variables to protect sensitive credentials.

| Variable | Description |
|---|---|
| JWT_SECRET | Base64-encoded JWT signing secret |
| SPRING_DATASOURCE_PASSWORD | Local MySQL password |
| SPRING_DATASOURCE_USERNAME | MySQL username |
| SPRING_DATASOURCE_URL | Optional database connection URL |

Generate a secure JWT secret and configure these variables locally before starting the backend.

Actual credentials are not required in the source code and must never be committed to GitHub.

### 4. Start the Backend

Open a terminal in the backend directory.

```powershell
cd jobtrack
.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 5. Start the Frontend

Open another terminal from the repository root.

```bash
cd jobtrack-frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Security Implementation

- JWT-based stateless authentication
- BCrypt password encryption through one-way hashing
- User-specific authorization
- Protected REST API endpoints
- Environment-based credential configuration
- Server-side input validation
- Global exception handling
- HTTPS communication
- CORS configuration

## AWS Cloud Deployment

JobTrack has been successfully deployed on AWS EC2 using an Ubuntu Linux server.

The deployment includes:

- AWS EC2 virtual server
- Java runtime environment
- MySQL database server
- Spring Boot executable JAR
- React production build
- Nginx reverse proxy
- Let's Encrypt SSL certificate
- Systemd service management
- AWS security group configuration

The backend is configured as a systemd service to start automatically when the EC2 instance starts.

## Live Demo

The application has been successfully deployed and manually tested on AWS EC2 with HTTPS.

**Live demonstration is available on request.**

The cloud instance may be stopped when not in use to minimize AWS resource consumption and hosting costs.

## Project Screenshots

Screenshots will be added to demonstrate the following modules:

- Login and registration
- Dashboard
- Add job application
- Application management
- Search and filtering
- Upcoming interviews

## Testing

The application was manually tested using Postman and browser-based testing.

Testing covered:

- User registration and authentication
- Invalid login credentials
- Duplicate registration
- CRUD operations
- User-specific data isolation
- Dashboard statistics
- Search and filtering
- Sorting and pagination
- HTTPS connectivity
- AWS deployment

A total of 26 production test cases were manually checked and reported as passed.

## Key Learning Outcomes

- Full-stack application development
- REST API design and implementation
- Spring Security and JWT authentication
- Database integration using Spring Data JPA
- React frontend and backend integration
- Layered application architecture
- Secure credential management
- AWS EC2 deployment
- Linux server management
- Nginx and HTTPS configuration
- Git and GitHub version control

## Future Enhancements

- Email notifications for upcoming interviews
- Export application reports
- Password reset functionality
- Advanced dashboard analytics
- Automated testing
- CI/CD pipeline integration

## Author

**Narendra**

GitHub: [Narendra134-ux](https://github.com/Narendra134-ux)

---

Developed as a full-stack Java portfolio project demonstrating backend development, frontend integration, database management, application security and AWS cloud deployment.