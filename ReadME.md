# 🎰 Lottery Machine Simulator API

A comprehensive lottery simulation system built with Node.js, TypeScript, Express, and TypeORM. This API provides a complete lottery management system with user management, betting, drawing, and winner determination functionality.

## 📋 Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Installation](#installation)
- [Configuration](#configuration)
- [Database Setup](#database-setup)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Development](#development)
- [Contributing](#contributing)

## ✨ Features

- **User Management**: Create and manage lottery participants
- **Wallet System**: Handle user balances and transactions
- **Betting System**: Place bets with number combinations
- **Draw Management**: Generate lottery draws (manual or automatic)
- **Winner Detection**: Automatically determine winners and calculate prizes
- **Game Management**: Create and manage different lottery games
- **Analytics**: Analyze betting patterns and statistics
- **TypeORM Integration**: Robust database management with migrations

## 🛠 Technologies

- **Backend**: Node.js, Express.js, TypeScript
- **Database**: MySQL with TypeORM
- **Authentication**: JWT-based authentication (ready for implementation)
- **Development**: Nodemon, ts-node
- **Database Migrations**: TypeORM CLI

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- MySQL database
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd simulator-machine
```

2. **Install dependencies**
```bash
npm install
```

3. **Install dev dependencies** (if not included)
```bash
npm install -D typescript ts-node @types/node @types/express @types/uuid nodemon
```

## ⚙️ Configuration

1. **Create environment file**
```bash
cp .env.example .env
```

2. **Configure your environment variables**
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_DATABASE=lottery_simulator

# Server Configuration
PORT=4000
NODE_ENV=development

# JWT Secret (for future authentication)
JWT_SECRET=your_jwt_secret_key
```

## 🗄️ Database Setup

1. **Create your MySQL database**
```sql
CREATE DATABASE lottery_simulator;
```

2. **Run database migrations**
```bash
npm run migration:run
```

3. **Generate new migration (when needed)**
```bash
npm run migration:generate
```

## 🚀 Development

### Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Start production server
npm start

# Build TypeScript
npm run build

# Run database migrations
npm run migration:run

# Revert last migration
npm run migration:revert

# Generate new migration
npm run migration:generate
```

### Start the server
```bash
npm run dev
```

The server will start at `http://localhost:4000`

## 📚 API Documentation

Base URL: `http://localhost:4000/api/v1`

### 👤 User Management

#### Create User
```http
POST /createUser
Content-Type: application/json

{
  "name": "John Doe",
  "username": "johndoe",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "code": 201,
  "status": "success",
  "message": "User created successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "username": "johndoe",
    "isActive": false
  }
}
```

#### Get All Users
```http
POST /getUsers
```

#### Get User by ID
```http
POST /getUserById
Content-Type: application/json

{
  "userId": 1
}
```

### 💰 Wallet Management

#### Get Wallet Balance
```http
POST /getWalletBalance
Content-Type: application/json

{
  "userId": 1
}
```

#### Add Wallet Balance
```http
POST /addWalletBalance
Content-Type: application/json

{
  "userId": 1,
  "amount": 100.00,
  "type": "deposit"
}
```

### 🎯 Betting System

#### Place a Bet
```http
POST /bets
Content-Type: application/json

{
  "userId": 1,
  "betOn": [1, 15, 23, 42],
  "amount": 10.00,
  "gameId": 1
}
```

**Response:**
```json
{
  "code": 201,
  "status": "success",
  "message": "Bet placed successfully",
  "data": {
    "id": 1,
    "userId": 1,
    "betOn": [1, 15, 23, 42],
    "amount": 10.00,
    "gameId": 1,
    "status": "pending"
  }
}
```

#### Get All Bets
```http
POST /getAllBets
Content-Type: application/json

{
  "userId": 1  // Optional: filter by user
}
```

### 🎲 Draw Management

#### Generate Draw Result
```http
POST /drawResult
Content-Type: application/json

{
  "gameId": 1,
  // Optional: Manual results
  "result1": 5,
  "result2": 12,
  "result3": 28,
  "result4": 35,
  "color1": "red",
  "color2": "blue",
  "color3": "green",
  "color4": "yellow"
}
```

**Response:**
```json
{
  "code": 200,
  "status": "success",
  "drawResults": {
    "drawId": "uuid-string",
    "machines": [
      {"id": 1, "number": 5, "color": "red"},
      {"id": 2, "number": 12, "color": "blue"},
      {"id": 3, "number": 28, "color": "green"},
      {"id": 4, "number": 35, "color": "yellow"}
    ],
    "gameId": 1,
    "createdAt": "2025-09-25T10:00:00.000Z"
  },
  "winners": []
}
```

#### Get All Draws
```http
POST /getAllDraws
Content-Type: application/json

{
  "drawId": "uuid-string"  // Optional: get specific draw
}
```

### 🏆 Winner Management

#### Check Winners
```http
POST /checkWinners
Content-Type: application/json

{
  "drawId": "uuid-string"
}
```

**Response:**
```json
{
  "code": 200,
  "status": "success",
  "message": "Checked winners successfully",
  "data": {
    "drawId": "uuid-string",
    "winners": [
      {
        "betId": 1,
        "betNumbers": [1, 15, 23, 42],
        "drawNumbers": [1, 15, 23, 42],
        "amount": 10.00,
        "prize": 20.00
      }
    ],
    "totalWinners": 1
  }
}
```

#### Get All Winners
```http
POST /getAllWinners
```

### 🎮 Game Management

#### Create Game
```http
POST /createGame
Content-Type: application/json

{
  "name": "Daily Lottery",
  "description": "Daily lottery draw",
  "prizePool": 10000.00
}
```

#### Get Games
```http
POST /getGames
```

### 📊 Analytics

#### Analyze Bets
```http
POST /analyzeBets
Content-Type: application/json

{
  "gameId": 1,  // Optional
  "userId": 1   // Optional
}
```

## 📁 Project Structure

```
simulator-machine/
├── src/
│   ├── app.ts                 # Application entry point
│   ├── config/
│   │   ├── config.ts          # Configuration settings
│   │   └── data-source.ts     # TypeORM data source configuration
│   ├── controllers/           # Request handlers
│   │   ├── bet-controller.ts
│   │   ├── draw-controller.ts
│   │   ├── user-controller.ts
│   │   ├── wallet-controller.ts
│   │   ├── analytics-controller.ts
│   │   └── games-controller.ts
│   ├── entities/              # TypeORM entities (database models)
│   │   ├── bet-entity.ts
│   │   ├── draw-entity.ts
│   │   ├── user-entity.ts
│   │   ├── wallet-entity.ts
│   │   └── game-entity.ts
│   ├── enum/
│   │   └── color-enum.ts      # Color enumerations
│   ├── migrations/            # Database migrations
│   ├── models/                # Data models
│   ├── routes/
│   │   └── router.ts          # API route definitions
│   ├── services/              # Business logic
│   │   └── drawService.ts
│   └── utils/
│       └── crypto.ts          # Utility functions
├── package.json
├── tsconfig.json
├── nodemon.json
└── README.md
```

## 🗃️ Database Schema

### Entities Overview

- **User**: Stores user information and credentials
- **Wallet**: Manages user balances and transactions
- **Bets**: Records all betting activities
- **DrawResults**: Stores lottery draw outcomes
- **Games**: Manages different lottery games

### Key Relationships

- User → Wallet (One-to-Many)
- User → Bets (One-to-Many)
- Game → Bets (One-to-Many)
- Game → DrawResults (One-to-Many)

## 🎯 How It Works

1. **User Registration**: Users create accounts to participate
2. **Wallet Management**: Users deposit funds to place bets
3. **Betting**: Users select number combinations and place bets
4. **Draw Generation**: System generates winning numbers (manual or automatic)
5. **Winner Detection**: System compares bets against draw results
6. **Prize Distribution**: Winners receive prizes based on multipliers

## 🔧 Error Handling

The API returns standardized error responses:

```json
{
  "code": 400,
  "status": "error",
  "message": "Descriptive error message"
}
```

### Common Error Codes

- `400`: Bad Request - Missing or invalid parameters
- `404`: Not Found - Resource not found
- `500`: Internal Server Error - Server-side error

## 🚀 Deployment

### Production Setup

1. **Environment Variables**
```bash
NODE_ENV=production
PORT=4000
DB_HOST=your_production_db_host
DB_USERNAME=your_production_db_user
DB_PASSWORD=your_production_db_password
```

2. **Build and Start**
```bash
npm run build
npm start
```

### Docker Deployment (Optional)

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 4000
CMD ["npm", "start"]
```

## 🧪 Testing

To test the API endpoints, you can use tools like:
- Postman
- Thunder Client (VS Code extension)
- curl commands

Example curl command:
```bash
curl -X POST http://localhost:4000/api/v1/createUser \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","username":"johndoe","password":"password123"}'
```

## 🔮 Future Enhancements

- [ ] JWT Authentication & Authorization
- [ ] Real-time notifications for draws
- [ ] Multiple lottery game types
- [ ] Advanced analytics dashboard
- [ ] Email notifications for winners
- [ ] Admin panel for game management
- [ ] Rate limiting and security enhancements
- [ ] API documentation with Swagger
- [ ] Unit and integration tests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Mark Falcutila** - Initial work

## 🆘 Support

If you encounter any issues or have questions, please:
1. Check the existing issues on GitHub
2. Create a new issue with detailed information
3. Contact the development team

---

**Happy Coding! 🎰✨**
