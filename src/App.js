import React, { useEffect, useState } from "react"; 
import axios from "axios";

function App() {
  const [coins, setCoins] = useState([]);

  // fetch function
  const fetchData = () => {
    axios
      .get(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
      )
      .then((res) => {
        setCoins(res.data);
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    fetchData(); // fetch on load

    // ✅ Refresh every 60 seconds
    const interval = setInterval(() => {
      fetchData();
      console.log("✅ Prices refreshed");
    }, 60000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#0a0a0a",
        color: "#fff",
        minHeight: "100vh",
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "1rem",
          color: "#00ffc8",
          textShadow: "0 0 10px #00ffc8",
        }}
      >
        📊 Crypto Tracker
      </h1>
      <p style={{ textAlign: "center", color: "#bbb", marginBottom: "2rem" }}>
        ✅ Prices refresh every 60 seconds
      </p>

      {/* ✅ Mobile responsive scroll wrapper */}
      <div
        style={{
          overflowX: "auto",
          margin: "0 auto",
          width: "95%",
        }}
      >
        <table
          style={{
            minWidth: "600px", // keeps structure, avoids squishing
            borderCollapse: "collapse",
            backgroundColor: "#111",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 0 20px rgba(0, 255, 200, 0.25)",
            width: "100%",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#00ffc8", color: "#000" }}>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Coin</th>
              <th style={styles.th}>Price</th>
              <th style={styles.th}>24h</th>
              <th style={styles.th}>Market Cap</th>
              <th style={styles.th}>24h Volume</th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin, index) => (
              <tr
                key={coin.id}
                style={{
                  textAlign: "center",
                  borderBottom: "1px solid #222",
                }}
              >
                <td style={styles.td}>{index + 1}</td>
                <td
                  style={{
                    ...styles.td,
                    textAlign: "left",
                    paddingLeft: "1rem",
                  }}
                >
                  <img
                    src={coin.image}
                    alt={coin.name}
                    style={{
                      width: "24px",
                      verticalAlign: "middle",
                      marginRight: "8px",
                    }}
                  />
                  {coin.name} ({coin.symbol.toUpperCase()})
                </td>
                <td style={styles.td}>
                  ${coin.current_price.toLocaleString()}
                </td>
                <td
                  style={{
                    ...styles.td,
                    color:
                      coin.price_change_percentage_24h > 0
                        ? "limegreen"
                        : "red",
                  }}
                >
                  {coin.price_change_percentage_24h.toFixed(2)}%
                </td>
                <td style={styles.td}>
                  ${coin.market_cap.toLocaleString()}
                </td>
                <td style={styles.td}>
                  ${coin.total_volume.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  th: {
    padding: "12px 16px",
    textAlign: "center",
  },
  td: {
    padding: "12px 16px",
  },
};

export default App;
