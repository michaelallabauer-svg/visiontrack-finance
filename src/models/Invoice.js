/**
 * Invoice Model: Represents a sales/purchase invoice.
 * @param {string} invoiceId - Unique ID of the invoice.
 * @param {string} vendorId - ID of the vendor/customer.
 * @param {Date} invoiceDate - Date the invoice was issued.
 * @param {number} totalNet - Total net amount (excluding VAT).
 * @param {number} vatRate - VAT rate applied (e.g., 0.19).
 * @param {number} totalVat - Total VAT amount.
 * @param {number} totalGross - Total gross amount.
 * @param {string} description - Detailed description or linked document.
 * @param {boolean} isPaid - Whether the invoice has been paid.
 */
class Invoice {
    constructor(invoiceId, vendorId, invoiceDate, totalNet, vatRate, totalVat, totalGross, description, isPaid = false) {
        this.invoiceId = invoiceId;
        this.vendorId = vendorId;
        this.invoiceDate = invoiceDate;
        this.totalNet = totalNet;
        this.vatRate = vatRate;
        this.totalVat = totalVat;
        this.totalGross = totalGross;
        this.description = description;
        this.isPaid = isPaid;
    }
}

module.exports = Invoice;
