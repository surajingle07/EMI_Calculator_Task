const mongoose = require("mongoose");

const calculationSchema = new mongoose.Schema(
  {
    loanAmount: { type: Number, required: true, min: 1 },
    annualInterestRate: { type: Number, required: true, min: 0, max: 100 },
    tenureYears: { type: Number, required: true, min: 0.0834, max: 30 },
    tenureMonths: { type: Number, required: true },
    monthlyEMI: { type: Number, required: true },
    totalInterest: { type: Number, required: true },
    totalPayment: { type: Number, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Calculation", calculationSchema);
