/**
 * ==========================================================================
 * User Service Layer - Manages all user account persistence and core logic.
 * !!! NOTE: This file requires integration with a database ORM/client !!!
 * !!! Placeholder methods are used for DB interactions. !!!
 * ==========================================================================
 * 
 * Dependencies to consider installing:
 * - bcrypt (for password hashing)
 * - speakeasy (for TOTP generation/verification)
 * - googleotplib (for sending SMS/email codes, if applicable)
 * 
 * @module userService
 */

const bcrypt = require('bcrypt');
// const speakeasy = require('speakeasy'); // Placeholder for TOTP
// const { generate: generateCode } = require('googleotplib'); // Placeholder for SMS

const saltRounds = 10;

/**
 * Placeholder database connection/model simulation.
 * In a real application, this would interact with Sequelize/Mongoose/etc.
 */
const mockDatabase = {
    users: new Map(), // Map<userId, userObject>
    // Add a method to simulate fetching user data
};

/**
 * Initializes the mock database with a sample user.
 * Should be called once on service startup.
 */
exports.initMockDB = async () => {
    console.log("Initializing Mock Database...");
    const initialUser = {
        id: "user-123",
        email: "test@example.com",
        passwordHash: "$2b$10$....................", // Placeholder hash
        name: "Test User",
        mfaSecret: null, // NULL = MFA not set up
        mfaVerified: false, // false = MFA not completed
        mfaSetupComplete: false, // Flag if setup flow was done
        // Add 'createdAt', etc.
    };
    mockDatabase.users.set(initialUser.id, initialUser);
    console.log("Mock DB Ready.");
};

// --- Password Hashing & Comparison ---

/**
 * Hashes a password before storing it.
 * @param {string} passwordPlain - The plain text password.
 * @returns {Promise<string>} The hashed password.
 */
exports.hashPassword = async (passwordPlain) => {
    return bcrypt.hash(passwordPlain, saltRounds);
};

/**
 * Compares a plaintext password against a stored hash.
 * @param {string} passwordHash - The stored hash.
 * @param {string} passwordPlain - The plain text password provided during login.
 * @returns {Promise<boolean>} True if they match, false otherwise.
 */
exports.comparePassword = async (passwordHash, passwordPlain) => {
    return bcrypt.compare(passwordPlain, passwordHash);
};

// --- User CRUD Operations (Placeholder) ---

/**
 * Finds a user by email address.
 * @param {string} email - The user's email.
 * @returns {Promise<object|null>} User object or null.
 */
exports.findByEmail = async (email) => {
    // Simulate fetching from DB: find user by email
    for (const user of mockDatabase.users.values()) {
        if (user.email === email) {
            return { ...user, id: user.id }; // Return a copy
        }
    }
    return null;
};

/**
 * Creates a new user record in the database.
 * @param {string} email 
 * @param {string} passwordPlain 
 * @param {string} name 
 * @param {boolean} mfaEnabled 
 * @returns {Promise<object>} The newly created user object.
 */
exports.createUser = async (email, passwordPlain, name, mfaEnabled = false) => {
    const hash = await exports.hashPassword(passwordPlain);
    const newId = `user-${Date.now()}`;
    
    const newUser = {
        id: newId,
        email: email,
        passwordHash: hash,
        name: name,
        mfaSecret: mfaEnabled ? 'PLACEHOLDER_SECRET_KEY_FOR_MFA' : null, // Placeholder
        mfaVerified: false,
        mfaSetupComplete: mfaEnabled ? false : true, // If they opt-in, they haven't finished setup yet.
    };
    mockDatabase.users.set(newId, newUser);
    return { ...newUser };
};

/**
 * Retrieves a user by their ID.
 * @param {string} userId - The unique ID of the user.
 * @returns {Promise<object|null>} The user object or null.
 */
exports.findById = async (userId) => {
    const user = mockDatabase.users.get(userId);
    return user ? { ...user, id: user.id } : null;
};

// --- MFA Implementation (The New Part) ---

/**
 * STEP 1A: Generates a new secret and returns the required data for QR code generation.
 * @param {string} userId - The user ID.
 * @returns {{secret: string, qrCodeUri: string}}
 */
exports.setupMFA = async (userId) => {
    // 1. Generate a new random secret
    const newSecret = `MFA_SECRET_${Date.now()}`; // Replace with speakeasy.generateSecret()
    
    // 2. Generate the URI for the user to scan (e.g., for Google Authenticator)
    const qrCodeUri = `otpauth://totp/AppName:${userId}?secret=${newSecret}&issuer=AppName`; // Replace with speakeasy.generateSecret(...) logic

    // 3. Update DB: Store the secret and set a flag indicating setup is required.
    const user = await exports.findById(userId);
    if (user) {
        user.mfaSecret = newSecret;
        user.mfaSetupComplete = false; // Needs to be completed
        // Note: We do NOT set mfaVerified = true yet!
    }

    return { secret: newSecret, qrCodeUri: qrCodeUri };
};


/**
 * STEP 1B: Verifies the MFA code provided by the user.
 * @param {string} userId - The ID of the user attempting to log in.
 * @param {string} code - The 6-digit code from the authenticator app.
 * @returns {Promise<boolean>} True if the code is valid for the stored secret.
 */
exports.verifyMfaCode = async (userId, code) => {
    const user = await exports.findById(userId);
    if (!user || !user.mfaSecret) {
        console.warn(`MFA verification failed for user ${userId}: MFA secret not set.`);
        return false;
    }

    // TODO: Replace this mock check with actual speakeasy.totp.verify() call
    console.log(`[MFA Check]: Verifying code '${code}' against secret '${user.mfaSecret}' for ${userId}`);
    
    // --- MOCK CHECK: For testing, we'll accept '123456' ---
    if (code === '123456') {
        // Success! Mark the user as having passed MFA successfully for this session/period.
        await exports.recordSuccessfulMfaLogin(userId); 
        return true;
    }
    // -----------------------------------------------------------------

    return false;
};

/**
 * Records a successful MFA login to prevent immediate re-prompting.
 * @param {string} userId 
 * @returns {Promise<void>}
 */
exports.recordSuccessfulMfaLogin = async (userId) => {
    // In a real system, you would set an expiry timestamp (e.g., for 24 hours)
    console.log(`[MFA State]: Successfully recorded MFA pass for ${userId}.`);
    // DB update needed here: user.mfaVerified = true; user.mfaVerificationUntil = Date.now() + 24h;
};

/**
 * Dummy function for refreshing tokens. Does NOT check MFA status, assumes success.
 * @param {string} userId 
 * @param {string} email 
 * @returns {object} Token structure.
 */
exports.generateAuthTokens = (userId, email) => {
    // Logic to create and sign JWTs goes here
    return {
        accessToken: `fake_access_token_${userId}`,
        refreshToken: `fake_refresh_token_${userId}`
    };
};