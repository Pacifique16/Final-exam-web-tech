========================================================
  STUDENT STUDY ROOM BOOKING SYSTEM (SSRBS)
  README - Setup & Run Instructions
========================================================

PROJECT STRUCTURE
-----------------
SSRBS/
├── backend/        --> Spring Boot REST API
└── frontend/       --> React JS Frontend


========================================================
  PART 1: BACKEND - SPRING BOOT
========================================================

PREREQUISITES
-------------
- Java 17 or higher (https://adoptium.net/)
- Maven 3.8+ (https://maven.apache.org/download.cgi)
- PostgreSQL 14+ (https://www.postgresql.org/download/)

STEP 1: CREATE THE DATABASE
----------------------------
1. Open pgAdmin or psql terminal
2. Run the following SQL command:

   CREATE DATABASE ssrbs_db;

STEP 2: CONFIGURE DATABASE CREDENTIALS
----------------------------------------
Open the file:
  backend/src/main/resources/application.properties

Update these lines to match your PostgreSQL setup:

  spring.datasource.url=jdbc:postgresql://localhost:5432/ssrbs_db
  spring.datasource.username=postgres
  spring.datasource.password=postgres

  (Change username and password to your actual PostgreSQL credentials)

STEP 3: RUN THE BACKEND
------------------------
Open a terminal/command prompt in the backend/ folder and run:

  mvn spring-boot:run

OR build and run the JAR:

  mvn clean package
  java -jar target/ssrbs-backend-0.0.1-SNAPSHOT.jar

The backend will start on: http://localhost:8080

AVAILABLE API ENDPOINTS
------------------------
Rooms:
  GET    http://localhost:8080/api/rooms          - Get all rooms
  GET    http://localhost:8080/api/rooms/{id}     - Get a single room
  POST   http://localhost:8080/api/rooms          - Add a new room
  PUT    http://localhost:8080/api/rooms/{id}     - Update a room

Bookings:
  GET    http://localhost:8080/api/bookings            - Get all bookings
  POST   http://localhost:8080/api/bookings            - Create a booking
  DELETE http://localhost:8080/api/bookings/{id}       - Cancel a booking
  PUT    http://localhost:8080/api/bookings/{id}       - Release a booking (makes room available)

SAMPLE POST /api/rooms body:
{
  "name": "Library Room A",
  "capacity": 20,
  "location": "Block A, Floor 1",
  "available": true
}

SAMPLE POST /api/bookings body:
{
  "studentName": "John Doe",
  "studentId": "STU2024001",
  "roomId": "<uuid-of-room>",
  "bookingDate": "2025-06-10",
  "timeSlot": "08:00 - 10:00"
}


========================================================
  PART 2: FRONTEND - REACT JS
========================================================

PREREQUISITES
-------------
- Node.js 18+ (https://nodejs.org/)
- npm (comes with Node.js)

STEP 1: INSTALL DEPENDENCIES
------------------------------
Open a terminal/command prompt in the frontend/ folder and run:

  npm install

STEP 2: RUN THE FRONTEND
--------------------------
Still in the frontend/ folder, run:

  npm start

The React app will open automatically at: http://localhost:3000

IMPORTANT: Make sure the backend is running on port 8080 before
           starting the frontend, otherwise API calls will fail.


========================================================
  PAGES & NAVIGATION
========================================================

  /            --> Rooms Page     (view all rooms, add new room)
  /book        --> Booking Page   (book a study room)
  /bookings    --> Bookings List  (view, cancel, release bookings)

Navigation bar is available at the top of every page.


========================================================
  NOTES
========================================================

- The database tables (rooms, bookings) are auto-created by
  Hibernate on first run (ddl-auto=update). No SQL scripts needed.

- When a booking is created, the room's "available" field is
  automatically set to false.

- When a booking is released or cancelled, the room's "available"
  field is automatically set back to true.

- The booking dropdown on the Booking Page only shows rooms
  that are currently available.

- CORS is enabled on the backend for all origins (*) so the
  React frontend can communicate with the Spring Boot API.


========================================================
  TECH STACK
========================================================

Backend:
  - Java 17
  - Spring Boot 3.2.5
  - Spring Web
  - Spring Data JPA
  - PostgreSQL
  - Maven

Frontend:
  - React 18
  - React Router DOM v6
  - Axios
  - Functional Components (useState, useEffect)

========================================================
