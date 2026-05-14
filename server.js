const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { MongoClient } = require('mongodb');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const DB_NAME = "visiontrack_finance";

// --- Middleware Setup ---
app.use(cors());
app.use(bodyParser.json());

// --- Database Connection Management ---
let client;
let db;

const connectDB = async () => {
    if (client) {
        console.log("DB client already connected.");
        return db;
    }
    try {
        client = new MongoClient(MONGODB_URI);
        await client.connect();
        db = client.db(DB_NAME);
        console.log("Successfully connected to MongoDB.");
        return db;
    } catch (error) {
        console.error("Could not connect to MongoDB:", error);
        process.exit(1);
    }
};

// --- Routes ---
const apiRoutes = require('./routes/apiRoutes');
app.use('/api', apiRoutes);

// --- Server Start ---
const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`\n=======================================================`);
            console.log(`🚀 VisionTrack-Finance Backend API is running on port ${PORT}`);
            console.log(`💾 Connected to database: ${DB_NAME}`);
            console.log(`=======================================================\n`);
        });
    } catch (err) {
        console.error("Failed to start server:", err);
        process.exit(1);
    }
};

// Export start function to allow testing/manual invocation
module.exports = { startServer, client, db };
