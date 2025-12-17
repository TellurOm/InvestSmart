import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <nav className="navbar">
      <div className="nav-brand" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h1>InvestSmart</h1>
        <span className="user-pill">
          {localStorage.getItem("userEmail")}
        </span>
      </div>
      <div className="nav-links">
        <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>Dashboard</Link>
        <Link to="/portfolio" className={`nav-link ${isActive('/portfolio')}`}>Portfolio</Link>
        <Link to="/transactions" className={`nav-link ${isActive('/transactions')}`}>Transactions</Link>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>

      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 3rem; /* Wider padding for pro look */
          background: rgba(9, 9, 11, 0.85); /* Matches bg-dark */
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border-light);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        /* Gradient Text Logo */
        .nav-brand h1 {
          font-size: 1.75rem;
          margin: 0;
          background: linear-gradient(to right, #6366f1, #ec4899);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 800;
          letter-spacing: -0.05em;
        }

        .nav-links {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        /* "Button-like" Nav Links */
        .nav-link {
          color: rgba(255, 255, 255, 0.8);
          font-weight: 500;
          padding: 0.6rem 1.25rem;
          border-radius: 9999px; /* Pill shape */
          border: 1px solid transparent; /* Prevent layout shift */
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: rgba(255, 255, 255, 0.03);
        }

        .nav-link:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
          transform: translateY(-1px);
        }

        .nav-link.active {
          background: rgba(99, 102, 241, 0.15); /* Subtle primary tint */
          color: #818cf8; /* Light Indigo */
          border: 1px solid rgba(99, 102, 241, 0.3);
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.2);
        }
        
        /* Remove old underline */
        .nav-link.active::after {
            display: none;
        }

        /* Distinct Logout Button */
        .btn-logout {
          background: transparent;
          border: 1px solid rgba(244, 63, 94, 0.2); /* Red tint border */
          color: rgba(244, 63, 94, 0.9);
          padding: 0.6rem 1.25rem;
          font-size: 0.9rem;
          border-radius: 9999px; /* Pill shape */
          margin-left: 1rem;
        }

        /* User Email Merged with Logo */
        .user-pill {
            font-size: 0.9rem;
            font-weight: 500;
            background: linear-gradient(to right, #22d3ee, #818cf8); /* Cyan to Indigo */
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-left: 0.5rem;
            padding-left: 1rem;
            border-left: 1px solid rgba(255, 255, 255, 0.1);
            letter-spacing: 0.02em;
        }
        
        .btn-logout:hover {
          background: rgba(244, 63, 94, 0.1);
          border-color: rgba(244, 63, 94, 0.5);
          color: #fb7185;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(244, 63, 94, 0.2);
        }
      `}</style>
    </nav>
  );
}
