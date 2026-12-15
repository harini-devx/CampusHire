# CampusHire – Student Placement Management System

A web-based student placement management platform designed to simplify and organize campus recruitment activities.

## 🚀 Overview

CampusHire helps educational institutions manage student placement information through a centralized platform. It provides an organized way to maintain student profiles, manage resumes, and support placement-related activities.

## ✨ Key Features

- **Student Registration & Login** – Secure user registration and authentication.
- **Student Profile Management** – Store and update student details.
- **Resume Management** – Upload and manage student resumes.
- **Placement Management** – Organize placement-related information.
- **Responsive Interface** – User-friendly design for different screen sizes.
- **Progressive Web App (PWA)** – Installable application with offline access to the cached app shell.

## 🛠️ Technologies Used

| Layer | Technologies |
|---|---|
| Backend | Java, Spring Boot |
| Frontend | HTML, CSS, JavaScript, Bootstrap |
| Database | MySQL |
| Build Tool | Maven |
| Application Type | Progressive Web App (PWA) |

## 📁 Project Structure

```text
CampusHire/
├── src/
│   └── main/
│       ├── java/
│       └── resources/
│           ├── static/
│           └── application.properties
├── pom.xml
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Java 21
- MySQL
- Maven
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/harini-devx/CampusHire.git
```

2. Navigate to the project directory:

```bash
cd CampusHire
```

3. Create a MySQL database named:

```sql
CREATE DATABASE campushire;
```

4. Configure your database environment variables:

```text
DB_URL=jdbc:mysql://localhost:3306/campushire
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
```

5. Run the application:

```bash
mvn spring-boot:run
```

6. Open your browser:

```text
http://localhost:8080
```

## 📱 Progressive Web App

CampusHire supports installation as a desktop or mobile-style application through compatible browsers.

The application shell can be cached for offline access. Backend services and database-dependent features require the server and database to be available.

## 🔮 Future Enhancements

- Placement statistics and analytics dashboard.
- Company and recruiter management.
- Job application tracking.
- Placement eligibility checking.
- Automated placement notifications.

## 👩‍💻 Developer

**Harini S.**

- GitHub: [@harini-devx](https://github.com/harini-devx)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/hariniseenivasan/)

---

⭐ If you find this project interesting, consider giving it a star!
## 📸 Application Screenshots

### Desktop View
![CampusHire Desktop](screenshots/campushire-desktop.png)

### Mobile View
![CampusHire Mobile](screenshots/campushire-mobile.png)
