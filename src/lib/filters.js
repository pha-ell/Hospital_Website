// Functions, destructuring, and default parameters: callers may omit filters.
export function filterDoctors(
  doctors,
  { query = "", departmentId = "", availableOnly = false } = {},
) {
  const search = query.trim().toLowerCase();
  // Arrays: .filter() combines all three conditions without changing the data.
  return doctors.filter(
    (doctor) =>
      (doctor.name.toLowerCase().includes(search) ||
        doctor.title.toLowerCase().includes(search)) &&
      (!departmentId || doctor.departmentId === departmentId) &&
      (!availableOnly || doctor.available),
  );
}
// Functions and arrays: .map() transforms words; .join() combines initials.
export function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}
