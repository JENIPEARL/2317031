import { useEffect, useState } from "react";
import axios from "axios";
import { log } from "./middleware/logger";
import "./App.css";
const API = "http://4.224.186.213/evaluation-service/notifications";
function App() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    log("info", "page", "Dashboard Loaded");
    fetchNotifications();
  }, []);
  const fetchNotifications = async () => {
    setLoading(true);
    try {
      await log("info", "api", "Fetching notifications");
      const res = await axios.get(API);
      setNotifications(res.data.notifications || []);
      await log("info", "api", "Notifications fetched");
    } catch (err) {
      await log("error", "api", err.message);
    }
    setLoading(false);
  };
  const filtered =
    filter === "All"
      ? notifications
      : notifications.filter((n) => n.Type === filter);
  return (
    <div className="app">
      <div className="topbar">
        <div>
          <h1>Notification Center</h1>
          <p>Campus Updates Dashboard</p>
        </div>
        <button onClick={fetchNotifications}>
          Refresh
        </button>
      </div>
      <div className="stats">
        <div className="box">
          <h2>{notifications.length}</h2>
          <span>Total</span>
        </div>
        <div className="box">
          <h2>
            {notifications.filter(n => n.read !== true).length}
          </h2>
          <span>Unread</span>
        </div>
        <div className="box">
          <h2>
            {
              notifications.filter(
                n => n.Type === "Placement"
              ).length
            }
          </h2>
          <span>Placement</span>
        </div>
      </div>
      <select
        value={filter}
        onChange={(e) => {
          setFilter(e.target.value);
          log("info", "component", "Filter Changed");
        }}
      >
        <option>All</option>
        <option>Placement</option>
        <option>Result</option>
        <option>Event</option>
      </select>
      {loading && <h2>Loading...</h2>}
      <div className="cards">
        {filtered.map((item) => (
          <div className="card" key={item.ID}>
            <div className="row">
              <span className={item.Type.toLowerCase()}>
                {item.Type}
              </span>
              <small>{item.Timestamp}</small>
            </div>
            <h3>{item.Message}</h3>
            <button
              onClick={() =>
                log(
                  "info",
                  "state",
                  "Notification Read"
                )
              }
            >
              Mark Read
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;