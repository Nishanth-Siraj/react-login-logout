import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./ErrorPage.css";

export default function NotFound() {
  const { isAuth } = useAuth();
  return (
    <div className="err-root">
      <div className="err-bg">
        <div className="err-orb orb-a" />
        <div className="err-orb orb-b" />
      </div>
      <div className="err-card">
        <div className="err-code err-404">404</div>
        <div className="err-glyph">⊘</div>
        <h2 className="err-title">Page not found</h2>
        <p className="err-desc">
          The page you're looking for doesn't exist or has been moved.<br />
          Double-check the URL or head back to safety.
        </p>
        <div className="err-actions">
          <Link to={isAuth ? "/dashboard" : "/login"} className="err-btn primary">
            {isAuth ? "Go to Dashboard" : "Back to Login"}
          </Link>
          <Link to="/" className="err-btn ghost">Home</Link>
        </div>
        <p className="err-hint">Error code: <code>404 NOT_FOUND</code></p>
      </div>
    </div>
  );
}
