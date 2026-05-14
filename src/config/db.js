const mongoose = require('mongoose');
const { MongoConnection } = require('mongodb');
const config = require('../config/config');

/**
 * Singleton Pattern for MongoDB Connection Management.
 * Initializes connection using the 'mongodb' driver for direct client access,
 * though Mongoose models are still used for schema definition clarity.
 */
const getDB = () => {
    if (mongoose.connection.readyState !== 1) {
        console.warn("WARNING: Mongoose connection is not ready. Attempting connection...");
        // Attempt to connect if not connected
        mongoose.connect(config.mongo.uri, { 
            useNewUrlParser: true, 
            useUnifiedTopology: true 
        })
        .then(() => {
            console.log("MongoDB connection established via Mongoose wrapper.");
        })
        .catch(err => {
            console.error("MongoDB Connection Failed:", err.message);
            // Re-throw or handle as necessary for immediate failure state
            throw err;
        });
    }
    // Return the raw MongoDB client instance for direct access in services/routes
    return {
        collection: (name) => {
            // Return a MongoDB Collection instance
            return require('mongodb').MongoClient.create(config.mongo.uri).db(config.mongo.dbName).collection(name);
        }
    };
};

module.exports = { getDB };
