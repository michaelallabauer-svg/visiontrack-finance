// --- Main Entry Point ---
const express = require('express');
const { startServer } = require('./server');

const app = express();
const PORT = process.env.PORT || 3000;

/**
 * This file serves as the main entry point for the API server.
 * It imports and starts the server from server.js.
 */
const setup = async () => {
    console.log("\n=====================================================");
    console.log("✨ VisionTrack-Finance Setup Complete ✨");
    console.log("=====================================================");
    console.log("Server is being started on port 3000.");
    console.log("-----------------------------------------------------");
    
    // Start the main API server
    await startServer();
};

module.exports = { setup };
