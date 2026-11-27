import SectionTitle from "../components/SectionTitle";
import DepartmentCard from "../components/DepartmentCard";
import { departments } from "../data/departments";

export default function Departments() {
  return (
    <div className="container section page-section">
      <SectionTitle label="OUR DEPARTMENTS" number="01" />
      <div className="page-intro">
        <h1>
          The right care.
          <br />
          <span className="text-muted">Right here.</span>
        </h1>
        <p>
          Six specialties. One shared commitment to you. Explore our departments
          and find a specialist who understands your needs.
        </p>
      </div>
      <div className="department-grid">
        {departments.map((department, index) => (
          <DepartmentCard
            key={department.id}
            department={department}
            index={index}
            detailed
          />
        ))}
      </div>
    </div>
  );
}
