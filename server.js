const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load env
dotenv.config();

const app = express();

// Middleware
// Allow Authorization header for cross-origin requests and enable credentials
app.use(cors({ origin: true, credentials: true, allowedHeaders: ['Content-Type', 'Authorization'], exposedHeaders: ['Authorization'] }));
app.use(express.json());

// Connect DB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/taskdb';
connectDB(MONGO_URI).catch(err => {
  console.error('Failed to connect to MongoDB', err.message);
  process.exit(1);
});

// Routes
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/auth', require('./routes/authRoutes'));
// Admin routes
app.use('/api/admin', require('./routes/adminRoutes'));

// Error middleware
app.use(require('./middleware/errorMiddleware'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
