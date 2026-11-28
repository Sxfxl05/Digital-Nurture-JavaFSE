import { useState } from "react";

export default function TransferForm({ accounts, onTransfer }) {
  const [fromId, setFromId] = useState(accounts[0]?.id || "");
  const [toId, setToId] = useState(accounts[1]?.id || "");
  const [amount, setAmount] = useState("");
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);

    if (Number(fromId) === Number(toId)) {
      setFeedback({ type: "error", text: "Source and destination accounts must differ." });
      return;
    }
    if (!numericAmount || numericAmount <= 0) {
      setFeedback({ type: "error", text: "Enter a valid transfer amount greater than zero." });
      return;
    }

    const result = onTransfer(Number(fromId), Number(toId), numericAmount);
    setFeedback(result);
    if (result.type === "success") {
      setAmount("");
    }
  };

  return (
    <div className="transfer-panel">
      <h2>Fund Transfer</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>From Account</label>
          <select value={fromId} onChange={(e) => setFromId(e.target.value)}>
            {accounts.map((acc) => (
              <option key={acc.id} value={acc.id}>
                {acc.customerName} (#{acc.id})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>To Account</label>
          <select value={toId} onChange={(e) => setToId(e.target.value)}>
            {accounts.map((acc) => (
              <option key={acc.id} value={acc.id}>
                {acc.customerName} (#{acc.id})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="e.g. 2500"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-primary">
          Execute Transfer
        </button>
      </form>

      {feedback && (
        <div className={`alert ${feedback.type}`}>
          {feedback.text}
        </div>
      )}
    </div>
  );
}