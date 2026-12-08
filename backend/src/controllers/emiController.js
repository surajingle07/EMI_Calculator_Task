const mongoose = require("mongoose");
const Calculation = require("../models/Calculation");
const calculateEMI = require("../utils/calculateEMI");

function validateInput(body) {
  const fields = ["loanAmount", "annualInterestRate", "tenureYears"];
  const errors = {};

  for (const field of fields) {
    const value = body[field];
    if (value === undefined || value === null || value === "") {
      errors[field] = "This field is required.";
    } else if (!Number.isFinite(Number(value))) {
      errors[field] = "Enter a valid number.";
    }
  }

  if (Object.keys(errors).length) return errors;

  const amount = Number(body.loanAmount);
  const rate = Number(body.annualInterestRate);
  const years = Number(body.tenureYears);

  if (amount <= 0 || amount > 1000000000) {
    errors.loanAmount = "Loan amount must be greater than 0 and at most 1,000,000,000.";
  }
  if (rate < 0 || rate > 100) {
    errors.annualInterestRate = "Interest rate must be between 0 and 100.";
  }
  if (years <= 0 || years > 30) {
    errors.tenureYears = "Tenure must be greater than 0 and at most 30 years.";
  }

  return errors;
}

async function calculate(req, res, next) {
  try {
    const errors = validateInput(req.body);
    if (Object.keys(errors).length) {
      return res.status(400).json({
        success: false,
        message: "Please correct the highlighted fields.",
        errors
      });
    }

    const input = {
      loanAmount: Number(req.body.loanAmount),
      annualInterestRate: Number(req.body.annualInterestRate),
      tenureYears: Number(req.body.tenureYears)
    };

    const result = calculateEMI(input);
    const saved = await Calculation.create(result);

    return res.status(201).json({
      success: true,
      message: "EMI calculated successfully.",
      data: { ...result, id: saved._id, createdAt: saved.createdAt }
    });
  } catch (error) {
    next(error);
  }
}

async function getHistory(req, res, next) {
  try {
    const records = await Calculation.find()
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    res.status(200).json({ success: true, count: records.length, data: records });
  } catch (error) {
    next(error);
  }
}

async function deleteHistoryItem(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid calculation ID."
      });
    }

    const deleted = await Calculation.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Calculation not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Calculation deleted successfully."
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { calculate, getHistory, deleteHistoryItem, validateInput };
