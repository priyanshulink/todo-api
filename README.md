# Todo API

RESTful API for managing todos with Node.js, Express, and MongoDB.

## Features
- Create, Read, Update, Delete (CRUD) operations for todos
- MongoDB database integration
- Express server

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```
PORT=3000
MONGODB_URL=your_mongodb_connection_string
```

3. Run the server:
```bash
npm start
```

## API Endpoints

- `POST /api/v1/createTodo` - Create a new todo
- `GET /api/v1/getTodos` - Get all todos
- `GET /api/v1/getTodo/:id` - Get todo by ID
- `PUT /api/v1/updateTodo/:id` - Update todo
- `DELETE /api/v1/deleteTodo/:id` - Delete todo
