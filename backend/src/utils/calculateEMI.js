function calculateEMI({ loanAmount, annualInterestRate, tenureYears }) {
  const tenureMonths = Math.round(tenureYears * 12);
  const monthlyRate = annualInterestRate / 12 / 100;

  let monthlyEMI;

  if (monthlyRate === 0) {
    monthlyEMI = loanAmount / tenureMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, tenureMonths);
    monthlyEMI = (loanAmount * monthlyRate * factor) / (factor - 1);
  }

  const totalPayment = monthlyEMI * tenureMonths;
  const totalInterest = totalPayment - loanAmount;

  return {
    loanAmount,
    annualInterestRate,
    tenureYears,
    tenureMonths,
    monthlyEMI: Number(monthlyEMI.toFixed(2)),
    totalInterest: Number(totalInterest.toFixed(2)),
    totalPayment: Number(totalPayment.toFixed(2))
  };
}

module.exports = calculateEMI;
