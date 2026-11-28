import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import AccountsOverview from "./pages/AccountsOverview";
import TransferPage from "./pages/TransferPage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="dashboard">
        <header className="dashboard-header">
          <div>
            <h1>Digital Nurture Full-Stack Portal</h1>
            <span className="subtitle">Week 7: React Router + Live Spring Boot Integration</span>
          </div>
          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              Accounts Overview
            </NavLink>
            <NavLink to="/transfer" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              Fund Transfer
            </NavLink>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<AccountsOverview />} />
            <Route path="/transfer" element={<TransferPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}