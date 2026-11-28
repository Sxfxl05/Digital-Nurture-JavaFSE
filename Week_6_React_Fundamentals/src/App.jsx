import { useState } from "react";
import AccountCard from "./components/AccountCard";
import TransferForm from "./components/TransferForm";
import "./App.css";

const INITIAL_ACCOUNTS = [
  { id: 101, customerName: "Safal Chaturvedi", balance: 50000.0 },
  { id: 102, customerName: "Aditya Sharma", balance: 1500.0 },
];

export default function App() {
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [transactions, setTransactions] = useState([]);

  const handleTransfer = (fromId, toId, amount) => {
    const source = accounts.find((a) => a.id === fromId);
    const target = accounts.find((a) => a.id === toId);

    if (!source || !target) {
      return { type: "error", text: "Invalid account selected." };
    }
    if (source.balance < amount) {
      return { type: "error", text: `Insufficient balance in ${source.customerName}'s account.` };
    }

    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id === fromId) return { ...acc, balance: acc.balance - amount };
        if (acc.id === toId) return { ...acc, balance: acc.balance + amount };
        return acc;
      })
    );

    setTransactions((prev) => [
      {
        id: Date.now(),
        text: `Transferred ₹${amount.toFixed(2)} from ${source.customerName} to ${target.customerName}`,
        time: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);

    return { type: "success", text: `Successfully transferred ₹${amount.toFixed(2)}.` };
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Digital Nurture Banking Portal</h1>
        <span className="subtitle">Week 6: React Component & State Architecture</span>
      </header>

      <section className="accounts-grid">
        {accounts.map((acc) => (
          <AccountCard key={acc.id} account={acc} />
        ))}
      </section>

      <div className="main-grid">
        <TransferForm accounts={accounts} onTransfer={handleTransfer} />

        <div className="history-panel">
          <h2>Recent Activity</h2>
          {transactions.length === 0 ? (
            <p className="empty-state">No transfers executed yet.</p>
          ) : (
            <ul className="tx-list">
              {transactions.map((tx) => (
                <li key={tx.id}>
                  <span>{tx.text}</span>
                  <small>{tx.time}</small>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}