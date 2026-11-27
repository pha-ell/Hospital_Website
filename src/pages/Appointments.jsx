import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CalendarDays, Clock3, ShieldCheck } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import SweepButton from "../components/SweepButton";
import Modal from "../components/Modal";
import { departments } from "../data/departments";
import { doctors, getDoctorById } from "../data/doctors";
import { validateAppointment, isFormValid } from "../lib/validation";
import { loadAppointments, saveAppointment } from "../lib/appointments";

const emptyForm = {
  fullName: "",
  email: "",
  phone: "",
  departmentId: "",
  doctorId: "",
  date: "",
  time: "",
  reason: "",
  consent: false,
};

export default function Appointments() {
  const [params] = useSearchParams();
  // Lazy state initialization reads the query string only on the first render.
  const [form, setForm] = useState(() => {
    const doctor = getDoctorById(params.get("doctor"));
    return {
      ...emptyForm,
      doctorId: doctor?.available ? String(doctor.id) : "",
      departmentId: doctor?.departmentId || "",
    };
  });
  const [errors, setErrors] = useState({});
  const [requests, setRequests] = useState(loadAppointments);
  const [busy, setBusy] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [storageError, setStorageError] = useState("");
  const selectedDoctors = doctors.filter(
    (doctor) => doctor.departmentId === form.departmentId,
  );
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  function change(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "departmentId" ? { doctorId: "" } : {}),
    }));
  }
  function inputProps(name) {
    return {
      id: name,
      name,
      value: form[name],
      onChange: change,
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
    };
  }
  function errorFor(name) {
    return (
      errors[name] && (
        <span className="field-error" id={`${name}-error`}>
          {errors[name]}
        </span>
      )
    );
  }

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const nextErrors = validateAppointment(form);
    const doctor = getDoctorById(form.doctorId);
    if (
      form.doctorId &&
      (!doctor?.available || doctor.departmentId !== form.departmentId)
    )
      nextErrors.doctorId = "Choose an available doctor in this department.";
    setErrors(nextErrors);
    setStorageError("");
    if (!isFormValid(nextErrors)) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }
    setBusy(true);
    await new Promise((resolve) => setTimeout(resolve, 650));
    try {
      const updated = saveAppointment(form);
      setRequests(updated);
      setConfirmation(updated[0]);
      setForm({ ...emptyForm });
      setErrors({});
    } catch {
      setStorageError(
        "Your request could not be saved. Enable browser storage or free some space, then try again. Your form has been kept.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container section page-section">
      <SectionTitle label="LET’S TAKE THE FIRST STEP" number="01" />
      <div className="page-intro">
        <h1>
          A little time.
          <br />
          <span className="text-muted">A lot of care.</span>
        </h1>
        <p>
          Tell us what you need, and choose a time that works for you. Your
          wellbeing starts with a conversation.
        </p>
      </div>
      <div className="booking-grid">
        <form className="form-card" noValidate onSubmit={submit}>
          <div className="form-heading">
            <span className="eyebrow">01 / ABOUT YOU</span>
            <h3>Your details</h3>
            <p>This is a local demonstration. Please use fictional details.</p>
          </div>
          <fieldset disabled={busy}>
            <div className="form-grid">
              <div className="field full">
                <label htmlFor="fullName">Full name</label>
                <input
                  {...inputProps("fullName")}
                  autoComplete="name"
                  placeholder="e.g. Alex Santos"
                />
                {errorFor("fullName")}
              </div>
              <div className="field">
                <label htmlFor="email">Email address</label>
                <input
                  {...inputProps("email")}
                  type="email"
                  autoComplete="email"
                  placeholder="alex@example.com"
                />
                {errorFor("email")}
              </div>
              <div className="field">
                <label htmlFor="phone">Phone number</label>
                <input
                  {...inputProps("phone")}
                  type="tel"
                  autoComplete="tel"
                  placeholder="09171234567"
                />
                {errorFor("phone")}
              </div>
            </div>
            <div className="form-heading divided">
              <span className="eyebrow">02 / YOUR VISIT</span>
              <h3>Find a time for your health</h3>
            </div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="departmentId">Department</label>
                <select {...inputProps("departmentId")}>
                  <option value="">Choose a department</option>
                  {departments.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                {errorFor("departmentId")}
              </div>
              <div className="field">
                <label htmlFor="doctorId">Preferred doctor</label>
                <select
                  {...inputProps("doctorId")}
                  disabled={!form.departmentId || busy}
                >
                  <option value="">
                    {form.departmentId
                      ? "Choose a doctor"
                      : "Choose a department first"}
                  </option>
                  {selectedDoctors.map((doctor) => (
                    <option
                      key={doctor.id}
                      value={doctor.id}
                      disabled={!doctor.available}
                    >
                      Dr. {doctor.name}
                      {!doctor.available ? " (unavailable)" : ""}
                    </option>
                  ))}
                </select>
                {errorFor("doctorId")}
              </div>
              <div className="field">
                <label htmlFor="date">Preferred date</label>
                <input {...inputProps("date")} type="date" min={today} />
                {errorFor("date")}
              </div>
              <div className="field">
                <label htmlFor="time">Preferred time</label>
                <select {...inputProps("time")}>
                  <option value="">Choose a time</option>
                  {[
                    "08:00 AM",
                    "09:00 AM",
                    "10:00 AM",
                    "11:00 AM",
                    "01:00 PM",
                    "02:00 PM",
                    "03:00 PM",
                    "04:00 PM",
                  ].map((time) => (
                    <option key={time}>{time}</option>
                  ))}
                </select>
                {errorFor("time")}
              </div>
              <div className="field full">
                <label htmlFor="reason">Reason for your visit</label>
                <textarea
                  {...inputProps("reason")}
                  rows="3"
                  placeholder="A brief description is all we need…"
                />
                {errorFor("reason")}
              </div>
            </div>
            <div className="consent-field">
              <label className="checkbox-label" htmlFor="consent">
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  checked={form.consent}
                  onChange={change}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={
                    errors.consent ? "consent-error" : undefined
                  }
                />
                I agree to save this demonstration request in this browser. I
                understand this is not a real appointment.
              </label>
              {errorFor("consent")}
            </div>
            {storageError && (
              <p role="alert" className="storage-error">
                {storageError}
              </p>
            )}
            <SweepButton
              id="appointment-submit"
              type="submit"
              disabled={busy}
              aria-busy={busy}
            >
              {busy ? "Saving your request…" : "Request an appointment"}
            </SweepButton>
          </fieldset>
          <p className="small-note">
            Preferred dates and times are requests, not confirmed bookings.
          </p>
        </form>
        <aside>
          <div className="booking-note">
            <ShieldCheck size={30} strokeWidth={1.2} />
            <h3>You’re in good hands.</h3>
            <p>A thoughtful first step toward feeling better.</p>
            <div>
              <Clock3 size={17} />
              <span>
                Monday–Saturday
                <br />
                8:00 AM–6:00 PM
              </span>
            </div>
            <p className="small-note">
              Course demonstration only. Requests stay on this device and are
              not sent to a hospital.
            </p>
          </div>
          <div className="saved-requests">
            <h3>
              Your saved requests <span>{requests.length}</span>
            </h3>
            {requests.length === 0 ? (
              <div className="saved-empty">
                <CalendarDays size={27} strokeWidth={1.2} />
                <p>
                  A fresh start.
                  <br />
                  Your requests will appear here.
                </p>
              </div>
            ) : (
              requests.map((request) => (
                <article key={request.id}>
                  <span className="eyebrow">{request.status}</span>
                  <h4>
                    Dr.{" "}
                    {getDoctorById(request.doctorId)?.name ||
                      "Selected specialist"}
                  </h4>
                  <p>
                    {request.date} · {request.time}
                  </p>
                  <small>Request #{request.id}</small>
                </article>
              ))
            )}
          </div>
        </aside>
      </div>
      {confirmation && (
        <Modal
          title="Your request is saved."
          onClose={() => setConfirmation(null)}
        >
          <p>
            Thank you, {confirmation.fullName}. Your request with Dr.{" "}
            {getDoctorById(confirmation.doctorId)?.name} for {confirmation.date}{" "}
            at {confirmation.time} is pending confirmation.
          </p>
          <p className="small-note">
            This demonstration is saved on this device only. No real appointment
            has been made.
          </p>
          <SweepButton onClick={() => setConfirmation(null)}>
            All done
          </SweepButton>
        </Modal>
      )}
    </div>
  );
}
