import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) {
        const msg = await res.json();
        setError(msg);
        return;
      }
      const data = await res.json();
      localStorage.setItem("token", data.token);
      localStorage.setItem("userEmail", email);
      navigate("/dashboard");
    } catch {
      setError("Failed to connect to server");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{
            fontSize: "2rem",
            background: "linear-gradient(to right, #818cf8, #c7d2fe)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: 0
          }}>InvestSmart</h1>
        </div>

        <h2 style={{ textAlign: "center", fontSize: "1.5rem", marginBottom: "0.5rem" }}>Welcome Back</h2>
        <p style={{ textAlign: "center", color: "var(--text-muted)", marginBottom: "2rem" }}>
          Login to your account
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "center" }}>
          <input
            placeholder="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{ width: "80%" }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ width: "80%" }}
          />

          <button onClick={login} style={{ marginTop: "1rem", width: "80%" }}>
            Sign In
          </button>
        </div>

        {error && (
          <div style={{
            marginTop: "1.5rem",
            padding: "0.75rem",
            backgroundColor: "rgba(239, 68, 68, 0.1)",
            border: "1px solid var(--error)",
            borderRadius: "var(--radius-sm)",
            color: "var(--error)",
            textAlign: "center"
          }}>
            {typeof error === 'object' ? JSON.stringify(error) : error}
          </div>
        )}

        <div style={{ marginTop: "2rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Don't have an account?{" "}
          <Link to="/signup" style={{ color: "var(--primary)" }}>Create one</Link>
        </div>
      </div>
    </div>
  );
}
