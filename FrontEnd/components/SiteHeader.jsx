import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import symbol from "../assets/symbol.svg";

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.8 19c.7-3.4 3-5.2 6.2-5.2s5.5 1.8 6.2 5.2" />
    </svg>
  );
}

export default function SiteHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const user = location.state?.registeredUser;

  function handleLogout() {
    navigate("/login", {
      replace: true,
      state: {
        registeredUser: user,
        registeredCredentials: location.state?.registeredCredentials,
      },
    });
  }

  return (
    <header className="home-header">
      <div className="header-inner">
        <a className="brand" href="/home" aria-label="UniBlog home">
          <img src={symbol} alt="" />
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a className={location.pathname === "/home" ? "active" : ""} href="/home">Home</a>
          <a className={location.pathname === "/notes" ? "active" : ""} href="/notes">Notes</a>
          <a className={location.pathname === "/saved" ? "active" : ""} href="/saved">Saved</a>
          <a className={location.pathname === "/settings" ? "active" : ""} href="/settings">Settings</a>
        </nav>

        <label className="search-box">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles..."
            aria-label="Search articles"
          />
        </label>

        <div className="profile-menu">
          <button
            className="profile-button"
            type="button"
            aria-label="Open profile menu"
            aria-expanded={profileOpen}
            aria-controls="profile-panel"
            onClick={() => setProfileOpen((open) => !open)}
          >
            <UserIcon />
            <span>Profile</span>
            <svg className="chevron" viewBox="0 0 16 16" aria-hidden="true">
              <path d="m4 6 4 4 4-4" />
            </svg>
          </button>
          {profileOpen && (
            <section className="profile-panel" id="profile-panel" aria-label="Profile details">
              <div className="profile-avatar" aria-hidden="true">
                {user?.fullName?.trim()?.charAt(0)?.toUpperCase() || <UserIcon />}
              </div>
              <div className="profile-details">
                <p className="profile-name">{user?.fullName || "Your profile"}</p>
                {user?.email && <p className="profile-email">{user.email}</p>}
              </div>
              <button className="logout-button" type="button" onClick={handleLogout}>
                Log out
              </button>
            </section>
          )}
        </div>
      </div>
    </header>
  );
}
