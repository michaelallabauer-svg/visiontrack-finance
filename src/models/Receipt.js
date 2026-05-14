/**
 * Receipt Model: Represents a manually entered receipt/expense item.
 * @param {string} receiptId - Unique ID of the receipt.
 * @param {string} userId - ID of the user who entered it.
 * @param {Date} date - Date of the expense.
 * @param {number} amount - Total amount of the expense.
 * @param {number} vatRate - Estimated VAT rate (can be adjusted later).
 * @param {number} netAmount - Net amount (amount / (1 + vatRate)).
 * @param {number} vatAmount - Calculated VAT amount.
 * @param {string} category - Expense category (e.g., Travel, Meal, Supplies).
 * @param {string} source - Source of the receipt (e.g., manual, attached_photo).
 */
class Receipt {
    constructor(receiptId, userId, date, amount, vatRate, category, source = 'manual') {
        this.receiptId = receiptId;
        this.userId = userId;
        this.date = date;
        this.amount = amount;
        this.vatRate = vatRate;
        this.category = category;
        this.source = source;
        // Calculations will be handled by the service layer
        this.netAmount = amount / (1 + vatRate);
        this.vatAmount = amount - this.netAmount;
    }
}

module.exports = Receipt;
