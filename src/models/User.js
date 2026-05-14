/**
 * User Model: Represents a user in the system.
 * @param {string} userId - Unique ID of the user.
 * @param {string} email - User's email address.
 * @param {string} passwordHash - Hashed password.
 * @param {string} role - User's role (Admin, Accountant, Reader, EntryAuthor).
 * @param {boolean} isActive - Account status.
 */
class User {
    constructor(userId, email, passwordHash, role, isActive = true) {
        this.userId = userId;
        this.email = email;
        this.passwordHash = passwordHash;
        this.role = role; // Admin, Accountant, Reader, EntryAuthor
        this.isActive = isActive;
    }
}

module.exports = User;
