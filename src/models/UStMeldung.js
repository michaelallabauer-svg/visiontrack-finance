/**
 * Expense/Transaction aggregation model for tax reporting.
 * This structure facilitates the USt-Meldung (VAT pre-submission).
 * @param {string} transactionId - Unique ID for the tax filing segment.
 * @param {string} year - Year of the tax filing (e.g., "2026").
 * @param {number} totalVatClaimable - Sum of all deductible VAT amounts.
 * @param {number} totalRevenueTaxable - Sum of all revenue amounts subject to VAT.
 * @param {number} totalNonTaxable - Sum of non-taxable expenditure.
 */
class UStMeldung {
    constructor(transactionId, year) {
        this.transactionId = transactionId;
        this.year = year;
        this.totalVatClaimable = 0;
        this.totalRevenueTaxable = 0;
        this.totalNonTaxable = 0;
    }
}

module.exports = UStMeldung;
