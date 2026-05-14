// This file contains the main service orchestration logic.
const { getDB } = require('./config/db');
const AccountingUtils = require('./utils/AccountingUtils');
const mongoose = require('mongoose');

/**
 * Service Layer for Transaction Processing.
 * Handles complex workflows that span multiple models (e.g., Receipt -> JournalEntry).
 */
class FinanceService {

    /**
     * Records a new receipt, automatically calculating associated journal entries.
     * This simulates the core accounting workflow.
     * @param {string} userId - ID of the user entering the receipt.
     * @param {number} amount - Gross amount.
     * @param {number} vatRate - VAT rate.
     * @param {string} category - Expense category.
     * @returns {Promise<Object>} A confirmation object.
     */
    static async processReceipt(userId, amount, vatRate, category) {
        console.log(`[Service] Starting receipt processing for user ${userId} amount ${amount}...`);
        
        // 1. Use Utility to breakdown amounts
        const breakdown = AccountingUtils.breakdown(amount, vatRate);
        
        // 2. Save Receipt (Uses Receipt Model)
        const receiptCollection = getDB().collection('receipts');
        const receiptResult = await receiptCollection.insertOne({
            userId: userId,
            amount: amount,
            vatRate: parseFloat(vatRate),
            category: category,
            netAmount: breakdown.net,
            vatAmount: breakdown.vat,
            grossAmount: breakdown.gross,
            date: new Date()
        });
        const receiptId = receiptResult.insertedId;

        // 3. Generate Journal Entries (THE CORE LOGIC)
        // Example: Expense increases Expense Account (Debit) and decreases Cash/Bank (Credit)
        const journalEntries = [
            {
                accountCode: require('../config/config').coa.EXPENSE, // e.g., 6000
                description: `Expense recording for ${category} (${receiptId}).`,
                debitAmount: breakdown.net,
                creditAmount: 0
            },
            {
                accountCode: require('../config/config').coa.AR, // Placeholder for Bank/Cash
                description: `Payment for ${category} expense.`,
                debitAmount: 0,
                creditAmount: breakdown.gross
            }
        ];

        const journalEntriesCollection = getDB().collection('journalEntries');
        const journalPromises = journalEntries.map(entry => journalEntriesCollection.insertOne(entry));
        await Promise.all(journalPromises);
        
        console.log(`[Service] Successfully created ${journalEntries.length} journal entries linked to ${receiptId}.`);

        return {
            success: true,
            receipt: { id: receiptId, details: { net: breakdown.net, vat: breakdown.vat, gross: breakdown.gross } },
            entriesCount: journalEntries.length
        };
    }

    /**
     * Generates the final mandatory tax report (USt-Meldung).
     * @returns {Promise<Object>} The report object.
     */
    static async generateFinalReport() {
        console.log("[Service] Starting final VAT report generation...");
        
        // This leverages the endpoint logic but runs it as a service call for guaranteed flow control
        const receipts = await getDB().collection('receipts').find({ date: { $gte: new Date(new Date().getFullYear() - 1, 0, 1), $lt: new Date(new Date().getFullYear() + 1, 0, 1) } }).toArray();
        const invoices = await getDB().collection('invoices').find({ date: { $gte: new Date(new Date().getFullYear() - 1, 0, 1), $lt: new Date(new Date().getFullYear() + 1, 0, 1) } }).toArray();

        // The AccountingUtils handles the aggregation logic
        const report = AccountingUtils.generateVATReport(
            receipts.map(r => ({ ...r, amount: r.amount, vatRate: r.vatRate})), 
            invoices.map(i => ({ ...i, totalNet: i.totalNet, totalVat: i.totalVat}))
        );
        
        // Save the report itself for record-keeping
        const reportCollection = getDB().collection('ustMeldung');
        await reportCollection.insertOne(report);

        return report;
    }
}

module.exports = { FinanceService };
