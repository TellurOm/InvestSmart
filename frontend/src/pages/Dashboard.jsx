import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [wallet, setWallet] = useState(0);
  const [assets, setAssets] = useState([]);
  const [amount, setAmount] = useState("");

  const token = localStorage.getItem("token");
  const [userId] = useState(() => {
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.id;
      } catch (e) {
        console.error("Invalid token", e);
      }
    }
    return "";
  });

  useEffect(() => {
    if (!userId) return;
    fetch(`http://localhost:5000/api/wallet?userId=${userId}`)
      .then(res => res.json())
      .then(data => setWallet(data.balance))
      .catch(err => console.error(err));

    fetch("http://localhost:5000/api/invest/assets")
      .then(res => res.json())
      .then(data => setAssets(Array.isArray(data) ? data : []))
      .catch(err => console.error(err));
  }, [userId]);

  const handleTransaction = async (type) => {
    const endpoint = type === 'deposit' ? '/api/wallet/deposit' : '/api/wallet/withdraw';
    try {
      await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ amount, userId })
      });
      alert(`${type.charAt(0).toUpperCase() + type.slice(1)} successful`);
      window.location.reload();
    } catch {
      alert(`${type} failed`);
    }
  };

  const invest = async (assetId, investAmount) => {
    try {
      const res = await fetch("http://localhost:5000/api/invest/invest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ assetId, amount: investAmount, userId })
      });

      if (res.ok) {
        alert("Investment successful");
        // Instantly update wallet balance locally
        setWallet(prev => prev - Number(investAmount));
      } else {
        alert("Investment failed");
      }
    } catch {
      alert("Investment failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">

        {/* Wallet Section */}
        <section style={{ marginBottom: "3rem" }}>
          <div className="card" style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem"
          }}>
            <h2 style={{ fontSize: "1rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>Total Balance</h2>
            <div style={{ fontSize: "3rem", fontWeight: "700", marginBottom: "2rem" }}>₹{wallet}</div>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem", width: "100%", maxWidth: "400px" }}>
              <input
                placeholder="Amount"
                type="number"
                style={{ flex: 1 }}
                onChange={e => setAmount(e.target.value)}
              />
              <button
                onClick={() => handleTransaction('deposit')}
                style={{ whiteSpace: "nowrap" }}
              >
                Deposit
              </button>
              <button
                onClick={() => handleTransaction('withdraw')}
                style={{ whiteSpace: "nowrap" }} // Same style as deposit
              >
                Withdraw
              </button>
            </div>
          </div>
        </section>

        {/* Assets Grid */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2>Market Overview</h2>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Live Prices</span>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1.5rem"
          }}>
            {assets.map((asset, index) => {
              // Simulated gradient and trend for demo purposes
              const gradients = [
                'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
                'linear-gradient(135deg, rgba(20, 184, 166, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)',
                'linear-gradient(135deg, rgba(249, 115, 22, 0.1) 0%, rgba(234, 179, 8, 0.1) 100%)',
              ];
              const bgGradient = gradients[index % gradients.length];
              const trend = (Math.random() * 5 + 1).toFixed(2); // Simulated positive trend

              return (
                <AssetCard
                  key={asset._id}
                  asset={asset}
                  bgGradient={bgGradient}
                  trend={trend}
                  onInvest={invest}
                />
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}

function AssetCard({ asset, bgGradient, trend, onInvest }) {
  const [amount, setAmount] = useState("");

  return (
    <div className="card" style={{
      background: bgGradient,
      border: '2px solid rgba(255,255,255,0.2)', // Increased border visibility
      transition: "transform 0.2s, box-shadow 0.2s"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <div>
          <h3 style={{ fontSize: "1.25rem", margin: 0, fontWeight: 700 }}>{asset.name}</h3>
          <span style={{
            color: "var(--text-muted)",
            fontSize: "0.875rem",
            marginTop: "0.25rem",
            display: "block"
          }}>
            {asset.type || 'Stock'}
          </span>
        </div>
        <div style={{
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem"
        }}>
          ⚡️
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "1.5rem" }}>
        <div>
          <span style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1px" }}>Price</span>
          <div style={{ fontSize: "1.75rem", fontWeight: "700" }}>₹{asset.price}</div>
        </div>
        <div style={{
          color: "var(--success)",
          background: "rgba(34, 197, 94, 0.1)",
          padding: "0.25rem 0.5rem",
          borderRadius: "4px",
          fontWeight: "600",
          fontSize: "0.9rem"
        }}>
          +{trend}%
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <input
          type="number"
          placeholder="Amount to Invest"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            background: "rgba(0,0,0,0.3)",
            border: "1px solid rgba(255,255,255,0.2)"
          }}
        />
        <button
          onClick={() => onInvest(asset._id, amount || 100)} // Default to 100 if empty
          style={{
            width: "100%",
            background: "rgba(255, 255, 255, 0.1)",
            border: "2px solid rgba(255, 255, 255, 0.2)",
            color: "var(--text-main)",
            backdropFilter: "blur(4px)"
          }}
          onMouseOver={e => {
            e.target.style.background = "var(--primary)";
            e.target.style.borderColor = "var(--primary)";
          }}
          onMouseOut={e => {
            e.target.style.background = "rgba(255, 255, 255, 0.1)";
            e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
          }}
        >
          Invest Now
        </button>
      </div>
    </div>
  );
}
