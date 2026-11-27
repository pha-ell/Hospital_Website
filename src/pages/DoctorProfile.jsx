import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getDoctorById } from "../data/doctors";
import { getDepartmentById } from "../data/departments";
import { getInitials } from "../lib/filters";
import SweepButton from "../components/SweepButton";
import SectionTitle from "../components/SectionTitle";
import NotFound from "./NotFound";

export default function DoctorProfile() {
  const { id } = useParams();
  const doctor = getDoctorById(id);
  if (!doctor) return <NotFound doctor />;
  return (
    <div className="container section page-section">
      <Link to="/doctors" className="text-link back-link">
        <ArrowLeft size={16} /> Back to our doctors
      </Link>
      <SectionTitle label="YOUR SPECIALIST" number="01" />
      <div className="profile-grid">
        <div
          className={`doctor-portrait profile-portrait portrait-${doctor.id % 3}`}
        >
          <span className="portrait-orbit" />
          <span className="initials">{getInitials(doctor.name)}</span>
          <span className="portrait-caption">ST. RAPHAEL · OUR PEOPLE</span>
        </div>
        <div>
          <span className="eyebrow">
            {getDepartmentById(doctor.departmentId)?.name}
          </span>
          <h1>Dr. {doctor.name}</h1>
          <p className="profile-subtitle">{doctor.title}</p>
          <span
            className={`availability ${doctor.available ? "" : "unavailable"}`}
          >
            {doctor.available
              ? "Accepting new patients"
              : "Currently unavailable"}
          </span>
          <p className="profile-bio">{doctor.bio}</p>
          <dl className="profile-facts">
            <div>
              <dt>Experience</dt>
              <dd>{doctor.experience} years</dd>
            </div>
            <div>
              <dt>Consultation fee</dt>
              <dd>₱{doctor.fee.toLocaleString()}</dd>
            </div>
            <div>
              <dt>Clinic days</dt>
              <dd>{doctor.days.join(", ")}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{doctor.languages.join(", ")}</dd>
            </div>
          </dl>
          {doctor.available ? (
            <SweepButton to={`/appointments?doctor=${doctor.id}`}>
              Book with Dr. {doctor.name}
            </SweepButton>
          ) : (
            <SweepButton to={`/doctors?department=${doctor.departmentId}`}>
              Find an available specialist
            </SweepButton>
          )}
          <p className="small-note">
            Illustrative doctor profile for a course project.
          </p>
        </div>
      </div>
    </div>
  );
}
