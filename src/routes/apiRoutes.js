const express = require('express');
const { BodyParser } = require('express-session');
const { isAuthenticated, hasRole } = require('../middleware/authMiddleware');
const { getDB } = require('../config/db');

const router = express.Router();

// --- Authentication Routes (Placeholder) ---
router.post('/login', (req, res) => {
    // In a real app: Check credentials against DB, generate JWT
    const { email, password } = req.body;
    if (email && password) {
        // Mock success response
        const mockToken = "Bearer MOCK_JWT_TOKEN_FOR_TESTING";
        res.status(200).json({ token: mockToken, user: { userId: "u1", role: "Admin", email: email } });
    } else {
        res.status(401).json({ message: "Email and password are required." });
    }
});

// --- Protected API Endpoints ---

/**
 * Endpoint for creating a new Receipt (EntryAuthor/Admin role).
 * POST /api/receipts
 */
router.post('/receipts', 
    isAuthenticated, 
    hasRole(['Admin', 'Accountant', 'EntryAuthor']), 
    async (req, res) => {
        // Logic to process receipt data, calculate VAT, and save to DB
        try {
            const { amount, vatRate, category } = req.body;
            const userId = req.user.userId;
            
            // 1. Basic Validation
            if (!amount || !vatRate || !category) {
                return res.status(400).json({ message: "Missing required receipt fields." });
            }

            // 2. Calculations (Using Utility)
            const breakdown = require('../utils/AccountingUtils').breakdown(amount, vatRate);

            // 3. DB Save (Placeholder)
            await getDB().collection('receipts').insertOne({
                userId: userId,
                amount: amount,
                vatRate: parseFloat(vatRate),
                category: category,
                netAmount: breakdown.net,
                vatAmount: breakdown.vat,
                grossAmount: breakdown.gross,
                date: new Date()
            });
            
            res.status(201).json({ message: "Receipt recorded successfully.", receiptId: "r123" });

        } catch (error) {
            console.error("Error saving receipt:", error);
            res.status(500).json({ message: "Failed to record receipt.", error: error.message });
        }
    }
);

/**
 * Endpoint for creating/recording a new Invoice (Admin/Accountant role).
 * POST /api/invoices
 */
router.post('/invoices', 
    isAuthenticated, 
    hasRole(['Admin', 'Accountant']), 
    async (req, res) => {
        // Logic to process invoice data (B2B transactions)
        try {
            const { vendorId, date, totalNet, vatRate, description } = req.body;
            
            if (!vendorId || !totalNet || !vatRate) {
                return res.status(400).json({ message: "Missing required invoice fields." });
            }

            const breakdown = require('../utils/AccountingUtils').breakdown(totalNet * (1 + vatRate), vatRate);

            await getDB().collection('invoices').insertOne({
                vendorId: vendorId,
                invoiceDate: new Date(date),
                totalNet: parseFloat(totalNet.toFixed(2)),
                vatRate: parseFloat(vatRate),
                totalVat: parseFloat(breakdown.vat.toFixed(2)),
                totalGross: parseFloat(breakdown.gross.toFixed(2)),
                description: description,
                isPaid: true,
                date: new Date()
            });

            res.status(201).json({ message: "Invoice recorded successfully.", invoiceId: "inv456" });

        } catch (error) {
            console.error("Error saving invoice:", error);
            res.status(500).json({ message: "Failed to record invoice.", error: error.message });
        }
    }
);

/**
 * Endpoint for generating the VAT Report (Admin/Accountant role).
 * GET /api/vat/report
 */
router.get('/vat/report', 
    isAuthenticated, 
    hasRole(['Admin', 'Accountant']), 
    async (req, res) => {
        try {
            // 1. Fetch all relevant records (Simplified: fetch all receipts/invoices for the year)
            const receipts = await getDB().collection('receipts').find({ date: { $gte: new Date(new Date().getFullYear() - 1, 0, 1), $lt: new Date(new Date().getFullYear() + 1, 0, 1) } }).toArray();
            const invoices = await getDB().collection('invoices').find({ date: { $gte: new Date(new Date().getFullYear() - 1, 0, 1), $lt: new Date(new Date().getFullYear() + 1, 0, 1) } }).toArray();

            // 2. Generate Report
            const reportData = require('../utils/AccountingUtils').generateVATReport(
                receipts.map(r => ({ ...r, amount: r.amount, vatRate: r.vatRate})), 
                invoices.map(i => ({ ...i, totalNet: i.totalNet, totalVat: i.totalVat}))
            );

            res.status(200).json({
                status: "success",
                report: reportData,
                message: `VAT Report for ${reportData.year} generated successfully.`
            });

        } catch (error) {
            console.error("Error generating VAT report:", error);
            res.status(500).json({ message: "Failed to generate VAT report.", error: error.message });
        }
    }
);

module.exports = router;
