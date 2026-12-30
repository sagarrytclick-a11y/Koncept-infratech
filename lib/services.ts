export interface ServiceOffering {
  title: string;
  detail: string;
}

export interface ServiceDetail {
  slug: string;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  intro: string;
  overview: string;
  offerings: readonly ServiceOffering[];
  equipment?: readonly string[];
}

export const SERVICES: readonly ServiceDetail[] = [
  {
    slug: "safety-solutions",
    label: "Safety Solutions",
    description: "Safety consulting, training, audits & equipment",
    image: "https://i.pinimg.com/1200x/fe/08/7c/fe087ca45c56f3e5cad49687ef84d910.jpg",
    imageAlt: "Industrial safety and infrastructure project",
    intro:
      "Scientific and technical safety consulting that helps factories, mines, and infrastructure projects build stronger safety systems and a lasting safety culture.",
    overview:
      "Our safety practice supports organisations end to end — from identifying hazards and assessing risk to implementing EHS systems, training teams, and verifying compliance. We work alongside plant and project teams to turn safety policies into everyday practice on the ground. Through our collaboration with UFS Safety Security Protection, we extend our capability to deliver practical, on-site safety support.",
    offerings: [
      {
        title: "Risk Assessment and Management",
        detail:
          "Structured risk assessments that identify hazards, evaluate exposure, and prioritise practical controls before incidents occur.",
      },
      {
        title: "Safety Program Management",
        detail:
          "Hazard identification, safety culture and safety perception gap analysis with benchmarking, EHS systems and manuals, and implementation of safety standards.",
      },
      {
        title: "Safety Training and Consultancy",
        detail:
          "Hands-on training, toolbox talks, and advisory support that build awareness and capability across workforce and supervision levels.",
      },
      {
        title: "Safety Equipment Supply and Installation",
        detail:
          "Selection, supply, installation, and servicing of safety equipment suited to your facility and risk profile.",
      },
      {
        title: "Emergency Response Planning",
        detail:
          "Emergency preparedness frameworks, response procedures, evacuation planning, drills, and clear role definition for site teams.",
      },
      {
        title: "Workmen and Occupational Safety",
        detail:
          "Occupational safety support covering workmen, contractors, and site operations with practical controls and documentation.",
      },
      {
        title: "Statutory Compliance for Factories and Mines",
        detail:
          "Gap assessments, inspection readiness, and compliance support aligned to applicable safety and occupational health obligations.",
      },
    ],
  },
  {
    slug: "electrical-works",
    label: "Electrical Works",
    description: "Design, installation & power distribution",
    image: "https://i.pinimg.com/736x/e7/b7/f2/e7b7f29327d97faf1b6693b20e5ebd91.jpg",
    imageAlt: "Electrical and infrastructure engineering project",
    intro:
      "Electrical design, installation, and maintenance for industrial and infrastructure facilities — engineered for safety, uptime, and long-term efficiency.",
    overview:
      "Electrical systems are the backbone of industrial and infrastructure operations. We support clients from concept and design through installation, testing, and ongoing maintenance, with a focus on safe distribution, reliable performance, and energy efficiency. Every solution is sized and protected for site-specific load requirements and applicable safety codes.",
    offerings: [
      {
        title: "Electrical Design and Engineering",
        detail:
          "Load studies, system design, layouts, and documentation for new facilities, expansions, and upgrades.",
      },
      {
        title: "Installation and Maintenance of Electrical Systems",
        detail:
          "Installation, commissioning, preventive maintenance, and troubleshooting of electrical systems and equipment.",
      },
      {
        title: "Power Distribution Solutions",
        detail:
          "Properly sized, protected, and documented distribution networks that support uptime and future expansion.",
      },
      {
        title: "Energy Efficiency Solutions",
        detail:
          "Practical improvements to lighting, motors, transformers, and distribution networks that reduce losses and operating costs.",
      },
    ],
  },
  {
    slug: "mechanical-services",
    label: "Mechanical Services",
    description: "HVAC, plumbing, piping & fire protection",
    image: "https://i.pinimg.com/1200x/9c/56/b8/9c56b82e7ca977d6ebee69c37d82d7b9.jpg",
    imageAlt: "Mechanical and public infrastructure project",
    intro:
      "Integrated mechanical systems for industrial, commercial, and infrastructure facilities — designed, installed, and maintained for dependable performance.",
    overview:
      "Our mechanical services cover the systems that keep facilities comfortable, functional, and safe. We design and install HVAC, plumbing, piping, and fire protection systems, and support mechanical equipment through installation, maintenance, and upgrades. Work is coordinated with civil and electrical teams to keep projects on schedule and quality consistent.",
    offerings: [
      {
        title: "HVAC Systems Design and Installation",
        detail:
          "Heating, ventilation, and air conditioning design and installation for efficient, comfortable facility environments.",
      },
      {
        title: "Plumbing and Piping Solutions",
        detail:
          "Reliable water supply, drainage, and process piping systems designed for site requirements and long-term service life.",
      },
      {
        title: "Mechanical Equipment Installation and Maintenance",
        detail:
          "Installation, alignment, preventive maintenance, and servicing of mechanical plant and equipment.",
      },
      {
        title: "Fire Protection Systems",
        detail:
          "Mechanical fire protection infrastructure integrated with detection, alarm, and suppression systems.",
      },
    ],
  },
  {
    slug: "civil-works",
    label: "Civil Works",
    description: "Structures, roads, hydro & infrastructure",
    image: "https://i.pinimg.com/1200x/66/4c/e5/664ce5cb1b31bc86ac60b73b542238ac.jpg",
    imageAlt: "Commercial and civil infrastructure project",
    intro:
      "Structural design, construction management, and infrastructure development — delivered with disciplined engineering and quality control.",
    overview:
      "Civil works form the backbone of national infrastructure and industrial development. We combine structural engineering, construction management, infrastructure development, and restoration services so clients have a single accountable partner from concept to handover. Our teams also support quality control and audits to verify structural stability and workmanship.",
    offerings: [
      {
        title: "Structural Design and Engineering",
        detail:
          "Design and engineering that account for site conditions, material behaviour, loading requirements, and long-term durability.",
      },
      {
        title: "Construction Management",
        detail:
          "Scheduling, coordination, site supervision, and quality oversight from mobilisation through handover.",
      },
      {
        title: "Infrastructure Development",
        detail:
          "Development of roads, hydro projects, and industrial, commercial, and institutional infrastructure.",
      },
      {
        title: "Building Renovation and Restoration",
        detail:
          "Renovation and restoration works that extend asset life, improve safety, and modernise facilities.",
      },
      {
        title: "Quality Control / Audit",
        detail:
          "Inspection and quality verification across materials, workmanship, and structural stability.",
      },
    ],
  },
  {
    slug: "fire-safety-management",
    label: "Fire Safety Management",
    description: "Detection, suppression & emergency planning",
    image: "https://i.pinimg.com/1200x/cc/70/c8/cc70c854246ab3dceb04ff9e9bc11052.jpg",
    imageAlt: "Infrastructure project under construction",
    intro:
      "End-to-end fire safety coverage — from hazard identification and system design to emergency preparedness and life safety.",
    overview:
      "Effective fire safety is never a single product or installation — it is an integrated management system covering prevention, detection, suppression, evacuation, and preparedness. We design, supply, install, and support fire safety systems tailored to your facility's risk profile, and help teams prepare for emergencies with clear procedures and training.",
    offerings: [
      {
        title: "Fire Hazard Identification",
        detail:
          "Systematic site surveys to identify fire risks, ignition sources, and high-risk zones before they become incidents.",
      },
      {
        title: "Fire Detection and Alarm System",
        detail:
          "Design and installation of reliable detection, alarm, and notification systems for early warning and safe evacuation.",
      },
      {
        title: "Fire Fighting System",
        detail:
          "Hydrant networks, sprinklers, pumps, and fire fighting infrastructure engineered to applicable safety standards.",
      },
      {
        title: "Gas Suppression System",
        detail:
          "Clean agent and gas-based suppression solutions for critical rooms, control panels, and sensitive equipment areas.",
      },
      {
        title: "Fire Extinguisher",
        detail:
          "Selection, supply, installation, and maintenance of appropriate extinguishers across every risk category.",
      },
      {
        title: "Emergency Management",
        detail:
          "Emergency response planning, evacuation procedures, drills, and preparedness frameworks for your workforce.",
      },
      {
        title: "Passive Fire Protection",
        detail:
          "Fire-rated doors, compartmentation, and passive protection measures that contain fire and smoke spread.",
      },
      {
        title: "Life Safety System",
        detail:
          "Integrated life safety planning covering egress routes, signage, lighting, and occupant safety systems.",
      },
    ],
  },
  {
    slug: "audits-inspection",
    label: "Audits & Inspection",
    description: "Lifting tools, pressure vessels & structural audits",
    image: "https://i.pinimg.com/736x/bc/3f/ed/bc3fed3761e3fd839d811d84777b44d3.jpg",
    imageAlt: "Infrastructure construction site audit",
    intro:
      "Independent inspection and audit services that verify the safety of critical equipment, lifting arrangements, and structures.",
    overview:
      "Regular inspection helps identify deterioration, overload risks, and hidden concerns before they escalate. Our audit teams use calibrated in-house equipment and practical checklists to provide clear findings, prioritised recommendations, and a roadmap for corrective action. We carry out inspection services for lifts and hoists, lifting tools, pressure vessels, dangerous machines, and structural stability of buildings.",
    offerings: [
      {
        title: "Lift and Hoists",
        detail:
          "Inspection of lifts, hoists, and associated lifting arrangements to verify safe condition and operation.",
      },
      {
        title: "Lifting Tools",
        detail:
          "Inspection of EOT Cranes, Mobile Cranes, Hydras, Forklifts, Wire Rope Slings, D-Shackles, Lifting Beams, Chain Pulley Blocks, Hydraulic Jacks, and more.",
      },
      {
        title: "Pressure Vessels",
        detail:
          "Inspection and condition assessment of pressure vessels and associated safety arrangements.",
      },
      {
        title: "Dangerous Machines",
        detail:
          "Safety inspection of dangerous machines with practical recommendations for risk control and safeguarding.",
      },
      {
        title: "Structural Stability of Buildings",
        detail:
          "Structural stability checks that identify corrosion, overload risks, foundation issues, and other hidden concerns.",
      },
    ],
    equipment: [
      "Leak Tester",
      "Radiography Camera",
      "Visual Detectors",
      "Ultrasonic Flaw Detector",
      "Digital Hardness Tester",
      "Ultrasonic Thickness Gauge",
      "Magnetic Particle Tester",
      "Temperature Recorder",
      "Temperature Control Panel",
    ],
  },
] as const;

export const SERVICE_OPTIONS = SERVICES.map(({ slug, label, description }) => ({
  slug,
  label,
  description,
}));

export const SERVICE_LABELS = SERVICES.map((service) => service.label);

export const FORM_SERVICES = [
  ...SERVICE_LABELS,
  "Safety Training & Consultancy",
  "Other",
] as const;

export type ServiceLabel = (typeof SERVICE_OPTIONS)[number]["label"];

export function getService(slug: string): ServiceDetail | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
