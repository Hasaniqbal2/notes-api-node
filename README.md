# Notes API

A RESTful API backend for managing notes, built with Node.js, Express, and MongoDB.

## Features

- **Create a Note**: Add new notes to the database.
- **Get All Notes**: Retrieve a list of all notes.
- **Update a Note**: Modify an existing note by its ID.
- **Delete a Note**: Remove a note from the database by its ID.
- **Error Handling**: Centralized error handling for API routes.

## Tech Stack

- **Node.js**: JavaScript runtime environment
- **Express.js**: Web framework for Node.js
- **MongoDB**: NoSQL database
- **Mongoose**: ODM library for MongoDB and Node.js
- **Dotenv**: Environment variable management

## Prerequisites

- [Node.js](https://nodejs.org/) installed
- MongoDB instance (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

## Installation

1. Clone the repository (if applicable):
   ```bash
   git clone <your-repo-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd "Mongo" # or the name of your directory
   ```

3. Install the dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory based on your configuration:
   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   ```

## Running the Application

To start the server, run:

```bash
node server.js
```
The server will start running on the specified `PORT` (default is 3000).

## API Endpoints

| Method | Endpoint      | Description           |
|--------|---------------|-----------------------|
| POST   | `/notes`      | Create a new note     |
| GET    | `/notes`      | Get all notes         |
| PATCH  | `/notes/:id`  | Update a note by ID   |
| DELETE | `/notes/:id`  | Delete a note by ID   |

## Project Structure

```text
├── .env                # Environment variables
├── package.json        # Project metadata and dependencies
├── server.js           # Application entry point
└── src/
    ├── app.js          # Express app setup and route definitions
    ├── controllers/    # Route controllers (e.g., note.controller.js)
    ├── db/             # Database connection configuration (db.js)
    ├── middleware/     # Custom middleware (e.g., errorHandler.js)
    └── models/         # Mongoose models (e.g., note.model.js)
```

## License

ISC
