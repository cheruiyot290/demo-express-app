const express = require('express');
const app = express();

// Get port from environment variable or use default
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Demo Express App</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        
        .container {
          background: white;
          border-radius: 20px;
          padding: 60px 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          max-width: 600px;
          width: 100%;
          text-align: center;
        }
        
        h1 {
          color: #667eea;
          font-size: 3em;
          margin-bottom: 20px;
          animation: fadeInDown 0.8s ease;
        }
        
        .status {
          display: inline-block;
          background: #10b981;
          color: white;
          padding: 10px 30px;
          border-radius: 50px;
          font-weight: bold;
          margin: 20px 0;
          animation: pulse 2s infinite;
        }
        
        .info {
          background: #f3f4f6;
          border-radius: 10px;
          padding: 30px;
          margin: 30px 0;
          text-align: left;
        }
        
        .info-item {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .info-item:last-child {
          border-bottom: none;
        }
        
        .label {
          font-weight: bold;
          color: #6b7280;
        }
        
        .value {
          color: #1f2937;
          font-family: 'Courier New', monospace;
        }
        
        .endpoints {
          margin-top: 30px;
        }
        
        .endpoint {
          background: #ede9fe;
          border-left: 4px solid #667eea;
          padding: 15px;
          margin: 10px 0;
          border-radius: 5px;
          text-align: left;
        }
        
        .endpoint code {
          background: #ddd6fe;
          padding: 2px 8px;
          border-radius: 3px;
          font-family: 'Courier New', monospace;
        }
        
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🚀 Demo Express App</h1>
        <div class="status">✓ Server Running</div>
        
        <div class="info">
          <div class="info-item">
            <span class="label">Port:</span>
            <span class="value">${PORT}</span>
          </div>
          <div class="info-item">
            <span class="label">Node Version:</span>
            <span class="value">${process.version}</span>
          </div>
          <div class="info-item">
            <span class="label">Environment:</span>
            <span class="value">${process.env.NODE_ENV || 'development'}</span>
          </div>
          <div class="info-item">
            <span class="label">Uptime:</span>
            <span class="value">${Math.floor(process.uptime())}s</span>
          </div>
        </div>
        
        <div class="endpoints">
          <h3 style="color: #667eea; margin-bottom: 15px;">Available Endpoints</h3>
          <div class="endpoint">
            <strong>GET</strong> <code>/</code> - This page
          </div>
          <div class="endpoint">
            <strong>GET</strong> <code>/api/status</code> - Server status
          </div>
          <div class="endpoint">
            <strong>GET</strong> <code>/api/info</code> - Server information
          </div>
          <div class="endpoint">
            <strong>GET</strong> <code>/health</code> - Health check
          </div>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    port: PORT
  });
});

app.get('/api/info', (req, res) => {
  res.json({
    name: 'Demo Express App',
    version: '1.0.0',
    node_version: process.version,
    environment: process.env.NODE_ENV || 'development',
    port: PORT,
    platform: process.platform,
    memory: {
      total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + ' MB',
      used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB'
    }
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    path: req.path
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✓ Server is running on port ${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`✓ Visit: http://localhost:${PORT}`);
});

