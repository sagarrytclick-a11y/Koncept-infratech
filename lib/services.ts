export const SERVICE_OPTIONS = [
  {
    label: "Safety Solutions",
    description: "Safety consulting, training, audits & equipment",
  },
  {
    label: "Electrical Works",
    description: "Design, installation & power distribution",
  },
  {
    label: "Mechanical Services",
    description: "HVAC, plumbing, piping & fire protection",
  },
  {
    label: "Civil Works",
    description: "Structures, roads, hydro & infrastructure",
  },
  {
    label: "Fire Safety Management",
    description: "Detection, suppression & emergency planning",
  },
  {
    label: "Audits & Inspection",
    description: "Lifting tools, pressure vessels & structural audits",
  },
] as const;

export const SERVICE_LABELS = SERVICE_OPTIONS.map((service) => service.label);

export const FORM_SERVICES = [
  ...SERVICE_LABELS,
  "Safety Training & Consultancy",
  "Other",
] as const;

export type ServiceLabel = (typeof SERVICE_OPTIONS)[number]["label"];
