const express = require('express');
const morgan = require('morgan'); // Logging middleware
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: `./config/${process.env.NODE_ENV}.env` });

const app = express();
const PORT = process.env.PORT || 3000;

// --- 1. Logging Middleware ---
// Uses 'dev' format for local and 'combined' (Apache style) for production
const logStyle = process.env.NODE_ENV === 'production' ? 'combined' : 'dev';
app.use(morgan(logStyle));

// --- 2. Advanced Routes ---
app.get('/info', (req, res) => {
    res.status(200).json({
        application: "Project-Alpha",
        version: "2.1.0",
        author: "DevTeam-Echo",
        environment: process.env.NODE_ENV
    });
});

// Root route for verification
app.get('/', (req, res) => {
    res.send(`App is running in ${process.env.NODE_ENV} mode.`);
});

// --- 3. Error Handling (404) ---
// This must be the last route defined
app.use((req, res) => {
    res.status(404).json({
        error: "404 Not Found",
        message: "The requested route does not exist."
    });
});

app.listen(PORT, () => {
    console.log(`Server successfully started on port ${PORT} [${process.env.NODE_ENV}]`);
});