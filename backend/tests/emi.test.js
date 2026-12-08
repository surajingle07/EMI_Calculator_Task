const { validateInput } = require("../src/controllers/emiController");
const calculateEMI = require("../src/utils/calculateEMI");

describe("EMI calculation utility", () => {
  test("calculates EMI for a standard loan", () => {
    const result = calculateEMI({
      loanAmount: 500000,
      annualInterestRate: 10,
      tenureYears: 5
    });
    expect(result.tenureMonths).toBe(60);
    expect(result.monthlyEMI).toBe(10623.52);
    expect(result.totalPayment).toBeGreaterThan(500000);
  });

  test("handles zero interest rate", () => {
    const result = calculateEMI({
      loanAmount: 120000,
      annualInterestRate: 0,
      tenureYears: 1
    });
    expect(result.monthlyEMI).toBe(10000);
    expect(result.totalInterest).toBe(0);
  });
});

describe("Input validation", () => {
  test("rejects a negative loan amount", () => {
    const errors = validateInput({
      loanAmount: -100,
      annualInterestRate: 10,
      tenureYears: 5
    });
    expect(errors.loanAmount).toBeDefined();
  });

  test("accepts valid values", () => {
    const errors = validateInput({
      loanAmount: 500000,
      annualInterestRate: 10,
      tenureYears: 5
    });
    expect(Object.keys(errors)).toHaveLength(0);
  });
});
