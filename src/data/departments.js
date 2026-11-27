import {
  HeartPulse,
  Baby,
  Brain,
  Bone,
  Flower2,
  Stethoscope,
} from "lucide-react";

// Objects: each department has an id, icon, description, and conditions array.
export const departments = [
  {
    id: "cardiology",
    name: "Cardiology",
    icon: HeartPulse,
    blurb:
      "A healthier heart. A fuller life. Expert attention for your heart and circulation.",
    conditions: ["Heart health", "Blood pressure", "Preventive screening"],
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    icon: Baby,
    blurb:
      "Little milestones, thoughtful care. Growing alongside your family at every stage.",
    conditions: ["Child wellness", "Development", "Immunization"],
  },
  {
    id: "neurology",
    name: "Neurology",
    icon: Brain,
    blurb:
      "Understanding the complex. Bringing clarity and care to your neurological health.",
    conditions: ["Headaches", "Nerve conditions", "Memory concerns"],
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    icon: Bone,
    blurb:
      "Move with confidence. Personalized care to help you get back to what you love.",
    conditions: ["Joint health", "Sports injuries", "Bone care"],
  },
  {
    id: "obgyn",
    name: "Obstetrics & Gynecology",
    icon: Flower2,
    blurb:
      "Care that grows with you. Supporting women through every chapter of life.",
    conditions: ["Women’s health", "Prenatal care", "Wellness visits"],
  },
  {
    id: "internal-medicine",
    name: "Internal Medicine",
    icon: Stethoscope,
    blurb:
      "The whole picture of your health. Considered care for your everyday wellbeing.",
    conditions: ["Adult wellness", "Chronic conditions", "Preventive care"],
  },
];
// Functions and arrays: .find() returns the matching department object.
export function getDepartmentById(id) {
  return departments.find((department) => department.id === id);
}
