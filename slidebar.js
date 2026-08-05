import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div>
      <h3>Dashboard</h3>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/analytics">Analytics</Link></li>
        <li><Link to="/calendar">Calendar</Link></li>
        <li><Link to="/compose">Compose</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;