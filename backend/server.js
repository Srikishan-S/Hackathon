require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors'); // Declared exactly once
const { Server } = require('socket.io');
const connectDB = require('./config/db');
const patientRoutes = require('./routes/patientRoutes');

const app = express();
const server = http.createServer(app);

// Initialize DB Connection
connectDB();

// Global Middleware Config
app.use(cors({ origin: '*' })); // Allowed CORS
app.use(express.json());        // Enabled POST body reading

// Initialize Socket.IO Setup
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Bind io to app instance so controllers can access it seamlessly
app.set('io', io);

io.on('connection', (socket) => {
  console.log(`🔌 Client connected to live sync pipeline: ${socket.id}`);
  
  socket.on('disconnect', () => {
    console.log(`🔌 Client disconnected from sync pipeline: ${socket.id}`);
  });
});

// API Routes Architecture
app.use('/api/queue', patientRoutes);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`⚡ Production queue engine active on port ${PORT}`);
});