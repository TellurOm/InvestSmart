import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Transactions() {
  const [txns, setTxns] = useState([]);
  const token = localStorage.getItem("token");
  const [userId] = useState(() => {
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.id;
      } catch {
        console.error("Invalid token");
      }
    }
    return "";
  });

  useEffect(() => {
    if (!userId) return;
    fetch(`http://localhost:5000/api/transactions/${userId}`)
      .then(res => res.json())
      .then(data => setTxns(Array.isArray(data) ? data : []))
      .catch(err => console.error(err));
  }, [userId]);

  const getStatusColor = (status) => {
    if (status === 'FAILED') return 'var(--error)';
    return 'var(--success)'; // Default to success
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2 style={{ marginBottom: "2rem" }}>Transaction History</h2>

        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", textAlign: "left" }}>
                <th style={{ padding: "1rem", color: "var(--text-muted)", fontWeight: "500" }}>Type</th>
                <th style={{ padding: "1rem", color: "var(--text-muted)", fontWeight: "500" }}>Amount</th>
                <th style={{ padding: "1rem", color: "var(--text-muted)", fontWeight: "500" }}>Status</th>
                <th style={{ padding: "1rem", color: "var(--text-muted)", fontWeight: "500" }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {txns.length > 0 ? txns.map(tx => (
                <tr key={tx._id} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td style={{ padding: "1rem", textTransform: "capitalize" }}>{tx.type}</td>
                  <td style={{ padding: "1rem", fontWeight: "600" }}>₹{tx.amount}</td>
                  <td style={{ padding: "1rem" }}>
                    <span style={{
                      color: getStatusColor(tx.status),
                      background: `rgba(255,255,255,0.05)`,
                      padding: "0.25rem 0.5rem",
                      borderRadius: "4px",
                      fontSize: "0.85rem"
                    }}>
                      {tx.status || 'SUCCESS'}
                    </span>
                  </td>
                  <td style={{ padding: "1rem", color: "var(--text-muted)" }}>
                    {tx.date ? new Date(tx.date).toLocaleDateString() : "-"}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="4" style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>
                    No transactions found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}


