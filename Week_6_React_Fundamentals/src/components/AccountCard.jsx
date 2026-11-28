export default function AccountCard({ account }) {
  return (
    <div className="account-card">
      <div className="card-header">
        <span className="account-id">ID: #{account.id}</span>
        <span className="badge">Active</span>
      </div>
      <h3>{account.customerName}</h3>
      <p className="balance">
        ₹{account.balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
      </p>
    </div>
  );
}