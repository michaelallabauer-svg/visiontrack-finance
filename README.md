// --- README.md for the entire project ---
# VisionTrack-Finance Project Specification

## 🎯 Goal
To develop a full-featured, web-based accounting application tailored for **Austrian associations (Vereine)**. The system must handle core accounting functions (Receipts, Invoices, Journal Entries) and specifically generate legally compliant tax reports.

## 🚀 Key Functionalities
1.  **Receipt Management:** Manual data entry of expenses (Belege) with mandatory VAT grouping.
2.  **VAT Reporting (USt-Meldung):** Automated calculation and generation of the Voranmeldung (VAT pre-submission) based on collected and claimable VAT.
3.  **Invoice Handling:** Recording of B2B invoices (both received and issued).
4.  **General Ledger:** Ability to generate a preliminary Year-End Balance Sheet (Jahresabschluss) and facilitate complex journal entries.
5.  **Exporting:** Exporting data in required formats (Excel, Austrian Commercial Code EBT).

## 💻 Technical Specifications
*   **Backend:** Node.js (Express Framework)
*   **Database:** MongoDB
*   **Hosting:** Docker container on a private webserver.
*   **Security:** Role-Based Access Control (RBAC) is mandatory.

## 👤 User Roles & Permissions
*   **Admin:** Full rights. Can manage users, system configurations, and view all reports.
*   **Buchhalter (Accountant):** Data entry specialist. Can record invoices and receipts.
*   **EntryAuthor:** Can create receipts but cannot finalize or approve them.
*   **Lesender (Reader):** Read-only access to reports and records.

## 📁 Project Structure
```
/Users/michaelallabauer/.openclaw/workspace/visiontrack-finance/
├── src/
│   ├── config/         # Environment/System Configuration (e.g., VAT rates, DB URIs)
│   ├── models/         # Mongoose/Model Definitions (Schema Blueprints)
│   ├── middleware/     # Security/Authorization logic (e.g., authMiddleware.js)
│   ├── services/       # Business Logic Orchestration (e.g., FinanceService.js)
│   ├── utils/          # Pure utility functions (e.g., AccountingUtils.js)
│   └── routes/         # API Endpoints Definition (e.g., apiRoutes.js)
├── server.js           # Entry point for the HTTP server.
├── index.js            # Entry point for testing/setup.
└── dbInitializer.js    # Script to ensure all necessary MongoDB indexes exist.
```

## 🛠️ Implementation Steps Followed (Milestones)
1.  **Project Structure:** Created initial directories (`src/models`, `src/services`, etc.).
2.  **Models:** Defined schemas for `User`, `Invoice`, `Receipt`, `JournalEntry`, `UStMeldung`.
3.  **Configuration:** Set up `config.js` for constants and `db.js` for MongoDB connection logic.
4.  **Security:** Implemented `authMiddleware.js` with `isAuthenticated` and `hasRole`.
5.  **Utilities:** Created `AccountingUtils.js` for VAT/Net/Gross calculations.
6.  **Services:** Developed `FinanceService.js` to orchestrate the `processReceipt` workflow (Receipt -> JournalEntry).
7.  **Routes:** Built `apiRoutes.js` to expose CRUD operations for the core functions, using middleware.
8.  **Server:** Created `server.js` to run the Express application.
9.  **Initialization:** Created `dbInitializer.js` to enforce database integrity by setting indexes.

## ⚠️ Next Steps (Action Items)
*   **Integration Testing:** Implement comprehensive unit and integration tests for `FinanceService.js`.
*   **Complex Logic:** Develop the dedicated modules for:
    *   `Jahresabschluss` (Year-End Closing Logic).
    *   EBT Export implementation (Requires specific knowledge of Austrian accounting export standards).
*   **UI/Frontend:** Build the client-side application that consumes these secure endpoints.
*   **Error Handling:** Improve error trapping across the system boundaries, especially around required data fields.

---
*Self-Correction Note: The initial plan focused heavily on the structure and foundational logic. The next phases must tackle the complex, domain-specific calculations.*
