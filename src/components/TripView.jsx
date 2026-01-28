import React from "react";
import LiveMap from "./LiveMap";
const TripView = () => {
  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h2 style={{ margin: 0 }}>Trip LY948161</h2>
          <span style={styles.badge}>In Transit</span>
        </div>

        <div>
          <button style={styles.primaryBtn}>View Summary</button>
        </div>
      </div>

      {/* MAIN GRID */}
      <div style={styles.grid}>
        {/* LEFT SIDE */}
        <div>
          {/* MAP */}
          <div style={styles.card}>
            <h3>Live Trip Map</h3>
            <LiveMap />
          </div>

          {/* TIMELINE */}
          <div style={styles.card}>
            <h3>Trip Timeline</h3>

            <div style={styles.timeline}>
              <div style={styles.timelineItem}>
                <div style={styles.dot}></div>
                <div>
                  <strong>Container Picked Up</strong>
                  <p>29/09/2025 8:10 PM – Shekou</p>
                </div>
              </div>

              <div style={styles.timelineItem}>
                <div style={styles.dot}></div>
                <div>
                  <strong>Container Loaded at Port</strong>
                  <p>02/10/2025 8:50 PM – Shekou</p>
                </div>
              </div>

              <div style={styles.timelineItem}>
                <div style={styles.dot}></div>
                <div>
                  <strong>Container Arrived at Final Port</strong>
                  <p>12/10/2025 – Mundra</p>
                </div>
              </div>
            </div>
          </div>

          {/* METRICS TABLE */}
          <div style={styles.card}>
            <h3>Trip Metrics</h3>

            <table style={styles.table}>
              <tbody>
                <tr>
                  <td>Total Distance</td>
                  <td>1400 km</td>
                </tr>
                <tr>
                  <td>Total Trip Time</td>
                  <td>15 days 2 hours</td>
                </tr>
                <tr>
                  <td>Average Speed</td>
                  <td>60 km/h</td>
                </tr>
                <tr>
                  <td>Time in Transit</td>
                  <td>100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div>
          {/* DETAILS CARD */}
          <div style={styles.card}>
            <h3>Trip Details</h3>
            <p><strong>Container:</strong> CMAU377376</p>
            <p><strong>Route:</strong> Shekou → Mundra</p>
            <p><strong>ETA:</strong> 17/10/2025</p>
            <p><strong>Vessel:</strong> APL Antwerp</p>
          </div>

          {/* KPI CARDS */}
          <div style={styles.kpiGrid}>
            <div style={styles.kpiCard}>
              <h4>Moving Time</h4>
              <p>100%</p>
            </div>

            <div style={styles.kpiCard}>
              <h4>Stops</h4>
              <p>0</p>
            </div>

            <div style={styles.kpiCard}>
              <h4>Alerts</h4>
              <p>0</p>
            </div>

            <div style={styles.kpiCard}>
              <h4>Status</h4>
              <p>Healthy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    padding: "20px",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
    fontFamily: "Arial",
  },
  header: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  badge: {
    backgroundColor: "#FF6B00",
    color: "#fff",
    padding: "5px 12px",
    borderRadius: "20px",
    fontSize: "12px",
  },
  primaryBtn: {
    backgroundColor: "#FF6B00",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "20px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
  },
  mapPlaceholder: {
    height: "300px",
    backgroundColor: "#ddd",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#666",
  },
  timeline: {
    marginTop: "10px",
  },
  timelineItem: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  },
  dot: {
    width: "12px",
    height: "12px",
    backgroundColor: "#FF6B00",
    borderRadius: "50%",
    marginTop: "6px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },
  kpiCard: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  },
};

export default TripView;
