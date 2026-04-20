import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../utils/api";
import "./ErrorPage.css";

export default function ServiceUnavailable() {
  const navigate = useNavigate();
  const [retrying, setRetrying] = useState(false);
  const [retryMsg, setRetryMsg] = useState("");

  const handleRetry = async () => {
    setRetrying(true);
    setRetryMsg("");
    try {
      await api.get("/users");
      setRetryMsg("✅ Server is back online!");
      setTimeout(() => navigate(-1), 1500);
    } catch {
      setRetryMsg("❌ Still unavailable. Please wait.");
    } finally {
      setRetrying(false);
    }
  };

  return (
    <div className="err-root">
      <div className="err-bg">
        <div className="err-orb orb-a" style={{ background: "#f59e0b" }} />
        <div className="err-orb orb-b" style={{ background: "#ef4444" }} />
      </div>
      <div className="err-card">
        <div className="err-code err-503">503</div>
        <div className="err-glyph">⚡</div>
        <h2 className="err-title">Service Unavailable</h2>
        <p className="err-desc">
          The server is currently down or unreachable.<br />
          This is usually temporary — try again in a moment.
        </p>
        <div className="err-actions">
          <button className="err-btn primary" onClick={handleRetry} disabled={retrying}>
            {retrying ? <><span className="mini-spin" /> Retrying…</> : "Retry Connection"}
          </button>
          <Link to="/login" className="err-btn ghost">Back to Login</Link>
        </div>
        {retryMsg && <p className="retry-msg">{retryMsg}</p>}
        <div className="status-indicator">
          <span className="status-dot offline" />
          <span>API Server: <strong>Offline</strong></span>
        </div>
        <p className="err-hint">Error code: <code>503 SERVICE_UNAVAILABLE</code></p>
      </div>
    </div>
  );
}
