import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAccounts, executeTransfer } from "../services/api";

export default function TransferPage() {
  const [accounts, setAccounts] = useState([]);
  const [fromId, setFromId] = useState("");
  const [toId, setToId] = useState("");
  const [amount, setAmount] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAccounts()
      .then((data) => {
        setAccounts(data);
        if (data.length >= 2) {
          setFromId(data[0].id);
          setToId(data[1].id);
        }
      })
      .catch((err) => setFeedback({ type: "error", text: err.message }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await executeTransfer({
        fromId: Number(fromId),
        toId: Number(toId),
        amount: parseFloat(amount),
      });
      setFeedback({ type: "success", text: res.message });
      setAmount("");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setFeedback({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="transfer-panel">
      <h2>Execute Live Wire Transfer</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>From Account</label>
          <select value={fromId} onChange={(e) => setFromId(e.target.value)}>
            {accounts.map((acc) => (
              <option key={acc.id} value={acc.id}>
                {acc.customerName} (#{acc.id}) — ₹{acc.balance}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>To Account</label>
          <select value={toId} onChange={(e) => setToId(e.target.value)}>
            {accounts.map((acc) => (
              <option key={acc.id} value={acc.id}>
                {acc.customerName} (#{acc.id}) — ₹{acc.balance}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            step="0.01"
            required
            placeholder="e.g. 2500"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? "Processing..." : "Send Funds"}
        </button>
      </form>

      {feedback && <div className={`alert ${feedback.type}`}>{feedback.text}</div>}
    </div>
  );
}