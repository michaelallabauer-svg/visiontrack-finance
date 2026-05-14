# visiontrack-finance - User Schema Draft (State-of-the-Art)

This schema draft is designed to be highly secure, supporting modern authentication standards (JWT, MFA) and anticipating future feature expansion.

## 1. User Table (Core Identity)
| Field Name | Data Type | Constraints / Notes | Purpose |
| :--- | :--- | :--- | :--- |
| `user_id` | UUID | Primary Key | Unique, universally identifiable ID. |
| `email` | VARCHAR(255) | Unique, Indexed | Primary contact point. Must be verified. |
| `username` | VARCHAR(100) | Unique, Indexed | Human-readable login identifier. |
| `password_hash` | VARCHAR(255) | **NOT NULL** | **Must use Argon2 or high-iteration PBKDF2 hash.** |
| `salt` | VARCHAR(64) | NOT NULL | Salt used for hashing (though Argon2 often embeds this). |
| `is_active` | BOOLEAN | Default: TRUE | Can disable accounts without deleting records. |
| `created_at` | TIMESTAMP | Default: CURRENT_TIMESTAMP | Record creation time. |
| `last_login` | TIMESTAMP | NULL | Tracks last successful authentication time. |

## 2. Multi-Factor Authentication (MFA)
| Field Name | Data Type | Constraints / Notes | Purpose |
| :--- | :--- | :--- | :--- |
| `user_id` | UUID | Foreign Key to User.user_id (PK) | Links MFA details to the user. |
| `mfa_secret` | VARCHAR(16) | NULL | The shared secret key (e.g., Base32 encoded) for TOTP. |
| `mfa_enabled` | BOOLEAN | Default: FALSE | Indicates if MFA is required/set up for the user. |

## 3. Roles Table (Authorization)
| Field Name | Data Type | Constraints / Notes | Purpose |
| :--- | :--- | :--- | :--- |
| `role_id` | UUID | Primary Key | Unique role identifier. |
| `role_name` | VARCHAR(50) | Unique | E.g., 'Admin', 'Analyst', 'Viewer'. |
| `description` | TEXT | | Detailed permissions summary. |

## 4. User_Roles Junction Table (Many-to-Many Relationship)
| Field Name | Data Type | Constraints / Notes | Purpose |
| :--- | :--- | :--- | :--- |
| `user_id` | UUID | Foreign Key | Links to User.user_id. |
| `role_id` | UUID | Foreign Key | Links to Role.role_id. |
| **(Combined PK)** | | | |

---
**Security Notes to Implement in Code:**
1.  **Password Hashing:** Use a modern, adaptive algorithm (Argon2 preferred).
2.  **MFA Flow:** Login must *first* attempt password validation, and if successful, *then* check `mfa_enabled`. If true, require a second factor check before issuing the final JWT.
3.  **JWT Claims:** The generated JWT must contain at minimum `user_id`, `username`, and the user's primary `role_id` or a list of roles.