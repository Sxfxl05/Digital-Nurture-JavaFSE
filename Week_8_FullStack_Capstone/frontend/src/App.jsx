import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import AccountsOverview from "./pages/AccountsOverview";
import TransferPage from "./pages/TransferPage";
import TransactionHistory from "./pages/TransactionHistory";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="dashboard">
        <header className="dashboard-header">
          <div>
            <h1>Digital Nurture Capstone Portal</h1>
            <span className="subtitle">Week 8: Full-Stack Spring Boot + React Production Build</span>
          </div>
          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              Accounts
            </NavLink>
            <NavLink to="/transfer" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              Transfer
            </NavLink>
            <NavLink to="/history" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              Audit Ledger
            </NavLink>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<AccountsOverview />} />
            <Route path="/transfer" element={<TransferPage />} />
            <Route path="/history" element={<TransactionHistory />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}