import React from "react";

const styles = {
  container: {
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    backgroundColor: "#000",
    color: "#fff",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    color: "#ff6b00",
    fontSize: "22px",
    fontWeight: "bold",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  cardTitle: {
    color: "#666",
    fontSize: "14px",
  },
  cardValue: {
    fontSize: "28px",
    fontWeight: "bold",
    marginTop: "10px",
    color: "#ff6b00",
  },
  section: {
    marginTop: "30px",
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    marginTop: "15px",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "10px",
    borderBottom: "2px solid #ddd",
    color: "#333",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #eee",
  },
  alert: {
    color: "red",
    fontWeight: "bold",
  },
};

const Dashboard = () => {
  return (
    <div>
      <div style={styles.header}>
        <div style={styles.logo}>Lynktrac Dashboard</div>
        <div>Welcome, Admin</div>
      </div>

      <div style={styles.container}>
        {/* KPI Cards */}
        <div style={styles.cardGrid}>
          <div style={styles.card}>
            <div style={styles.cardTitle}>Active Trips</div>
            <div style={styles.cardValue}>128</div>
          </div>

          <div style={styles.card}>
            <div style={styles.cardTitle}>Delayed Trips</div>
            <div style={styles.cardValue}>12</div>
          </div>

          <div style={styles.card}>
            <div style={styles.cardTitle}>Total Vehicles</div>
            <div style={styles.cardValue}>340</div>
          </div>

          <div style={styles.card}>
            <div style={styles.cardTitle}>Alerts Today</div>
            <div style={styles.cardValue}>7</div>
          </div>
        </div>

        {/* Recent Trips */}
        <div style={styles.section}>
          <h3>Recent Trips</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Trip ID</th>
                <th style={styles.th}>Vehicle</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>ETA</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={styles.td}>TRP001</td>
                <td style={styles.td}>MH12AB1234</td>
                <td style={styles.td}>On Route</td>
                <td style={styles.td}>2h 30m</td>
              </tr>
              <tr>
                <td style={styles.td}>TRP002</td>
                <td style={styles.td}>DL08CD5678</td>
                <td style={{ ...styles.td, ...styles.alert }}>Delayed</td>
                <td style={styles.td}>5h</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Alerts Section */}
        <div style={styles.section}>
          <h3>Critical Alerts</h3>
          <ul>
            <li style={styles.alert}>Vehicle MH12AB1234 stopped unexpectedly</li>
            <li style={styles.alert}>Trip TRP002 exceeded route time</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
