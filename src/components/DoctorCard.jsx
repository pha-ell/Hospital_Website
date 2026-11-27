import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getInitials } from "../lib/filters";
import { getDepartmentById } from "../data/departments";

export default function DoctorCard({ doctor }) {
  return (
    <article className="doctor-card">
      <Link
        className={`doctor-portrait portrait-${doctor.id % 3}`}
        to={`/doctors/${doctor.id}`}
        aria-label={`View Dr. ${doctor.name}`}
      >
        <span className="portrait-orbit" />
        <span className="initials">{getInitials(doctor.name)}</span>
        <span className="portrait-caption">ST. RAPHAEL · OUR PEOPLE</span>
      </Link>
      <div className="doctor-details">
        <span className="eyebrow">
          {getDepartmentById(doctor.departmentId)?.name}
        </span>
        <Link to={`/doctors/${doctor.id}`} className="doctor-name">
          <h3>Dr. {doctor.name}</h3>
          <ArrowUpRight size={19} />
        </Link>
        <p>{doctor.title}</p>
        <div className="doctor-meta">
          <span>{doctor.experience} years of experience</span>
          <span
            className={`availability ${doctor.available ? "" : "unavailable"}`}
          >
            {doctor.available ? "Accepting patients" : "Currently unavailable"}
          </span>
        </div>
      </div>
    </article>
  );
}
