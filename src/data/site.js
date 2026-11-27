// Variables: const stores the hospital object and the stats array.
// Objects: related hospital details are grouped into named properties.
export const hospital = {
  name: "St. Raphael Medical Center",
  shortName: "SRMC",
  tagline: "Care that heals. People who listen.",
  blurb:
    "Thoughtful, personal healthcare for every chapter of your life. Bringing expertise and compassion together, since 1998.",
  hotline: "911",
  phone: "+63 912 345 6789",
  email: "straphael@medicalcenter.com",
  address: "Bulacao, Cebu City, Cebu, Philippines",
  hours: "Monday–Saturday, 8:00 AM–6:00 PM",
  established: 1998,
  isAcceptingPatients: true,
};

// Arrays: four objects form a collection we can render with .map().
export const stats = [
  { label: "Years of compassionate care", value: "28" },
  { label: "Specialized departments", value: "06" },
  { label: "Dedicated medical specialists", value: "08" },
  { label: "Commitment to your wellbeing", value: "100%" },
];
export const values = [
  {
    title: "People before everything.",
    body: "We take the time to know your story, listen to your concerns, and make room for your questions.",
  },
  {
    title: "Expertise you can trust.",
    body: "Our specialists work together to bring clarity, considered advice, and a shared approach to your care.",
  },
  {
    title: "Care for the whole you.",
    body: "Your wellbeing is more than a single appointment. We help you feel supported at every step.",
  },
];
export const faqs = [
  {
    q: "How do I request an appointment?",
    a: "Choose a department and doctor on our appointment page, then select your preferred date and time. This course project saves your request on this device only.",
  },
  {
    q: "What should I bring to my first visit?",
    a: "For a real consultation, bring a valid ID, any previous medical records, and a list of medications. No documents are collected on this demonstration site.",
  },
  {
    q: "Can I choose my own specialist?",
    a: "Yes. Explore the doctors directory by specialty, then select an available doctor to prefill your appointment request.",
  },
  {
    q: "Is this a real hospital website?",
    a: "No. St. Raphael Medical Center is a fictional student project. All doctors, testimonials, statistics, and contact details are illustrative. No real appointments are made.",
  },
];
