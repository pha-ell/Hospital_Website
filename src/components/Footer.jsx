import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Navbar";
import { hospital } from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <Logo footer />
            <p>
              Care that heals.
              <br />
              People who listen.
            </p>
            <span className="footer-note">
              A little more human. A lot more care.
            </span>
          </div>
          <div>
            <h3>Find your way</h3>
            <Link to="/departments">Our departments</Link>
            <Link to="/doctors">Meet our doctors</Link>
            <Link to="/appointments">
              Request an appointment <ArrowUpRight size={14} />
            </Link>
          </div>
          <div>
            <h3>Get to know us</h3>
            <Link to="/about">Our story</Link>
            <Link to="/contact">Contact & location</Link>
            <span>Established {hospital.established}</span>
          </div>
          <div>
            <h3>We’re here for you</h3>
            <span>{hospital.address}</span>
            <span>{hospital.phone}</span>
            <span>{hospital.hours}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} St. Raphael Medical Center</span>
          <span>Course project — not a real hospital.</span>
        </div>
      </div>
    </footer>
  );
}
