export interface Industry {
  slug: string;
  name: string;
  short: string;
  overview: string;
  focus: readonly string[];
  services: readonly string[];
}

export const INDUSTRIES: readonly Industry[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    short: "Safety, fire protection and engineering support for production plants.",
    overview:
      "Manufacturing environments bring together heavy machinery, lifting equipment, electrical distribution and high-occupancy work areas. Our teams support plants with structured safety management, statutory audits, fire protection systems and reliable electrical and mechanical services so operations stay safe, compliant and productive.",
    focus: [
      "Safety program management and EHS systems",
      "Audits of lifting tools, pressure vessels and dangerous machines",
      "Fire detection, suppression and extinguisher systems",
      "Electrical installation, maintenance and power distribution",
    ],
    services: [
      "Safety Solutions",
      "Audits & Inspection",
      "Fire Safety Management",
      "Mechanical Services",
    ],
  },
  {
    slug: "oil-and-gas",
    name: "Oil & Gas",
    short: "Audits, fire safety and inspection for hydrocarbon facilities.",
    overview:
      "Oil and gas facilities demand rigorous hazard control, dependable fire protection and verified equipment integrity. We help refiners, terminals and pipeline operations strengthen safety systems, inspect critical equipment, and prepare teams for emergencies.",
    focus: [
      "Safety audits for pressure vessels and lifting tools",
      "Fire hazard identification and life safety planning",
      "Gas suppression and fire fighting systems",
      "Emergency response planning and workforce training",
    ],
    services: [
      "Safety Solutions",
      "Audits & Inspection",
      "Fire Safety Management",
      "Safety Training & Consultancy",
    ],
  },
  {
    slug: "power-plants",
    name: "Power Plants",
    short: "Safety management, fire protection and engineering for power assets.",
    overview:
      "Power plants operate complex electrical, mechanical and civil systems where downtime and safety risks are closely linked. We support generation facilities with safety program management, fire protection, electrical services and structural stability assessments.",
    focus: [
      "Safety program management and implementation of standards",
      "Fire protection and gas suppression systems",
      "Electrical design, installation and maintenance",
      "Structural stability audits of plant buildings",
    ],
    services: [
      "Safety Solutions",
      "Fire Safety Management",
      "Electrical Works",
      "Audits & Inspection",
    ],
  },
  {
    slug: "solar",
    name: "Solar",
    short: "Electrical and safety support for solar generation and storage.",
    overview:
      "Solar projects combine electrical distribution, mounting structures and remote site operations. We support solar developers and operators with electrical design, power distribution, structural works and safety audits that keep assets reliable and personnel protected.",
    focus: [
      "Electrical design and power distribution solutions",
      "Safety audits and risk assessment",
      "Fire safety planning for electrical assets",
      "Civil and structural engineering support",
    ],
    services: [
      "Electrical Works",
      "Safety Solutions",
      "Civil Works",
      "Audits & Inspection",
    ],
  },
  {
    slug: "metro",
    name: "Metro",
    short: "Fire safety, audits and engineering for metro stations and depots.",
    overview:
      "Metro systems carry high passenger volumes through enclosed stations, tunnels and depots. We help metro authorities and contractors with fire safety management, structural stability checks, inspection of lifting tools and emergency preparedness.",
    focus: [
      "Fire safety management and life safety systems",
      "Structural stability audits of buildings and facilities",
      "Lifting tools and pressure vessel inspections",
      "Electrical and mechanical system support",
    ],
    services: [
      "Fire Safety Management",
      "Audits & Inspection",
      "Electrical Works",
      "Mechanical Services",
    ],
  },
  {
    slug: "railway",
    name: "Railway",
    short: "Safety, civil and electrical services for railway infrastructure.",
    overview:
      "Railway projects span trackside structures, workshops, depots and passenger facilities. We deliver civil works, safety audits, fire safety solutions and electrical services that support safe, dependable railway operations.",
    focus: [
      "Construction management and infrastructure development",
      "Safety audits for workshops and lifting equipment",
      "Fire safety management for stations and depots",
      "Electrical installation and maintenance",
    ],
    services: [
      "Civil Works",
      "Safety Solutions",
      "Fire Safety Management",
      "Electrical Works",
    ],
  },
  {
    slug: "airports",
    name: "Airports",
    short: "Fire safety, life safety and engineering for airport facilities.",
    overview:
      "Airports require coordinated fire safety, electrical reliability and continuous operation across terminals and ancillary buildings. We support airport projects with fire protection systems, electrical works, mechanical services and structural audits.",
    focus: [
      "Fire safety management and life safety systems",
      "Fire detection, alarm and suppression systems",
      "Electrical and mechanical services",
      "Structural stability and safety audits",
    ],
    services: [
      "Fire Safety Management",
      "Electrical Works",
      "Mechanical Services",
      "Audits & Inspection",
    ],
  },
  {
    slug: "warehouses",
    name: "Warehouses",
    short: "Fire protection and safety systems for storage and logistics hubs.",
    overview:
      "Warehouses hold high fire loads and operate around forklifts, racking and material handling equipment. We help logistics operators protect inventory and people through fire safety systems, safety audits and electrical support.",
    focus: [
      "Fire hazard identification and fire fighting systems",
      "Fire detection, alarm and extinguisher systems",
      "Forklift lifting tool and equipment audits",
      "Electrical design and maintenance",
    ],
    services: [
      "Fire Safety Management",
      "Audits & Inspection",
      "Safety Solutions",
      "Electrical Works",
    ],
  },
  {
    slug: "cement",
    name: "Cement",
    short: "Industrial safety and structural audits for cement plants.",
    overview:
      "Cement plants operate heavy rotating equipment, material handling systems and large structures. We support plant teams with safety program management, lifting tool audits, fire safety systems and structural stability assessments.",
    focus: [
      "Safety program management and EHS manuals",
      "Lifting tools, pressure vessels and machine audits",
      "Fire safety and suppression systems",
      "Structural stability of plant buildings",
    ],
    services: [
      "Safety Solutions",
      "Audits & Inspection",
      "Fire Safety Management",
      "Civil Works",
    ],
  },
  {
    slug: "steel",
    name: "Steel",
    short: "Safety, inspection and fire protection for steel plants.",
    overview:
      "Steel plants combine high-temperature processes, cranes, pressure systems and large structural assets. Our safety and inspection services help steel producers identify hazards, verify equipment integrity and strengthen emergency preparedness.",
    focus: [
      "EOT crane and lifting tool inspections",
      "Pressure vessel and dangerous machine audits",
      "Fire protection and suppression systems",
      "EHS systems, training and emergency management",
    ],
    services: [
      "Audits & Inspection",
      "Safety Solutions",
      "Fire Safety Management",
      "Safety Training & Consultancy",
    ],
  },
  {
    slug: "pharma",
    name: "Pharma",
    short: "Fire suppression, safety and engineering for pharma facilities.",
    overview:
      "Pharmaceutical facilities require clean, controlled environments with dependable fire suppression and life safety systems. We provide fire safety management, electrical and mechanical services, and safety audits tailored to plant requirements.",
    focus: [
      "Gas suppression and fire detection systems",
      "Fire extinguishers and passive fire protection",
      "Electrical and HVAC design and installation",
      "Safety audits and statutory compliance support",
    ],
    services: [
      "Fire Safety Management",
      "Electrical Works",
      "Mechanical Services",
      "Audits & Inspection",
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    short: "Life safety and engineering services for hospitals and clinics.",
    overview:
      "Healthcare facilities operate continuously with vulnerable occupants and critical equipment. We help hospitals and clinics maintain fire safety, life safety systems, reliable electrical distribution and safe mechanical services.",
    focus: [
      "Life safety systems and emergency management",
      "Fire detection, alarm and fire fighting systems",
      "Electrical design, installation and maintenance",
      "HVAC and plumbing solutions",
    ],
    services: [
      "Fire Safety Management",
      "Electrical Works",
      "Mechanical Services",
      "Safety Solutions",
    ],
  },
  {
    slug: "mining",
    name: "Mining",
    short: "Workmen safety, audits and fire protection for mining operations.",
    overview:
      "Mining operations face high-risk environments, heavy machinery and strict statutory obligations. We support mining teams with workmen and occupational safety, audit services, fire safety management and training.",
    focus: [
      "Workmen and occupational safety support",
      "Statutory compliance for mines",
      "Lifting tools and equipment audits",
      "Emergency response planning and training",
    ],
    services: [
      "Safety Solutions",
      "Audits & Inspection",
      "Fire Safety Management",
      "Safety Training & Consultancy",
    ],
  },
  {
    slug: "construction",
    name: "Construction",
    short: "Construction management, safety audits and structural engineering.",
    overview:
      "Construction projects demand coordination across design, site execution, safety and quality. We deliver structural design, construction management, site safety solutions and infrastructure works from concept to completion.",
    focus: [
      "Structural design and engineering",
      "Construction management and site supervision",
      "Safety audits and risk assessment",
      "Quality control and structural stability checks",
    ],
    services: [
      "Civil Works",
      "Safety Solutions",
      "Audits & Inspection",
      "Safety Training & Consultancy",
    ],
  },
  {
    slug: "infrastructure",
    name: "Infrastructure",
    short: "Civil, structural and safety solutions for public infrastructure.",
    overview:
      "Infrastructure projects such as roads, hydro works and public facilities require durable engineering and disciplined delivery. We combine structural design, construction management, infrastructure development and safety management under one accountable partner.",
    focus: [
      "Infrastructure development including roads and hydro projects",
      "Structural design and engineering",
      "Construction management and quality control",
      "Safety audits and structural stability assessments",
    ],
    services: [
      "Civil Works",
      "Safety Solutions",
      "Audits & Inspection",
      "Fire Safety Management",
    ],
  },
  {
    slug: "automation",
    name: "Automation",
    short: "Electrical, safety and maintenance support for automated plants.",
    overview:
      "Automated facilities depend on stable power distribution, clean electrical design and reliable mechanical support. We help plants design, install and maintain electrical systems, improve energy efficiency and protect automated assets from fire risks.",
    focus: [
      "Electrical design, installation and maintenance",
      "Power distribution and energy efficiency solutions",
      "Fire suppression for control rooms and panels",
      "Equipment installation and preventive maintenance",
    ],
    services: [
      "Electrical Works",
      "Fire Safety Management",
      "Mechanical Services",
      "Safety Solutions",
    ],
  },
  {
    slug: "coal",
    name: "Coal",
    short: "Safety, fire safety and audits for coal handling operations.",
    overview:
      "Coal handling and coal-based facilities carry fire and occupational safety risks around conveyors, stockpiles and heavy equipment. We support operators with safety audits, fire protection systems, lifting tool inspections and workforce training.",
    focus: [
      "Fire hazard identification and fire fighting systems",
      "Safety audits for lifting tools and machines",
      "EHS systems and implementation of safety standards",
      "Emergency management and training",
    ],
    services: [
      "Fire Safety Management",
      "Safety Solutions",
      "Audits & Inspection",
      "Safety Training & Consultancy",
    ],
  },
] as const;

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((industry) => industry.slug === slug);
}
