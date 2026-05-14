// --- Middleware for Authentication and Authorization (RBAC) ---
const { getDB } = require('../config/db');

/**
 * Middleware to check if a user is authenticated.
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @param {function} next - Middleware next function.
 */
const isAuthenticated = (req, res, next) => {
    // Assume token is passed in headers for this context
    const token = req.headers.authorization;
    if (!token || !token.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Authentication token missing or invalid." });
    }
    
    // Placeholder: In a real app, validate token and fetch user data
    try {
        // Mock verification for structural setup
        const user = require('../models/User').mockUser(token); 
        if (!user) {
             return res.status(403).json({ message: "Invalid credentials." });
        }
        req.user = user; // Attach user object to request
        next();
    } catch (e) {
        console.error("Auth middleware error:", e);
        res.status(500).json({ message: "Server error during authentication." });
    }
};

/**
 * Middleware to check if the authenticated user has the required role.
 * @param {string[]} allowedRoles - Array of roles allowed to access the route.
 * @returns {function} Express middleware function.
 */
const hasRole = (allowedRoles) => (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
        return res.status(403).json({ message: `Forbidden: Requires one of the following roles: ${allowedRoles.join(', ')}.` });
    }
    next();
};

module.exports = {
    isAuthenticated,
    hasRole
};
