import { formatINR } from "../utils/emi";

export default function ResultCard({ result }) {
  if (!result) {
    return (
      <section className="result-card empty-result">
        <div className="empty-icon">₹</div>
        <h2>Your EMI result will appear here</h2>
        <p>Enter your loan details and select Calculate EMI.</p>
      </section>
    );
  }

  return (
    <section className="result-card">
      <span className="eyebrow">YOUR ESTIMATED MONTHLY PAYMENT</span>
      <div className="emi-amount">{formatINR(result.monthlyEMI)}</div>
      <div className="result-divider" />
      <div className="result-row">
        <span>Principal amount</span><strong>{formatINR(result.loanAmount)}</strong>
      </div>
      <div className="result-row">
        <span>Total interest</span><strong>{formatINR(result.totalInterest)}</strong>
      </div>
      <div className="result-row total-row">
        <span>Total payment</span><strong>{formatINR(result.totalPayment)}</strong>
      </div>
      <p className="result-note">
        Based on {result.annualInterestRate}% annual interest over {result.tenureMonths} months.
      </p>
    </section>
  );
}
