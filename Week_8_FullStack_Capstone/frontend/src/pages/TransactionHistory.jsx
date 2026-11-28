import { useEffect, useState } from "react";
import { fetchTransactions } from "../services/api";

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions()
      .then(setTransactions)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading audit ledger...</p>;

  return (
    <div className="transfer-panel" style={{ maxWidth: "800px" }}>
      <h2>Persistent Transaction Audit Ledger</h2>
      {transactions.length === 0 ? (
        <p style={{ color: "#94a3b8" }}>No transfers recorded in database yet.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem", textAlign: "left" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #334155", color: "#94a3b8", fontSize: "0.85rem" }}>
              <th style={{ padding: "0.6rem" }}>Tx ID</th>
              <th style={{ padding: "0.6rem" }}>Description</th>
              <th style={{ padding: "0.6rem" }}>Amount</th>
              <th style={{ padding: "0.6rem" }}>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} style={{ borderBottom: "1px solid #1e293b", fontSize: "0.9rem" }}>
                <td style={{ padding: "0.6rem" }}>#{tx.id}</td>
                <td style={{ padding: "0.6rem" }}>{tx.description}</td>
                <td style={{ padding: "0.6rem", color: "#38bdf8", fontWeight: 600 }}>₹{tx.amount}</td>
                <td style={{ padding: "0.6rem", color: "#94a3b8" }}>
                  {new Date(tx.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}