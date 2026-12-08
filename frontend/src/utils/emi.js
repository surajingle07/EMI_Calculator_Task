const STORAGE_KEY = "loanwise_emi_history_v1";
const MAX_HISTORY_ITEMS = 20;

export function calculateEMILocally({ loanAmount, annualInterestRate, tenureYears }) {
  const amount = Number(loanAmount);
  const rate = Number(annualInterestRate);
  const years = Number(tenureYears);
  const tenureMonths = Math.max(1, Math.round(years * 12));
  const monthlyRate = rate / 12 / 100;

  let monthlyEMI;
  if (monthlyRate === 0) {
    monthlyEMI = amount / tenureMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, tenureMonths);
    monthlyEMI = (amount * monthlyRate * factor) / (factor - 1);
  }

  const totalPayment = monthlyEMI * tenureMonths;
  const totalInterest = totalPayment - amount;

  return {
    loanAmount: amount,
    annualInterestRate: rate,
    tenureYears: years,
    tenureMonths,
    monthlyEMI: Number(monthlyEMI.toFixed(2)),
    totalInterest: Number(totalInterest.toFixed(2)),
    totalPayment: Number(totalPayment.toFixed(2))
  };
}

function createLocalId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `local_${crypto.randomUUID()}`;
  }
  return `local_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function isLocalCalculationId(id) {
  return String(id).startsWith("local_");
}

export function getLocalHistory() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalCalculation(input) {
  const result = calculateEMILocally(input);
  const id = createLocalId();
  const record = {
    ...result,
    _id: id,
    id,
    createdAt: new Date().toISOString()
  };

  try {
    const nextHistory = [record, ...getLocalHistory()].slice(0, MAX_HISTORY_ITEMS);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
  } catch {
    // Ignore storage quota/privacy-mode errors and still return the calculated result.
  }

  return record;
}

export function formatINR(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(value);
}

export function deleteLocalCalculation(id) {
  try {
    const nextHistory = getLocalHistory().filter((item) => item._id !== id && item.id !== id);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
  } catch {
    // Ignore storage access errors.
  }
}
