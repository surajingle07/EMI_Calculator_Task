import { useEffect, useState } from "react";
import EMIForm from "./components/EMIForm";
import ResultCard from "./components/ResultCard";
import History from "./components/History";
import { calculateEMI, getHistory, deleteHistoryItem } from "./services/api";

export default function App() {
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [storageMode, setStorageMode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadHistory() {
    try {
      const { items, storageMode: mode } = await getHistory();
      setHistory(items);
      setStorageMode(mode);
    } catch {
      setMessage("Could not load calculation history.");
    }
  }

  useEffect(() => {
    loadHistory();
  }, []);

  async function handleCalculate(payload) {
    setLoading(true);
    setMessage("");
    try {
      const { data, storageMode: mode } = await calculateEMI(payload);
      setResult(data);
      setStorageMode(mode);
      if (mode === "server") {
        await loadHistory();
      } else {
        setHistory((current) => [data, ...current].slice(0, 20));
      }
    } catch (error) {
      const apiMessage = error.response?.data?.message || "Unable to calculate EMI. Please try again.";
      setMessage(apiMessage);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      const { storageMode: mode } = await deleteHistoryItem(id);
      setStorageMode(mode);
      setHistory((current) => current.filter((item) => item._id !== id));
      if (result?.id === id || result?._id === id) setResult(null);
      setMessage("Calculation removed from history.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not delete this calculation.");
    }
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="LoanWise home">
          <span className="brand-mark">₹</span> LoanWise
        </a>
        <span className="topbar-note">
          {storageMode === "chrome" ? "Browser storage (Chrome)" : "Simple loan planning"}
        </span>
      </header>

      <section className="hero">
        <span className="eyebrow">PLAN WITH CONFIDENCE</span>
        <h1>Know your EMI<br /><span>before you borrow.</span></h1>
        <p>Get a clear estimate of your monthly payment, total interest and overall loan cost.</p>
      </section>

      {message && <div className="notice" role="status">{message}</div>}

      <section className="calculator-grid">
        <EMIForm onCalculate={handleCalculate} loading={loading} />
        <ResultCard result={result} />
      </section>

      <History items={history} storageMode={storageMode} onDelete={handleDelete} />

      <footer>
        <p>LoanWise · EMI estimates are for guidance only and are not a loan offer.</p>
      </footer>
    </main>
  );
}
