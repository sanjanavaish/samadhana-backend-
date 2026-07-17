# Samadhaan Trust Backend

Backend for Samadhaan Trust Website built with **Express.js** and **MongoDB**.

## Features

- User registration and management
- Donation management (one-time and monthly)
- Volunteer registration and management
- Help request submission and tracking
- Centralized error handling

## Project Structure

```
.
├── .env
├── .gitignore
├── package.json
├── README.md
├── public
    ├── logo.png
    └── favicon.ico
    └── stamp.png
    └── NotoSans-Regular.ttf
└── src
    ├── app.js
    ├── server.js
    ├── controllers
    │   ├── donation.controller.js
    │   ├── helpRequest.controller.js
    │   ├── payment.controller.js
    │   ├── user.controller.js
    │   └── volunteer.controller.js
    └── db
        └── db.js
    ├── middlewares
    │   └── errorHandler.js
    ├── models
    │   ├── donation.js
    │   ├── helpRequest.js
    │   ├── user.js
    │   └── volunteer.js
    ├── routes
    │   ├── donation.routes.js
    │   ├── helpRequest.routes.js
    │   ├── payment.routes.js
    │   ├── user.routes.js
    │   └── volunteer.routes.js
    │   └── webhook.routes.js
```

## Getting Started

### Prerequisites

- Node.js >= 14.x
- MongoDB database (local or Atlas)

### Installation

1. **Clone the repository:**

   ```sh
   git clone <repo-url>
   cd samadhaan-trust-backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Create a `.env` file in the root directory (see `.env` example below):

   ```bash
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   ```

### Running the Server

- **Development mode (with nodemon):**

  ```bash
  npm run dev
  ```

- **Production mode:**

  ```bash
  npm start
  ```

Server will run on the port specified in `.env` (default: 3000).

## API Endpoints

| Resource      | Endpoint             | Methods   | Description                |
| ------------- | -------------------- | --------- | -------------------------- |
| Users         | `/api/users`         | GET, POST | List, create users         |
| Donations     | `/api/donations`     | GET, POST | List, create donations     |
| Volunteers    | `/api/volunteers`    | GET, POST | List, create volunteers    |
| Help Requests | `/api/help-requests` | GET, POST | List, create help requests |
| Payments      | `/api/payments`      | GET, POST | List, create payments      |
| Web Hooks     | `/api/webhooks`      | GET, POST | List, create webhooks      |

## Code Overview

- **src/app.js**: Express app setup, middleware, and routes.
- **src/server.js**: Loads environment, connects to MongoDB, starts server.
- **src/controllers/**: Request handlers for each resource.
- **src/models/**: Mongoose schemas for Users, Donations, Volunteers, Help Requests.
- **src/routes/**: Express routers for each resource.
- **src/middlewares/errorHandler.js**: Centralized error handling.
- **src/db/db.js**: MongoDB connection logic.

_Backend for Samadhaan Trust. For more information, contact the maintainers._
© 2024 Samadhaan Trust
