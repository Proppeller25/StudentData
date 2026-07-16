# Student Data API

This project is a simple Express.js API for managing student records in memory.

## Features

- Get a welcome message from the home route
- Create a new student
- Get all students
- Get one student by ID
- Update a student
- Delete a student

## Requirements

- Node.js installed on your machine
- npm installed with Node.js

## Installation

1. Open the project folder in your terminal.
2. Run:

```bash
npm install
```

## Start the server

Run:

```bash
npm start
```

The server will start on:

```text
http://localhost:3000
```

## How to use the app

1. Open your browser or API client and visit the home route:

```bash
http://localhost:3000/
```

2. Use the student endpoints to create, view, update, or delete records.
3. You can test the API with tools such as Postman, Insomnia, or curl.
4. Since the data is stored in memory, any changes will be lost when the server restarts.

## API Endpoints

### 1. Home route

```bash
GET /
```

Returns a simple message that the API is running.

### 2. Get all students

```bash
GET /api/students
```

### 3. Get one student

```bash
GET /api/students/:id
```

Example:

```bash
GET /api/students/1
```

### 4. Create a student

```bash
POST /api/students
```

Send a JSON body like this:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phoneNumber": "08012345678",
  "level": 3,
  "dateOfBirth": "10-05-2017"
}
```

Notes:
- `level` must be between 1 and 6.
- `dateOfBirth` should be in the format `dd-mm-yyyy`.

### 5. Update a student

```bash
PUT /api/students/:id
```

Example JSON body:

```json
{
  "name": "Jane Doe",
  "level": 4
}
```

### 6. Delete a student

```bash
DELETE /api/students/:id
```

Example:

```bash
DELETE /api/students/1
```

## Notes

- The data is stored in memory, so it will reset when the server restarts.
- You can test the API using tools like Postman, Insomnia, or curl.
