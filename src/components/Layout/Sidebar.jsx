import { useApp } from "../../context/AppContext";
import {
  IconGrid, IconList, IconBarChart,
  IconSun, IconMoon, IconShield, IconX,
} from "../UI/Icons";
import { useToast } from "../UI/Toast";

const NAV_ITEMS = [
  { id: "dashboard",    label: "Overview",     Icon: IconGrid     },
  { id: "transactions", label: "Transactions",  Icon: IconList     },
  { id: "insights",     label: "Insights",      Icon: IconBarChart },
];

export default function Sidebar({ open, onClose }) {
  const { state, dispatch } = useApp();
  const toast = useToast();

  const setSection = (id) => {
    dispatch({ type: "SET_SECTION", payload: id });
    onClose?.();
  };

  const toggleTheme = () => {
    dispatch({ type: "SET_THEME", payload: state.theme === "dark" ? "light" : "dark" });
  };

  const changeRole = (e) => {
    dispatch({ type: "SET_ROLE", payload: e.target.value });
    toast(`Switched to ${e.target.value === "admin" ? "Admin" : "Viewer"} role`, "info");
  };

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}

      <aside className={`sidebar${open ? " open" : ""}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="logo-mark">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer ring */}
              <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeWidth="0.7" opacity="0.3"/>
              {/* Lens ring */}
              <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.1"/>
              {/* Aperture ticks */}
              <g stroke="currentColor" strokeWidth="0.8" opacity="0.6" strokeLinecap="round">
              <line x1="12" y1="4"    x2="12" y2="1"/>
              <line x1="18.93" y1="8"  x2="21.39" y2="6.5"/>
              <line x1="18.93" y1="16" x2="21.39" y2="17.5"/>
              <line x1="12" y1="20"   x2="12" y2="23"/>
              <line x1="5.07" y1="16"  x2="2.61" y2="17.5"/>
              <line x1="5.07" y1="8"   x2="2.61" y2="6.5"/>
              </g>
              {/* Bar chart inside lens */}
              <rect x="6.5"  y="13.5" width="2" height="3.5" rx="0.4" fill="currentColor" opacity="0.7"/>
              <rect x="9.5"  y="11"   width="2" height="6"   rx="0.4" fill="currentColor" opacity="0.7"/>
              <rect x="12.5" y="12.5" width="2" height="4.5" rx="0.4" fill="currentColor" opacity="0.7"/>
              <rect x="15.5" y="8.5"  width="2" height="8.5" rx="0.4" fill="currentColor" opacity="0.7"/>
              {/* Trend line */}
              <polyline
                points="7.5,12.5 10.5,10 13.5,11.5 16.5,7.5"
                stroke="currentColor" strokeWidth="1.1"
                strokeLinecap="round" strokeLinejoin="round"
              />
              {/* Trend dot */}
              <circle cx="16.5" cy="7.5" r="1" fill="currentColor"/>
              {/* Glint arc */}
              <path d="M 18.5,8.25 A 8,8 0 0,1 20,12"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              {/* Center crosshair */}
              <g stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.4">
                <line x1="12" y1="8.5" x2="12" y2="15.5"/>
                <line x1="8.5" y1="12" x2="15.5" y2="12"/>
              </g>
            </svg>
          </div>
          <span className="logo-text">FinLens</span>

          {/* Close on mobile */}
          <button
            className="modal-close"
            onClick={onClose}
            style={{ marginLeft: "auto", display: "none" }}
            aria-label="Close sidebar"
          >
            <IconX size={14} />
          </button>
        </div>

        {/* Nav */}
        <nav className="sidebar-nav">
          <div className="nav-section-label">Menu</div>
          {NAV_ITEMS.map(({ id, label, Icon }) => (
            <button
              key={id}
              className={`nav-item${state.activeSection === id ? " active" : ""}`}
              onClick={() => setSection(id)}
              aria-current={state.activeSection === id ? "page" : undefined}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}

          <div className="nav-section-label" style={{ marginTop: 12 }}>Preferences</div>

          {/* Theme toggle */}
          <button className="nav-item" onClick={toggleTheme}>
            {state.theme === "dark" ? <IconSun size={17} /> : <IconMoon size={17} />}
            {state.theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </nav>

        {/* Footer – role switcher */}
        <div className="sidebar-footer">
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <IconShield size={14} />
            <span style={{ fontSize: "0.72rem", color: "var(--text2)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Role
            </span>
          </div>
          <div className="role-select-wrap">
            <select value={state.role} onChange={changeRole} style={{ width: "100%" }}>
              <option value="admin">⚡ Admin</option>
              <option value="viewer">👁 Viewer</option>
            </select>
          </div>
          <div style={{ marginTop: 10 }}>
            <span className={`pill ${state.role === "admin" ? "pill-green" : "pill-blue"}`}>
              {state.role === "admin" ? "Full Access" : "Read Only"}
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
