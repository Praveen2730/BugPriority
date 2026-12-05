
# 🐞 BugPriority

### Automated Bug Prioritization System

BugPriority is a full-stack web application designed to help
software development teams identify, prioritize, track and
manage software bugs efficiently.

## Problem Statement

Software development teams often receive numerous bug reports.
Manually prioritizing these bugs can be time-consuming and
inconsistent.

BugPriority solves this problem by automatically calculating
priority scores based on multiple impact factors.

## Key Features

- Automated bug priority calculation
- Bug creation, editing and deletion
- Priority-based bug sorting
- Search and filtering
- Bug status management
- Interactive analytics dashboard
- Priority distribution charts
- Bug reporting trends
- CSV report export
- Custom login interface
- Spring Security authentication
- CSRF protection
- Secure logout
- MySQL database integration
- Modern dark-themed user interface

## Technology Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- Hibernate
- REST APIs

### Frontend
- HTML5
- CSS3
- JavaScript
- Chart.js

### Database
- MySQL

### Development Tools
- IntelliJ IDEA
- Maven
- Postman

## How It Works

1. The user signs into the dashboard.
2. The user submits a software bug.
3. The system evaluates multiple impact factors.
4. A priority score is automatically calculated.
5. The bug is assigned a priority level.
6. Bugs are displayed in priority order.
7. Users can update bug details and track resolution.
8. Analytics provide insights into reported bugs.

## Priority Factors

- Severity
- Business Impact
- Frequency
- Users Affected
- Security Impact
- Workaround Availability

## Priority Levels

- CRITICAL
- HIGH
- MEDIUM
- LOW

## Bug Status

- OPEN
- IN_PROGRESS
- RESOLVED

## System Architecture

Frontend → REST Controller → Service Layer
→ Repository Layer → MySQL Database

## Security

The application uses Spring Security for authentication
and access control, with CSRF protection for requests
that modify application data.

## Running the Application

1. Install Java and MySQL.
2. Configure the MySQL database.
3. Configure the required application credentials.
4. Open the project in IntelliJ IDEA.
5. Run BugPriorityApplication.
6. Open http://localhost:8080 in a browser.

## Future Enhancements

- AI-powered bug classification
- Duplicate bug detection
- Developer assignment
- Role-based access control
- Email notifications
- Resolution time prediction
- Cloud deployment

## Project Objective

To improve software development productivity through
automated, consistent and impact-based bug prioritization.

## License

License not yet specified.

## Application Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Automated Bug Priority Queue
![Bug Priority Queue](screenshots/bug-queue.png)

### Interactive Bug Analytics
![Bug Analytics](screenshots/analytics.png)
