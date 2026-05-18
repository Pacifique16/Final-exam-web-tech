# Student Study Room Booking System (SSRBS)

A full-stack web application that allows students and class representatives to book study rooms on campus.

- **Backend:** Spring Boot REST API
- **Frontend:** React JS
- **Database:** PostgreSQL

---

## How to Run

### Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+
- PostgreSQL 14+

### 1. Database Setup
Open pgAdmin or psql and run:
```sql
CREATE DATABASE SSRBS_DB;
```

### 2. Backend
```bash
cd backend
mvn spring-boot:run
```
Runs on `http://localhost:8080`

> Update `backend/src/main/resources/application.properties` with your PostgreSQL username and password if different from the defaults.

### 3. Frontend
```bash
cd frontend
npm install
npm start
```
Opens on `http://localhost:3000`

---

## Project Structure

```
SSRBS/
├── backend/                        # Spring Boot project
│   └── src/main/java/com/ssrbs/
│       ├── SsrbsApplication.java
│       ├── entity/
│       │   ├── Room.java
│       │   └── Booking.java
│       ├── repository/
│       │   ├── RoomRepository.java
│       │   └── BookingRepository.java
│       ├── service/
│       │   ├── RoomService.java
│       │   └── BookingService.java
│       └── controller/
│           ├── RoomController.java
│           └── BookingController.java
├── frontend/                       # React JS project
│   └── src/
│       ├── index.js
│       ├── App.js
│       ├── api/
│       │   └── api.js
│       └── pages/
│           ├── RoomsPage.js
│           ├── BookingPage.js
│           └── BookingListPage.js
└── SSRBS_API.postman_collection.json
```

---

## Backend — File Explanations

### `SsrbsApplication.java`
The entry point of the Spring Boot application. Contains the `main` method that starts the server. The `@SpringBootApplication` annotation enables auto-configuration and component scanning across all packages.

---

### `entity/Room.java`
Represents the `rooms` table in the database. Each field maps to a column:

| Field | Type | Description |
|---|---|---|
| id | UUID | Auto-generated primary key |
| name | String | Name of the room e.g. Library Room A |
| capacity | Integer | Maximum number of students allowed |
| location | String | Physical location e.g. Block A, Floor 1 |
| available | Boolean | Whether the room can still be booked |
| currentOccupancy | Integer | How many students have currently booked the room |

The `@Entity` annotation tells JPA to map this class to a database table. Getters and setters allow other classes to access the fields.

---

### `entity/Booking.java`
Represents the `bookings` table in the database:

| Field | Type | Description |
|---|---|---|
| id | UUID | Auto-generated primary key |
| studentName | String | Full name of the student |
| studentId | String | Institutional student ID |
| roomId | UUID | Foreign key referencing the rooms table |
| bookingDate | String | Date of booking in YYYY-MM-DD format |
| released | Boolean | False when active, true when the room is released |

---

### `repository/RoomRepository.java`
An interface that extends `JpaRepository<Room, UUID>`. Spring Data JPA automatically provides all standard database operations — `findAll()`, `findById()`, `save()`, `deleteById()` — without writing any SQL.

---

### `repository/BookingRepository.java`
Same concept as RoomRepository but for the Booking entity. Provides all CRUD operations for bookings automatically.

---

### `service/RoomService.java`
Contains the business logic for room operations:

- `getAllRooms()` — fetches all rooms from the database
- `getRoomById(id)` — fetches a single room by UUID
- `createRoom(room)` — saves a new room
- `updateRoom(id, room)` — finds a room by ID, updates its fields, and saves it
- `makeRoomAvailable(id)` — utility method to manually set a room to available

---

### `service/BookingService.java`
The most important service — contains the core booking logic:

- `getAllBookings()` — returns all bookings
- `createBooking(booking)` — validates that the booking date is not in the past, checks the room exists and is available, increments `currentOccupancy`, sets `available = false` if occupancy reaches capacity, then saves the booking with `released = false`
- `releaseBooking(id)` — sets `released = true`, decrements `currentOccupancy`, sets room back to `available = true`
- `cancelBooking(id)` — deletes the booking, decrements `currentOccupancy`, and sets the room back to available

---

### `controller/RoomController.java`
Exposes the Room REST endpoints. Receives HTTP requests and delegates to RoomService:

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/rooms | Get all rooms |
| GET | /api/rooms/{id} | Get a single room |
| POST | /api/rooms | Add a new room |
| PUT | /api/rooms/{id} | Update a room |

`@CrossOrigin(origins = "*")` allows the React frontend on port 3000 to call this API on port 8080 without being blocked by the browser's CORS policy.

---

### `controller/BookingController.java`
Exposes the Booking REST endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/bookings | Get all bookings |
| POST | /api/bookings | Create a booking |
| DELETE | /api/bookings/{id} | Cancel and delete a booking |
| PUT | /api/bookings/{id} | Release a booking |

Returns `400 Bad Request` with an error message if validation fails (e.g. past date, room unavailable).

---

### `application.properties`
Configuration file for the Spring Boot application:

```properties
server.port=8080
spring.datasource.url=jdbc:postgresql://localhost:5432/SSRBS_DB
spring.datasource.username=postgres
spring.datasource.password=postgres
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

- `ddl-auto=update` — Hibernate automatically creates or updates the database tables from the entity classes on startup. No SQL scripts needed.
- `show-sql=true` — prints every SQL query to the console for debugging.

---

## Frontend — File Explanations

### `public/index.html`
The single HTML file of the entire React app. Contains one `<div id="root">` element. React injects the whole application into that div at runtime.

---

### `src/index.js`
The JavaScript entry point. Finds the `root` div in `index.html` and renders the `App` component into it using `ReactDOM.createRoot`. This is what starts the React application.

---

### `src/api/api.js`
Creates and exports a configured Axios instance with `baseURL` set to `http://localhost:8080/api`. All pages import this and call `api.get(...)` or `api.post(...)` without repeating the full URL. If the backend URL changes, only this file needs to be updated.

---

### `src/App.js`
The root component. Sets up React Router with three routes and renders the navigation bar at the top:

| Route | Component |
|---|---|
| / | RoomsPage |
| /book | BookingPage |
| /bookings | BookingListPage |

Uses `NavLink` instead of a regular link so the active page link gets a highlighted style automatically.

---

### `src/pages/RoomsPage.js`
The landing page. Uses `useEffect` to fetch all rooms from `GET /api/rooms` on load and displays each room as a card showing name, location, occupancy out of capacity, and an Available or Booked badge. Also contains a form to add a new room — on submit it calls `POST /api/rooms` and refreshes the list. `useState` manages the form values and success/error messages.

---

### `src/pages/BookingPage.js`
The booking form page. On load it fetches rooms and filters to only those where `available = true` AND `currentOccupancy < capacity` — only those appear in the dropdown. The form collects:
- Student full name
- Student ID
- Room (dropdown)
- Booking date (past dates are blocked via the `min` attribute on the date input AND validated on the backend)

On submit it calls `POST /api/bookings`. After a successful booking the room list reloads so the dropdown updates immediately.

---

### `src/pages/BookingListPage.js`
Displays all bookings in a table. Fetches both rooms and bookings on load — rooms are stored in a `id → name` map so the table shows the room name instead of a raw UUID. Each row has:
- **Cancel button** — calls `DELETE /api/bookings/{id}`, deletes the booking and frees the room
- **Release button** — calls `PUT /api/bookings/{id}`, marks the booking as released and makes the room available again

The table refreshes automatically after every action.

---

### `package.json`
The configuration file for the React project. Lists all dependencies (React, ReactDOM, React Router DOM, Axios, React Scripts) and defines the `start` and `build` scripts. Running `npm install` reads this file and downloads everything needed.

---

## Key Business Rules

1. A room disappears from the booking dropdown only when its `currentOccupancy` reaches its `capacity` — not just because one person booked it.
2. Booking date cannot be in the past — validated on both the frontend (date picker `min`) and the backend (`LocalDate.parse` + `isBefore(LocalDate.now())`).
3. Cancelling a booking deletes it and frees one spot in the room.
4. Releasing a booking keeps the record but marks it as released and frees one spot in the room.
5. The database tables are created automatically by Hibernate on first run — no manual SQL needed.

---

## API Testing

Import `SSRBS_API.postman_collection.json` into Postman to test all endpoints. The collection includes pre-filled request bodies and uses `{{roomId}}` and `{{bookingId}}` variables — set these from the UUIDs returned by the API responses.
