import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const signup = async () => {
    setError("");
    setSuccess("");
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      if (!res.ok) {
        const msg = await res.json();
        setError(msg);
        return;
      }
      // Auto-save email to pre-fill or usage
      localStorage.setItem("userEmail", email);
      setSuccess("Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/"), 2000);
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

        <h2 style={{ textAlign: "center", fontSize: "1.5rem", marginBottom: "0.5rem" }}>Create Account</h2>
        <p style={{ textAlign: "center", color: "var(--text-muted)", marginBottom: "2rem" }}>
          Start your investment journey
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "center" }}>
          <input
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
            style={{ width: "80%" }}
          />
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

          <button onClick={signup} style={{ marginTop: "1rem", width: "80%" }}>
            Sign Up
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

        {success && (
          <div style={{
            marginTop: "1.5rem",
            padding: "0.75rem",
            backgroundColor: "rgba(34, 197, 94, 0.1)",
            border: "1px solid var(--success)",
            borderRadius: "var(--radius-sm)",
            color: "var(--success)",
            textAlign: "center"
          }}>
            {success}
          </div>
        )}

        <div style={{ marginTop: "2rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Already have an account?{" "}
          <Link to="/" style={{ color: "var(--primary)" }}>Sign In</Link>
        </div>
      </div>
    </div>
  );
}
