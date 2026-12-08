import { formatINR } from "../utils/emi";

export default function History({ items, storageMode, onDelete }) {
  return (
    <section className="history-card">
      <div className="history-heading">
        <div>
          <span className="eyebrow">RECENT ACTIVITY</span>
          <h2>Calculation history</h2>
        </div>
        <span className="count-pill">
          {items.length} saved{storageMode === "chrome" ? " · Chrome" : storageMode === "server" ? " · Server" : ""}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="muted">Your saved calculations will appear here.</p>
      ) : (
        <div className="history-list">
          {items.map((item) => (
            <div className="history-item" key={item._id}>
              <div>
                <strong>{formatINR(item.loanAmount)}</strong>
                <p>{item.annualInterestRate}% interest · {item.tenureYears} years</p>
                <small>Monthly EMI: {formatINR(item.monthlyEMI)}</small>
              </div>
              <button className="delete-button" onClick={() => onDelete(item._id)}
                type="button" aria-label="Delete calculation">Delete</button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
