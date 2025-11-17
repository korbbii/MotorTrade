# MotoParts API

Express.js backend application for MotoParts.

## Installation

1. Install dependencies:
```bash
npm install
```

2. Copy environment file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration

## Running the Application

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:3000` (or the PORT specified in your `.env` file).

## API Endpoints

- `GET /` - Welcome message
- `GET /api/health` - Health check endpoint
- `GET /api/test` - Test endpoint

## Project Structure

```
MotoParts/
├── server.js          # Main application entry point
├── routes/            # API routes
│   └── index.js
├── controllers/       # Route controllers (to be added)
├── middleware/        # Custom middleware (to be added)
├── models/           # Data models (to be added)
├── utils/            # Utility functions (to be added)
├── public/           # Static files (to be added)
└── package.json
```

