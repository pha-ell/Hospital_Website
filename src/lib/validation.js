// Functions: plain functions keep validation separate from React components.
export function validateAppointment(form) {
  const errors = {};
  if (form.fullName.trim().length < 3)
    errors.fullName = "Enter your full name (at least 3 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Enter a valid email address.";
  if (!/^\+?\d{7,15}$/.test(form.phone.trim()))
    errors.phone = "Enter 7–15 digits, with an optional leading +.";
  if (!form.departmentId) errors.departmentId = "Choose a department.";
  if (!form.doctorId) errors.doctorId = "Choose a doctor.";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const selected = new Date(`${form.date}T00:00:00`);
  if (!form.date || Number.isNaN(selected.getTime()) || selected < today)
    errors.date = "Choose today or a future date.";
  if (!form.time) errors.time = "Choose a preferred time.";
  if (!form.reason.trim())
    errors.reason = "Tell us briefly what your visit is for.";
  if (form.consent !== true) errors.consent = "Please agree before submitting.";
  return errors;
}
// Object.keys: an empty errors object means every validation rule passed.
export function isFormValid(errors) {
  return Object.keys(errors).length === 0;
}
