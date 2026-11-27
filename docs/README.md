# Academix – Smart Academic Management System

**Academix** is a web-based academic management application designed to automate and streamline institutional operations in schools and colleges. It incorporates a facial recognition-based attendance management system to simplify attendance tracking, reduce manual intervention, and improve administrative efficiency.

The application follows a modular architecture built with React.js, Django REST Framework, and MySQL, with Docker supporting containerized development and deployment.

---

## Overview

Academix aims to provide educational institutions with a centralized platform for managing academic information and automating attendance-related processes.

The system leverages facial recognition technology to identify registered students and record their attendance, offering an efficient alternative to traditional manual attendance methods.

## Key Features

- **Facial Recognition-Based Attendance:** Automates student identification and attendance recording using facial recognition technology.
- **Student Management:** Supports centralized management of student information and academic records.
- **Faculty Management:** Maintains faculty-related information.
- **Authentication and Authorization:** Provides secure user authentication and role-based access control.
- **Attendance Management:** Supports attendance recording, retrieval, and monitoring.
- **RESTful API Integration:** Enables seamless communication between the frontend and backend.
- **Responsive User Interface:** Provides an interactive interface developed using React.js and Tailwind CSS.
- **Containerized Environment:** Uses Docker to maintain consistent application environments.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Styling | Tailwind CSS |
| Backend | Python |
| Backend Framework | Django |
| API Development | Django REST Framework |
| Database | MySQL |
| Containerization | Docker |

## System Architecture

Academix follows a three-tier client-server architecture.

1. **Presentation Layer:** React.js and Tailwind CSS provide the user interface.
2. **Application Layer:** Django and Django REST Framework handle business logic, authentication, API requests, and application processing.
3. **Data Layer:** MySQL manages persistent application data.

Docker provides a consistent environment for application services.

### Architecture Overview

```mermaid
flowchart TB
    U[Users]
    FE[Frontend<br/>React.js + Tailwind CSS]
    API[Django REST Framework<br/>REST APIs]
    BE[Backend<br/>Python + Django]
    FR[Facial Recognition Module]
    DB[(MySQL Database)]

    U --> FE
    FE <-->|HTTP / JSON| API
    API --> BE
    BE <--> FR
    BE <--> DB
```

## Project Structure

The following is a suggested high-level repository structure. Adapt it to match the actual implementation.

```text
Academix/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── manage.py
│   ├── config/
│   ├── apps/
│   ├── requirements.txt
│   └── ...
│
├── docker-compose.yml
├── Dockerfile
├── .env.example
├── .gitignore
└── README.md
```

## Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

Ensure the following tools are installed:

- [Git](https://git-scm.com/)
- [UV](https://[astraluv-link]/)
- [Python](https://www.python.org/)
- [Node.js](https://nodejs.org/)
- [MySQL](https://www.mysql.com/)
- [Docker](https://www.docker.com/) (for containerized execution)

### 1. Clone the Repository

```bash
git clone https://github.com/FS-7/Academix.git
cd Academix
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
uv sync
```

### 3. Database Configuration

Create a MySQL database for Academix:

```sql
CREATE DATABASE academix;
```

Configure the database connection in your backend environment variables.

Example configuration:

```env
DB_NAME=academix
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306
```

Ensure that the Django database settings are configured to read these variables.

### 4. Apply Database Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Create a Superuser

```bash
python manage.py createsuperuser
```

Follow the prompts to create an administrative account.

### 6. Run the Backend Server

```bash
python manage.py runserver
```

The Django development server will be available at:

```text
http://127.0.0.1:8000/
```

### 7. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will be available at the URL displayed in your terminal, commonly:

```text
http://localhost:5173/
```

*Note: The commands and default ports may vary depending on the actual project configuration.*

## Docker Deployment

Academix supports Docker-based containerization for consistent development and deployment environments.

If the repository contains a configured `docker-compose.yml`, start the application using:

```bash
docker compose up --build
```

To run the containers in detached mode:

```bash
docker compose up -d --build
```

To stop the application:

```bash
docker compose down
```

Ensure that the required environment variables and database configuration are supplied before starting the containers.

## Environment Variables

The following is an illustrative environment configuration:

```env
# Django Configuration
SECRET_KEY=your_django_secret_key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# MySQL Configuration
DB_NAME=academix
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306
```

Create a `.env` file using the variables required by your application.

**Security Note:** Never commit `.env` files, database credentials, Django secret keys, or sensitive biometric data to a public repository. Use `.env.example` to document required configuration variables without including real secrets.

## Application Workflow

The general attendance workflow is as follows:

1. The administrator registers student information and associated facial reference data.
2. The student appears before the configured camera.
3. The system captures and processes the facial input.
4. The facial recognition module compares the captured input against registered facial references.
5. The system identifies the student if the configured recognition threshold is satisfied.
6. The backend validates the attendance request.
7. The attendance record is stored in the MySQL database.
8. Authorized users can retrieve and monitor attendance information.

## Testing

Testing is performed to verify application functionality, reliability, and security.

Recommended testing areas include:

- **Unit Testing:** Validation of individual backend and frontend components.
- **Integration Testing:** Verification of communication between React, Django, and MySQL.
- **API Testing:** Validation of REST API endpoints using Postman.
- **Functional Testing:** Verification of authentication, student management, and attendance workflows.
- **Performance Testing:** Evaluation of API response times and facial recognition processing.
- **Security Testing:** Verification of authentication, authorization, and sensitive data protection.

## Security and Privacy

Since Academix may process personal and biometric information, security and privacy are important design considerations.

The application should incorporate:

- Secure password hashing.
- Role-based access control.
- Protected REST API endpoints.
- HTTPS for data transmission.
- Restricted access to biometric reference data.
- Appropriate data retention and deletion policies.
- Database backup and recovery mechanisms.
- Manual attendance verification for recognition failures.

Facial recognition accuracy and presentation-attack resistance should be evaluated before using the system in operational institutional environments.

## Future Enhancements

Potential improvements to Academix include:

- Timetable and scheduling management.
- Examination and result management.
- Automated attendance analytics and reports.
- Parent and guardian access portal.
- Email and notification integration.
- Advanced institutional dashboards.
- Mobile application support.
- Integration with third-party academic management platforms.

## Contributing

Contributions and suggestions for improving Academix are welcome.

To contribute:

1. Fork the repository.
2. Create a feature branch.

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Commit your changes.

   ```bash
   git commit -m "Add: your feature description"
   ```

4. Push the branch.

   ```bash
   git push origin feature/your-feature-name
   ```

5. Open a Pull Request describing your changes.