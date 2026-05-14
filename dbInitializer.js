// --- Indexing and Schema Initialization ---
const { getDB } = require('../config/db');
const User = require('../models/User');
const Invoice = require('../models/Invoice');
const Receipt = require('../models/Receipt');
const JournalEntry = require('../models/JournalEntry');
const UStMeldung = require('../models/UStMeldung');

/**
 * Initializes all necessary database indices for performance.
 * This should be run once during initial setup/migration.
 */
const initializeIndexes = async () => {
    console.log("Starting database index initialization...");
    try {
        const dbContext = getDB();
        
        // 1. User Indexing
        await dbContext.collection('users').createIndex({ email: 1 }, { unique: true });
        await dbContext.collection('users').createIndex({ role: 1 });

        // 2. Invoice Indexing
        await dbContext.collection('invoices').createIndex({ vendorId: 1, invoiceDate: -1 });

        // 3. Receipt Indexing
        await dbContext.collection('receipts').createIndex({ userId: 1, date: -1 });

        // 4. Journal Entry Indexing
        await dbContext.collection('journalEntries').createIndex({ accountCode: 1, date: -1 });
        
        // 5. UStMeldung Indexing
        await dbContext.collection('ustMeldung').createIndex({ year: 1 });

        console.log("✅ All necessary database indexes created/verified successfully.");
    } catch (error) {
        console.error("❌ FATAL: Failed to initialize database indexes. Check MongoDB connection and permissions.", error.message);
        // In a real scenario, this might halt deployment.
    }
};

module.exports = { initializeIndexes };