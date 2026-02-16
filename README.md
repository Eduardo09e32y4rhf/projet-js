# User Management API

This is a simple Node.js application built with Express and Prisma (using MongoDB).

## Prerequisites

- Node.js (v14 or higher recommended)
- MongoDB Database (Local or Atlas)

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   Create a `.env` file in the root directory and add your MongoDB connection string:
   ```env
   DATABASE_URL="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority"
   ```

3. Generate Prisma Client:
   Since the schema is located in `hello-prisma/prisma/schema.prisma`, run:
   ```bash
   npx prisma generate --schema=./hello-prisma/prisma/schema.prisma
   ```

## Running the Server

Start the server using:
```bash
node server.js
```
The server will start on port 3000.

## API Endpoints

### Create User
**POST** `/usuarios`

Request body:
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "age": "25"
}
```

### List Users
**GET** `/usuarios`

Returns a list of all users.
