# MVNU Community

## Project Overview

MVNU Community is a web application being developed as part of the Computer Applications Practicum I and II courses at Mount Vernon Nazarene University.

The application is intended to provide a centralized platform for campus discussions, lost-and-found listings, and upcoming campus events.

## Current Development Status

This repository contains the initial prototype developed during the first semester of the practicum. The prototype demonstrates successful communication between the frontend, backend, and database.

The primary application features will be implemented during the second semester.

## Technologies Used

- React
- Vite
- JavaScript
- Node.js
- Express
- PostgreSQL
- Git and GitHub

## Prerequisites

The following software must be installed before running the application:

- Node.js and npm
- PostgreSQL
- Git

pgAdmin 4 is recommended for managing the PostgreSQL database.

## Installation Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/ItsTeaTim/mvnu-community.git
cd mvnu-community
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
cd ..
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

Windows PowerShell users may need to use `npm.cmd` instead of `npm`.

### 4. Configure PostgreSQL

Ensure that PostgreSQL is installed and running on port 5432.

Using pgAdmin or another PostgreSQL client, connect as a database administrator and execute the following statements individually:

```sql
CREATE DATABASE "mvnu-community";
```

```sql
CREATE USER mvnu_app WITH PASSWORD 'your_password_here';
```

```sql
GRANT CONNECT ON DATABASE "mvnu-community" TO mvnu_app;
```

Connect to the newly created `mvnu-community` database and execute:

```sql
GRANT USAGE, CREATE ON SCHEMA public TO mvnu_app;
```

Replace the placeholder password with a secure password of your choosing.

### 5. Configure Environment Variables

Create a file named `.env` inside the `server` directory.

Add the following configuration:

```dotenv
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mvnu-community
DB_USER=mvnu_app
DB_PASSWORD="your_password_here"
```

The password must match the password assigned to the PostgreSQL user.

The `.env` file is excluded from version control to protect sensitive information.

## Running the Application

Two terminal windows are required to run the application.

### Terminal 1 — Express Backend

From the project root:

```bash
cd server
node server.js
```

The backend will be available at:

http://localhost:5000

### Terminal 2 — React Frontend

From the project root:

```bash
cd client
npm run dev
```

The frontend will be available at:

http://localhost:5173

## Testing the Prototype

Navigate to http://localhost:5173 in a web browser.

The application should display the MVNU Community heading, a successful database connection message, and a timestamp retrieved from PostgreSQL.

The backend can also be tested directly using the following endpoints:

- http://localhost:5000/api/test
- http://localhost:5000/api/db-test

## Planned Functionality

The following features are planned for future development:

- User registration and authentication
- Role-based permissions
- Campus discussion feed
- Posts, comments, and likes
- Lost-and-found listings
- Upcoming campus events
- Content reporting and moderation
- Administrative tools

## Troubleshooting

### Windows PowerShell Execution Policy Error

If PowerShell displays an error stating that running scripts is disabled on the system, use `npm.cmd` instead of `npm`.

For installing dependencies:

```powershell
npm.cmd install
```

For starting the frontend:

```powershell
npm.cmd run dev
```

This allows the application to run without modifying the system's PowerShell execution policy.

## Developer

Tim Burrows

Mount Vernon Nazarene University

Computer Apps Practicum I
