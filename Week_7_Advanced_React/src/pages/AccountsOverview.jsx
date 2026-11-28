import { useEffect, useState } from "react";
import { fetchAccounts } from "../services/api";

export default function AccountsOverview() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAccounts();
      setAccounts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <p className="status-msg">Loading live accounts from H2 database...</p>;
  if (error) return <div className="alert error">Backend Error: {error} (Is Spring Boot running on port 8080?)</div>;

  return (
    <div>
      <div className="section-header">
        <h2>Live Account Balances</h2>
        <button onClick={loadData} className="btn-secondary">Refresh</button>
      </div>
      <div className="accounts-grid">
        {accounts.map((acc) => (
          <div key={acc.id} className="account-card">
            <div className="card-header">
              <span>Account #{acc.id}</span>
              <span className="badge">Synced</span>
            </div>
            <h3>{acc.customerName}</h3>
            <p className="balance">
              ₹{acc.balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}