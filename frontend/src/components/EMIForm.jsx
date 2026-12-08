import { useState } from "react";

const initialValues = {
  loanAmount: "500000",
  annualInterestRate: "10",
  tenureYears: "5"
};

export default function EMIForm({ onCalculate, loading }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validate() {
    const nextErrors = {};
    const amount = Number(values.loanAmount);
    const rate = Number(values.annualInterestRate);
    const years = Number(values.tenureYears);

    if (!values.loanAmount.trim() || !Number.isFinite(amount) || amount <= 0) {
      nextErrors.loanAmount = "Enter a loan amount greater than zero.";
    } else if (amount > 1000000000) {
      nextErrors.loanAmount = "Maximum loan amount is ₹1,000,000,000.";
    }

    if (values.annualInterestRate.trim() === "" || !Number.isFinite(rate) || rate < 0 || rate > 100) {
      nextErrors.annualInterestRate = "Enter an interest rate from 0 to 100.";
    }

    if (values.tenureYears.trim() === "" || !Number.isFinite(years) || years <= 0 || years > 30) {
      nextErrors.tenureYears = "Enter a tenure greater than 0 and up to 30 years.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    onCalculate({
      loanAmount: Number(values.loanAmount),
      annualInterestRate: Number(values.annualInterestRate),
      tenureYears: Number(values.tenureYears)
    });
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <div className="section-heading">
        <span className="eyebrow">CALCULATOR</span>
        <h2>Enter loan details</h2>
        <p>Adjust the values to estimate your monthly payment.</p>
      </div>

      <label htmlFor="loanAmount">Loan amount (₹)</label>
      <input id="loanAmount" name="loanAmount" type="number" min="1"
        step="any" value={values.loanAmount} onChange={handleChange}
        placeholder="e.g. 500000" aria-invalid={Boolean(errors.loanAmount)} />
      {errors.loanAmount && <small className="error">{errors.loanAmount}</small>}

      <label htmlFor="annualInterestRate">Annual interest rate (%)</label>
      <input id="annualInterestRate" name="annualInterestRate" type="number"
        min="0" max="100" step="any" value={values.annualInterestRate}
        onChange={handleChange} placeholder="e.g. 10"
        aria-invalid={Boolean(errors.annualInterestRate)} />
      {errors.annualInterestRate && <small className="error">{errors.annualInterestRate}</small>}

      <label htmlFor="tenureYears">Loan tenure (years)</label>
      <input id="tenureYears" name="tenureYears" type="number" min="0.1"
        max="30" step="any" value={values.tenureYears}
        onChange={handleChange} placeholder="e.g. 5"
        aria-invalid={Boolean(errors.tenureYears)} />
      {errors.tenureYears && <small className="error">{errors.tenureYears}</small>}

      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? "Calculating..." : "Calculate EMI"}
      </button>
      <p className="helper">Interest rate is entered as an annual percentage.</p>
    </form>
  );
}
