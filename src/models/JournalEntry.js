/**
 * Journal Entry Model: Represents a single accounting entry (Debit/Credit).
 * @param {string} entryId - Unique ID for the journal entry.
 * @param {string} relatedInvoiceId - Optional ID of the associated Invoice.
 * @param {Date} date - Date of the entry.
 * @param {string} accountCode - Chart of Accounts code (e.g., 4000 - Accounts Receivable).
 * @param {string} description - Description of the transaction.
 * @param {number} debitAmount - Amount to be debited.
 * @param {number} creditAmount - Amount to be credited.
 */
class JournalEntry {
    constructor(entryId, relatedInvoiceId, date, accountCode, description, debitAmount, creditAmount) {
        this.entryId = entryId;
        this.relatedInvoiceId = relatedInvoiceId;
        this.date = date;
        this.accountCode = accountCode;
        this.description = description;
        this.debitAmount = debitAmount;
        this.creditAmount = creditAmount;
    }
}

module.exports = JournalEntry;
