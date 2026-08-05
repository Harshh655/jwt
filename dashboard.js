import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div
        style={{
          width: "220px",
          background: "#1f2937",
          color: "white",
          padding: "20px",
        }}
      >
        <h2>Dashboard</h2>

        <ul style={{ listStyle: "none", padding: 0 }}>
          <li><Link to="home" style={{ color: "white", textDecoration: "none" }}>Home</Link></li>
          <br />
          <li><Link to="analytics" style={{ color: "white", textDecoration: "none" }}>Analytics</Link></li>
          <br />
          <li><Link to="calendar" style={{ color: "white", textDecoration: "none" }}>Calendar</Link></li>
          <br />
          <li><Link to="compose" style={{ color: "white", textDecoration: "none" }}>Compose</Link></li>
        </ul>
      </div>

      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;