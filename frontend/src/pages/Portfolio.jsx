import { Pie } from "react-chartjs-2";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Portfolio() {
  const [investments, setInvestments] = useState([]);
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
    fetch(`http://localhost:5000/api/investments?userId=${userId}`)
      .then(res => res.json())
      .then(data => setInvestments(data))
      .catch(err => console.error(err));
  }, [userId]);

  const data = {
    labels: investments.map(i => i.asset?.name || "Unknown"),
    datasets: [{
      data: investments.map(i => i.amount),
      backgroundColor: [
        'rgba(99, 102, 241, 0.8)',
        'rgba(34, 197, 94, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(234, 179, 8, 0.8)',
        'rgba(168, 85, 247, 0.8)',
      ],
      borderColor: [
        'rgba(99, 102, 241, 1)',
        'rgba(34, 197, 94, 1)',
        'rgba(239, 68, 68, 1)',
        'rgba(234, 179, 8, 1)',
        'rgba(168, 85, 247, 1)',
      ],
      borderWidth: 1,
    }]
  };

  const totalValue = investments.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <>
      <Navbar />
      <div className="container">
        <h2 style={{ marginBottom: "2rem" }}>Portfolio Distribution</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>

          {/* Chart Section */}
          <div className="card" style={{ display: "flex", justifyContent: "center", padding: "2rem", minHeight: "400px", position: "relative" }}>
            {investments.length > 0 ? (
              <div style={{ width: "100%", height: "100%", display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ maxWidth: "600px", width: "100%", height: "400px" }}>
                  <Pie
                    data={data}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { display: false }
                      }
                    }}
                  />
                </div>
                <div style={{ position: 'absolute', textAlign: 'center', pointerEvents: 'none' }}>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total Value</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>₹{totalValue}</div>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "var(--text-muted)" }}>
                No investments yet
              </div>
            )}
          </div>

          {/* Asset Breakdown Section */}
          {investments.length > 0 && (
            <div className="card">
              <h3 style={{ marginBottom: "1.5rem" }}>Asset Breakdown</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {investments.map((inv, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.5rem 0", borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: data.datasets[0].backgroundColor[i % 5] }}></div>
                      <span style={{ fontWeight: 500 }}>{inv.asset?.name || "Unknown"}</span>
                    </div>
                    <span style={{ fontWeight: 600 }}>₹{inv.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
