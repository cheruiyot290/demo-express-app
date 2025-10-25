# Demo Express App

A simple Express.js application for testing deployment workflows.

## Features

- ✅ Simple Express server
- ✅ Beautiful landing page
- ✅ API endpoints for status and info
- ✅ Health check endpoint
- ✅ Environment variable support
- ✅ Ready for deployment

## Installation

```bash
npm install
```

## Running Locally

```bash
npm start
```

The server will start on port 3000 by default (or the PORT environment variable).

## Endpoints

- `GET /` - Landing page
- `GET /api/status` - Server status (JSON)
- `GET /api/info` - Server information (JSON)
- `GET /health` - Health check (JSON)

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

## Deployment

This app is designed to be deployed using the Local Hosting System.

### Configuration:

- **Install Command**: `npm install`
- **Build Command**: (none needed)
- **Start Command**: `npm start`
- **Port**: 3000 (or any available port)
- **Health Check URL**: `/health`

## License

MIT

