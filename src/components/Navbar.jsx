import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import SweepButton from "./SweepButton";

export function Logo({ footer = false }) {
  return (
    <Link
      to="/"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="St. Raphael Medical Center home"
    >
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r="21"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M21 12h6v9h9v6h-9v9h-6v-9h-9v-6h9z" fill="currentColor" />
      </svg>
      <span>
        St. Raphael<small>MEDICAL CENTER</small>
      </span>
    </Link>
  );
}
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname, search]);
  const links = [
    ["/", "Home"],
    ["/departments", "Departments"],
    ["/doctors", "Our doctors"],
    ["/about", "About us"],
    ["/contact", "Contact"],
  ];
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("menu-toggle")?.focus();
        }
      }}
    >
      <div className="emergency-strip">
        <div className="container strip-content">
          <span>Here for your health. Every step of the way.</span>
          <a href="tel:911">
            <Phone size={12} /> In an emergency, call <strong>911</strong>
            <span className="strip-arrow">↗</span>
          </a>
        </div>
      </div>
      <div className="container navigation">
        <Logo />
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map(([path, label]) => (
            <NavLink key={path} to={path} end={path === "/"}>
              {label}
            </NavLink>
          ))}
        </nav>
        <SweepButton to="/appointments" className="nav-book">
          Book an appointment
        </SweepButton>
        <button
          id="menu-toggle"
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
          onClick={(event) => {
            if (event.target.closest("a")) setOpen(false);
          }}
        >
          {links.map(([path, label]) => (
            <NavLink key={path} to={path} end={path === "/"}>
              {label}
            </NavLink>
          ))}
          <SweepButton to="/appointments">Book an appointment</SweepButton>
        </nav>
      )}
    </header>
  );
}
