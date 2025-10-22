const express = require('express');
const bodyParser = require('body-parser');

const stringRoutes = require('./src/routes/string.routes');

const app = express();
app.use(bodyParser.json());

app.use('/strings', stringRoutes);

// Catch-all route for undefined endpoints (404)
app.use((req, res, next) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

module.exports = app;
