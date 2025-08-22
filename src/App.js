import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [coins, setCoins] = useState([]);

  // Function to fetch crypto data
  const fetchData = () => {
    axios
      .get("https://api.coingecko.com/api/v3/coins/markets", {
        params: {
          vs_currency: "usd",
          order: "market_cap_desc",
          per_page: 10,
          page: 1,
          sparkline: false,
        },
      })
      .then((response) => {
        setCoins(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  };

  useEffect(() => {
    fetchData(); // fetch immediately when app loads

    // ✅ Refresh prices every 60 seconds
    const interval = setInterval(() => {
      fetchData();
      console.log("✅ Prices refreshed");
    }, 60000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "30px",
        background: "linear-gradient(135deg, #000000, #111111)",
        minHeight: "100vh",
        color: "#fff",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "2.8rem",
          marginBottom: "10px",
          color: "#00e0c6",
          textShadow: "0px 0px 10px rgba(0,255,200,0.7)",
        }}
      >
        📊📉📈 Crypto Tracker
      </h1>
      <p style={{ color: "#bbb", fontSize: "1.1rem", marginBottom: "25px" }}>
        ✅ Prices refresh every 60 seconds
      </p>

      <table
        style={{
          margin: "auto",
          width: "90%",
          borderCollapse: "collapse",
          backgroundColor: "#111",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 0 20px rgba(0, 255, 200, 0.25)",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#1e1e1e", fontSize: "1.2rem" }}>
            <th style={{ padding: "15px", color: "#ffdd57" }}>Coin</th>
            <th style={{ padding: "15px", color: "#48c774" }}>Price (USD)</th>
            <th style={{ padding: "15px", color: "#f14668" }}>Change (24h)</th>
            <th style={{ padding: "15px", color: "#3298dc" }}>Market Cap</th>
            <th style={{ padding: "15px", color: "#b86bff" }}>24h Volume</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin) => (
            <tr
              key={coin.id}
              style={{
                borderBottom: "1px solid #333",
                fontSize: "1.05rem",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#1a1a1a")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "transparent")
              }
            >
              <td style={{ padding: "12px", textAlign: "left" }}>
                <img
                  src={coin.image}
                  alt={coin.name}
                  width="28"
                  style={{
                    verticalAlign: "middle",
                    marginRight: "12px",
                    borderRadius: "50%",
                    boxShadow: "0 0 8px rgba(0,255,200,0.5)",
                  }}
                />
                {coin.name}{" "}
                <span style={{ color: "#888" }}>
                  ({coin.symbol.toUpperCase()})
                </span>
              </td>
              <td style={{ padding: "12px", fontWeight: "500" }}>
                ${coin.current_price.toLocaleString()}
              </td>
              <td
                style={{
                  padding: "12px",
                  fontWeight: "bold",
                  color:
                    coin.price_change_percentage_24h >= 0 ? "#22c55e" : "#ef4444",
                }}
              >
                {coin.price_change_percentage_24h.toFixed(2)}%
              </td>
              <td style={{ padding: "12px", color: "#3298dc" }}>
                ${coin.market_cap.toLocaleString()}
              </td>
              <td style={{ padding: "12px", color: "#b86bff" }}>
                ${coin.total_volume.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
