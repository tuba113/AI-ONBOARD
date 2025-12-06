// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors'); // Ensure 'cors' is installed (npm install cors)
const app = express();

// --- CORS Configuration FIX ---
// This explicitly allows requests from your React development server.
app.use(cors({
    origin: 'http://localhost:3000', // MUST match your frontend's exact URL
    methods: ['GET', 'POST', 'PUT', 'DELETE'], 
    allowedHeaders: ['Content-Type', 'Authorization'],
    // Adding credentials can sometimes resolve ambiguous CORS issues, 
    // especially if you plan to use cookies later.
    credentials: true 
}));
// ------------------------------

app.use(express.json());

// Import your routes
const onboard = require('./routes/onboard');
app.use('/api/onboard', onboard);

// Set port from .env or default to 4000
const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Backend running on http://localhost:${PORT}`));