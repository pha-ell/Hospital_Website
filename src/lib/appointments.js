const storageKey = "srmc_appointments";
// Functions and try/catch: missing, invalid, or unavailable storage is handled safely.
export function loadAppointments() {
  try {
    const appointments = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(appointments)
      ? appointments.filter(
          (item) => item && typeof item === "object" && item.id && item.date,
        )
      : [];
  } catch {
    return [];
  }
}
export function saveAppointment(appointment) {
  const updated = [
    {
      ...appointment,
      id: Date.now(),
      bookedAt: new Date().toISOString(),
      status: "Pending confirmation",
    },
    ...loadAppointments(),
  ];
  localStorage.setItem(storageKey, JSON.stringify(updated));
  return updated;
}
