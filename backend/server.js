const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB, getMongoStatus } = require('./config/db');

// Load environment variables
dotenv.config();

const app = express();

// Middleware configuration
app.use(cors({
  origin: '*', // For development flexibility
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// API route registrations
const authRoutes = require('./routes/auth');
const serviceRoutes = require('./routes/services');
const bookingRoutes = require('./routes/bookings');

app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/bookings', bookingRoutes);

// Server status endpoint
app.get('/', (req, res) => {
  res.json({
    service: 'Cyber-Luxury Automobile Service Center API Server',
    status: 'online',
    databaseMode: getMongoStatus() ? 'MongoDB Database Connection' : 'Local JSON Fallback Persisted Engine',
    port: process.env.PORT || 5000,
    timestamp: new Date().toISOString()
  });
});

// Port configuration
const PORT = process.env.PORT || 5000;

// Initialize connection and start listening
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`[Server] Express active and listening at http://localhost:${PORT}`);
  });
};

startServer();
