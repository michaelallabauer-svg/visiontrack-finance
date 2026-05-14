// --- Main Entry Point for API Routing ---
const express = require('express');
const { startServer } = require('../server');

const app = express();
const PORT = process.env.PORT || 3001; // Use a different port for the service router if necessary

// Re-expose the service layer for external testing if needed
const { FinanceService } = require('../services/FinanceService');

/**
 * This file serves as the main entry point for external calls/tests.
 * We export the service layer and start the API server.
 */
const setup = async () => {
    console.log("\n=====================================================");
    console.log("✨ VisionTrack-Finance Setup Complete ✨");
    console.log("=====================================================");
    console.log("Service Layer Initialized: FinanceService is available.");
    console.log("Server is being started on port 3000.");
    console.log("-----------------------------------------------------");
    
    // Start the main API server
    await startServer();
};

module.exports = { setup, FinanceService };
