export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Safety" | "Fire Safety" | "Electrical" | "Civil Works";
  date: string;
  readTime: string;
  imageSrc: string;
  imageAlt: string;
  content: readonly string[];
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "how-regular-safety-audits-protect-workforce-and-operations",
    title: "How Regular Safety Audits Protect Your Workforce and Operations",
    excerpt:
      "From lifting tools and pressure vessels to structural stability, regular inspections catch hazards before they become incidents.",
    category: "Safety",
    date: "December 22, 2026",
    readTime: "5 min read",
    imageSrc: "https://i.pinimg.com/736x/43/7a/ca/437acac37e2177c9bfe01eaac83b7a82.jpg",
    imageAlt: "Safety inspector reviewing an electrical control panel with a checklist",
    content: [
      "Industrial and infrastructure operations depend on equipment that works safely every single day. Routine safety audits create a structured way to verify that machinery, lifting arrangements, and structures remain fit for purpose.",
      "A professional audit covers lifts and hoists, lifting tools such as EOT cranes, mobile cranes, hydras, forklifts, wire rope slings, D-shackles, lifting beams, chain pulley blocks, and hydraulic jacks, along with pressure vessels and dangerous machines.",
      "Structural stability checks of buildings and facilities are equally important. Documented inspections help identify corrosion, overload risks, foundation issues, and other hidden concerns before they escalate.",
      "At Koncept Infratech, our audit teams use calibrated inspection equipment and practical checklists to give you clear findings, prioritised recommendations, and a roadmap for corrective action.",
    ],
  },
  {
    slug: "fire-safety-management-complete-scope-for-industrial-facilities",
    title: "Fire Safety Management: A Complete Scope for Industrial Facilities",
    excerpt:
      "Detection, suppression, extinguishers, passive protection, and emergency planning work together to protect people and assets.",
    category: "Fire Safety",
    date: "December 15, 2026",
    readTime: "5 min read",
    imageSrc: "https://i.pinimg.com/736x/8a/f7/75/8af775eb1207b19e4dabc03fa63abe92.jpg",
    imageAlt: "Fire extinguishers and hose reel in an industrial facility",
    content: [
      "Effective fire safety is never a single product or installation — it is an integrated management system covering prevention, detection, suppression, evacuation, and preparedness.",
      "The scope begins with fire hazard identification and life safety planning, followed by fire detection and alarm systems that provide early warning and clear evacuation direction.",
      "Active protection includes fire fighting systems, gas suppression systems for critical areas, and properly selected fire extinguishers maintained across the facility. Passive fire protection contains smoke and fire spread through compartmentation and fire-rated construction.",
      "Finally, emergency management brings the system together through response procedures, training, drills, and clear responsibilities so your team knows exactly what to do when every second counts.",
    ],
  },
  {
    slug: "electrical-safety-and-energy-efficiency-in-industrial-facilities",
    title: "Electrical Safety & Energy Efficiency in Industrial Facilities",
    excerpt:
      "Reliable power distribution, proper installation, and energy-efficient design reduce downtime, risk, and operating costs.",
    category: "Electrical",
    date: "December 8, 2026",
    readTime: "4 min read",
    imageSrc: "https://i.pinimg.com/736x/cf/61/fa/cf61fa391e6b15c004601aef1ed09a6e.jpg",
    imageAlt: "Industrial electrical control panel with instrumentation",
    content: [
      "Electrical systems are the backbone of industrial and infrastructure operations. A well-engineered installation supports uptime, protects personnel, and creates a foundation for future expansion.",
      "From electrical design and engineering to installation and maintenance, every stage should follow applicable safety codes and site-specific load requirements. Power distribution solutions must be properly sized, protected, and documented.",
      "Energy efficiency is another important dimension. Thoughtful design of lighting, motors, transformers, and distribution networks can reduce losses and lower long-term operating costs without compromising reliability.",
      "Regular maintenance and inspection help identify loose connections, overheating, insulation deterioration, and other issues early — preventing unexpected failures and electrical hazards.",
    ],
  },
  {
    slug: "role-of-civil-works-in-roads-and-hydro-infrastructure",
    title: "Building Safer Roads & Hydro Infrastructure: The Role of Civil Works",
    excerpt:
      "Structural design, construction management, and infrastructure development come together to deliver durable public assets.",
    category: "Civil Works",
    date: "December 1, 2026",
    readTime: "5 min read",
    imageSrc: "https://i.pinimg.com/736x/1b/2b/74/1b2b7467be1f63125796f2bf807e4f41.jpg",
    imageAlt: "Bridge construction project over water at sunrise",
    content: [
      "Civil works form the backbone of national infrastructure — from roads and transport corridors to hydro power projects and public facilities. Every asset depends on sound structural design and disciplined execution.",
      "Structural design and engineering must account for site conditions, material behaviour, loading requirements, and long-term durability. Clear drawings and specifications help avoid costly rework during construction.",
      "Construction management keeps schedules, quality, and safety aligned on site. Coordinating contractors, materials, inspections, and statutory clearances ensures projects progress smoothly from mobilisation to handover.",
      "Beyond new builds, renovation and restoration of existing buildings and structures extend asset life and improve safety. A single accountable partner across design, construction, and quality control makes delivery more predictable.",
    ],
  },
  {
    slug: "ehs-systems-and-safety-culture-building-a-zero-harm-workplace",
    title: "EHS Systems & Safety Culture: Building a Zero-Harm Workplace",
    excerpt:
      "Strong EHS manuals, safety perception gap analysis, and hands-on training turn safety policies into everyday practice.",
    category: "Safety",
    date: "November 24, 2026",
    readTime: "5 min read",
    imageSrc: "https://i.pinimg.com/736x/d8/4d/7b/d84d7bddc12be869aa551cc74399fc57.jpg",
    imageAlt: "Industrial team wearing personal protective equipment at a job site",
    content: [
      "Safety policies only deliver results when they are understood and practised by every person on site. Building a strong safety culture requires both robust systems and genuine workforce engagement.",
      "An EHS system and manual provide the framework — roles, responsibilities, procedures, reporting, and emergency protocols. But implementation is where real change happens.",
      "Safety culture and safety perception gap analysis help leaders understand how employees actually experience safety on the ground. Benchmarking against good practices reveals where awareness, supervision, or communication needs strengthening.",
      "Regular training, toolbox talks, hazard identification exercises, and visible leadership commitment turn safety standards into daily habits — reducing incidents and building a more resilient organisation.",
    ],
  },
  {
    slug: "statutory-compliance-for-factories-and-mines-what-employers-should-know",
    title: "Statutory Compliance for Factories and Mines: What Employers Should Know",
    excerpt:
      "Understanding workmen and occupational safety obligations helps organisations stay compliant and protect their people.",
    category: "Safety",
    date: "November 17, 2026",
    readTime: "4 min read",
    imageSrc: "https://i.pinimg.com/736x/36/54/3a/36543a1fc9739b31c8eab3f9a4ca7237.jpg",
    imageAlt: "Safety audit team reviewing compliance documents on site",
    content: [
      "Factories and mines operate under a range of statutory safety and occupational health requirements. Staying compliant is both a legal obligation and a practical way to reduce operational risk.",
      "Compliance begins with understanding which rules apply to your operations, equipment, and workforce. Documentation, inspections, training records, and emergency preparedness are common areas that require ongoing attention.",
      "Independent safety audits and gap assessments help identify where systems and practices fall short of requirements. Clear, prioritised action plans make it easier to close gaps before inspections or incidents occur.",
      "Koncept Infratech supports organisations with workmen and occupational safety, statutory compliance for factories and mines, and audit and training services — helping teams build safer, inspection-ready operations.",
    ],
  },
] as const;

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
