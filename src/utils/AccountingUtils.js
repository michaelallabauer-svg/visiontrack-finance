// --- Helper Utility for Calculations ---
const UStMeldung = require('../models/UStMeldung');
const calculateVAT = (amount, vatRate) => {
    if (vatRate <= 0 || amount < 0) return { net: 0, vat: 0, gross: 0 };
    // VAT is typically calculated on the net amount.
    const net = amount / (1 + vatRate);
    const vat = amount - net;
    return { net: parseFloat(net.toFixed(2)), vat: parseFloat(vat.toFixed(2)), gross: parseFloat(amount.toFixed(2)) };
};

/**
 * Utility class for handling complex accounting calculations.
 */
class AccountingUtils {

    /**
     * Calculates the full breakdown of VAT/Net/Gross from a single amount and rate.
     * @param {number} amount - The final gross amount.
     * @param {number} vatRate - The VAT rate (e.g., 0.20 for 20%).
     * @returns {{net: number, vat: number, gross: number}}
     */
    static breakdown(amount, vatRate) {
        return calculateVAT(amount, vatRate);
    }

    /**
     * Generates a consolidated USt-Meldung summary from a list of receipts/invoices.
     * This is the core logic for VAT reporting.
     * @param {Array<Object>} receipts - Array of processed receipt objects.
     * @param {Array<Object>} invoices - Array of processed invoice objects.
     * @returns {UStMeldung} The aggregated report.
     */
    static generateVATReport(receipts, invoices) {
        const report = new UStMeldung(`Combined_${Date.now()}`, new Date().getFullYear().toString());

        // Aggregate from Receipts
        receipts.forEach(receipt => {
            const breakdown = AccountingUtils.breakdown(receipt.amount, receipt.vatRate);
            // Assuming receipts are primarily expenditures (claimable VAT)
            report.totalVatClaimable += breakdown.vat;
        });

        // Aggregate from Invoices (assuming invoices are revenue)
        invoices.forEach(invoice => {
            // Assuming invoices passed to this function are sales invoices where VAT is collected
            report.totalRevenueTaxable += invoice.totalNet;
            report.totalVatClaimable += invoice.totalVat; // Adding VAT collected (if this structure is used for both sides)
        });
        
        // NOTE: A real system needs to differentiate between input VAT (claimable) and output VAT (collected).
        // For simplification here: We sum up the totals from the passed objects.
        
        report.totalVatClaimable = parseFloat(report.totalVatClaimable.toFixed(2));
        report.totalRevenueTaxable = parseFloat(report.totalRevenueTaxable.toFixed(2));
        
        return report;
    }
}

module.exports = AccountingUtils;
