/**
 * Configuration module for the application.
 * Handles database connection URI and structure constants.
 */

const path = require('path');

// In a real setup, these would come from environment variables or a secrets manager.
const config = {
    mongo: {
        uri: process.env.MONGODB_URI || "mongodb://localhost:27017",
        dbName: "visiontrack_finance"
    },
    // Define all standard VAT rates for Austria/EU for validation purposes
    vatRates: {
        STANDARD: 0.20, // 20%
        REDUCED: 0.20,  // Note: Austria often uses 20% standard, but placeholder for future reduced rates
        EXEMPT: 0.00    // 0% (or non-VAT registered)
    },
    // Defines standard chart of accounts codes used in Austria
    coa: {
        AR: "1000", // Accounts Receivable
        AP: "2000", // Accounts Payable
        INCOME: "4000", // Revenue/Income
        EXPENSE: "6000"  // Expenses
    }
};

module.exports = config;
