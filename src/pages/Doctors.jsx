import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import DoctorCard from "../components/DoctorCard";
import SweepButton from "../components/SweepButton";
import { departments } from "../data/departments";
import { doctors } from "../data/doctors";
import { filterDoctors } from "../lib/filters";

export default function Doctors() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const departmentId = searchParams.get("department") || "";
  const filtered = useMemo(
    () => filterDoctors(doctors, { query, departmentId, availableOnly }),
    [query, departmentId, availableOnly],
  );
  function reset() {
    setQuery("");
    setAvailableOnly(false);
    setSearchParams({});
  }
  return (
    <div className="container section page-section">
      <SectionTitle label="OUR PEOPLE" number="01" />
      <div className="page-intro">
        <h1>
          Expert hands.
          <br />
          <span className="text-muted">Human hearts.</span>
        </h1>
        <p>
          Find someone you can feel comfortable with. Get to know our
          specialists and take the next step at your own pace.
        </p>
      </div>
      <div className="filter-bar">
        <div>
          <label htmlFor="doctor-search">Search by name or specialty</label>
          <div className="search-input">
            <Search size={18} />
            <input
              id="doctor-search"
              placeholder="Find your doctor…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
        <div>
          <label htmlFor="department-filter">Department</label>
          <select
            id="department-filter"
            value={departmentId}
            onChange={(event) => {
              const next = new URLSearchParams(searchParams);
              if (event.target.value)
                next.set("department", event.target.value);
              else next.delete("department");
              setSearchParams(next);
            }}
          >
            <option value="">All departments</option>
            {!departments.some((item) => item.id === departmentId) &&
              departmentId && (
                <option value={departmentId}>Unknown department</option>
              )}
            {departments.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(event) => setAvailableOnly(event.target.checked)}
          />
          Accepting patients only
        </label>
      </div>
      <div className="results-heading">
        <p aria-live="polite">
          Showing <strong>{filtered.length}</strong> of {doctors.length} doctors
        </p>
        <button className="text-link" onClick={reset}>
          Reset filters ↗
        </button>
      </div>
      {filtered.length ? (
        <div className="doctor-grid">
          {filtered.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Search size={32} />
          <h2>No doctors found.</h2>
          <p>Try another name or clear your filters to meet our team.</p>
          <SweepButton onClick={reset}>Clear filters</SweepButton>
        </div>
      )}
    </div>
  );
}
