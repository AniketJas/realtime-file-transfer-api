# Real-Time File Transfer Server

A Node.js server for real-time file sharing using Express.js.

## Features

- File upload and sharing
- CORS enabled for cross-origin requests
- RESTful API endpoints

## Installation

1. Clone the repository
2. Navigate to the server directory
3. Install dependencies:

```bash
npm install
```

## Usage

### Development

```bash
npm run dev
```

### Production

```bash
npm run server
```

The server will start on port 5000 by default, or use the PORT environment variable.

## API Endpoints

- `GET /` - Welcome message
- `GET /api/files/` - File API status

## Dependencies

- Express.js
- CORS
- Multer (for file uploads)
- UUID
