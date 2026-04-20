import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import "./Dashboard.css";

export default function Dashboard() {
  const { user, logout, token } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState([]);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, activityRes] = await Promise.all([
        api.get("/stats"),
        api.get("/activity"),
      ]);
      setStats(statsRes.data);
      setActivity(activityRes.data);
    } catch (err) {
      if (err?.type === "SERVICE_UNAVAILABLE") navigate("/503");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getInitials = (name = "") =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase();

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const typeIcon = (type) => {
    const icons = {
      deploy: "🚀", merge: "🔀", meeting: "📋", backup: "💾", alert: "⚠️",
    };
    return icons[type] || "📌";
  };

  return (
    <div className={`dash-root ${mounted ? "mounted" : ""}`}>
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-brand">
          <div className="brand-icon-sm">
            <svg viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="12" fill="url(#g2)"/><path d="M12 20L18 26L28 14" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><defs><linearGradient id="g2" x1="0" y1="0" x2="40" y2="40"><stop offset="0%" stopColor="#6366f1"/><stop offset="100%" stopColor="#8b5cf6"/></linearGradient></defs></svg>
          </div>
          {sidebarOpen && <span className="brand-txt">NexusOS</span>}
        </div>

        <nav className="sidebar-nav">
          {[
            { icon: "⊞", label: "Dashboard", active: true },
            { icon: "◈", label: "Projects" },
            { icon: "✦", label: "Tasks" },
            { icon: "◉", label: "Team" },
            { icon: "◐", label: "Analytics" },
            { icon: "⚙", label: "Settings" },
          ].map((item) => (
            <button key={item.label} className={`nav-item ${item.active ? "active" : ""}`}>
              <span className="nav-icon">{item.icon}</span>
              {sidebarOpen && <span className="nav-label">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-card">
            <div className="user-av" style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
              {getInitials(user?.name)}
            </div>
            {sidebarOpen && (
              <div className="user-info">
                <p className="user-name">{user?.name}</p>
                <p className="user-role">{user?.role}</p>
              </div>
            )}
          </div>
          <button
            className="logout-btn"
            onClick={() => setLogoutConfirm(true)}
            title="Logout"
          >
            <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
              <path d="M13 15l4-5-4-5M17 10H7M7 3H5a2 2 0 00-2 2v10a2 2 0 002 2h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="dash-main">
        {/* Top bar */}
        <header className="dash-header">
          <button className="toggle-sidebar" onClick={() => setSidebarOpen((s) => !s)}>
            <svg viewBox="0 0 20 20" fill="none" width="20" height="20">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <div className="header-right">
            <div className="token-badge">
              <span className="token-dot" />
              JWT Active
            </div>
            <div className="header-av">{getInitials(user?.name)}</div>
          </div>
        </header>

        <div className="dash-content">
          {/* Hero greeting */}
          <section className="dash-hero">
            <div>
              <p className="hero-greeting">{greeting},</p>
              <h1 className="hero-name">{user?.name} 👋</h1>
              <p className="hero-sub">
                {user?.department} · {user?.role} · Joined{" "}
                {user?.joinDate
                  ? new Date(user.joinDate).toLocaleDateString("en-IN", { month: "long", year: "numeric" })
                  : ""}
              </p>
            </div>
            <div className="hero-date">
              <p className="hd-day">{now.toLocaleDateString("en-IN", { weekday: "long" })}</p>
              <p className="hd-full">{now.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
            </div>
          </section>

          {/* Stats */}
          {loading ? (
            <div className="skeleton-grid">
              {[1, 2, 3, 4].map((i) => <div key={i} className="skeleton-card" />)}
            </div>
          ) : (
            <div className="stats-grid">
              {stats.map((s, i) => (
                <div className="stat-card" key={s.id} style={{ animationDelay: `${i * 80}ms` }}>
                  <p className="stat-label">{s.label}</p>
                  <p className="stat-val">{s.value}</p>
                  <span className={`stat-trend ${s.up ? "up" : "down"}`}>
                    {s.up ? "↑" : "↓"} {s.trend}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Bottom grid */}
          <div className="bottom-grid">
            {/* Activity */}
            <div className="panel activity-panel">
              <div className="panel-head">
                <h3>Recent Activity</h3>
                <span className="panel-badge">{activity.length}</span>
              </div>
              {loading ? (
                <div className="act-skel">
                  {[1,2,3,4,5].map(i => <div key={i} className="act-skel-row"/>)}
                </div>
              ) : (
                <ul className="activity-list">
                  {activity.map((a, i) => (
                    <li key={a.id} className="act-item" style={{ animationDelay: `${i * 60}ms` }}>
                      <span className="act-icon">{typeIcon(a.type)}</span>
                      <div>
                        <p className="act-text">{a.text}</p>
                        <p className="act-time">{a.time}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* JWT info */}
            <div className="panel jwt-panel">
              <div className="panel-head">
                <h3>Session Info</h3>
                <span className="jwt-live-badge">● LIVE</span>
              </div>
              <div className="jwt-details">
                <div className="jwt-row">
                  <span>User ID</span>
                  <code>{user?.id}</code>
                </div>
                <div className="jwt-row">
                  <span>Role</span>
                  <code>{user?.role}</code>
                </div>
                <div className="jwt-row">
                  <span>Department</span>
                  <code>{user?.department}</code>
                </div>
                <div className="jwt-row">
                  <span>Token</span>
                  <code className="token-preview">{token?.slice(0, 32)}…</code>
                </div>
                <div className="jwt-row">
                  <span>Expires</span>
                  <code>2 hours from login</code>
                </div>
                <div className="jwt-row">
                  <span>Algorithm</span>
                  <code>HS256</code>
                </div>
              </div>
              <button className="danger-btn" onClick={() => setLogoutConfirm(true)}>
                <svg viewBox="0 0 20 20" fill="none" width="16" height="16">
                  <path d="M13 15l4-5-4-5M17 10H7M7 3H5a2 2 0 00-2 2v10a2 2 0 002 2h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Logout confirm modal */}
      {logoutConfirm && (
        <div className="modal-overlay" onClick={() => setLogoutConfirm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">⚡</div>
            <h3>Sign out?</h3>
            <p>Your session token will be cleared and you'll be redirected to login.</p>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setLogoutConfirm(false)}>Cancel</button>
              <button className="modal-confirm" onClick={handleLogout}>Sign out</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
