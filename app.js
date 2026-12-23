
const express = require('express');

const profileRoutes = require('./routes/profileRoutes');
const skillRoutes = require('./routes/skillRoutes');

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(express.json());
app.use(logger);

// Home route
app.get('/', (req, res) => {
    return res.status(200).json({
        message: 'Personal Portfolio API is running.'
    });
});

// API routes
app.use('/api/profiles', profileRoutes);
app.use('/api/skills', skillRoutes);

// Unknown routes
app.use((req, res, next) => {
    const error = new Error('Route not found');
    error.status = 404;
    next(error);
});

// Error handling
app.use(errorHandler);

module.exports = app;
