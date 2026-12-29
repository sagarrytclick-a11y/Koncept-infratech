export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Planning" | "Cost Guide" | "Quality" | "Commercial";
  date: string;
  readTime: string;
  imageSrc: string;
  imageAlt: string;
  content: readonly string[];
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "complete-guide-to-home-construction-cost-in-india",
    title: "Complete Guide to Home Construction Cost in India (2026)",
    excerpt:
      "Understand per-sq.ft. budgets, material grades, foundation allowances, and how a detailed BOQ protects you from cost overruns.",
    category: "Cost Guide",
    date: "December 12, 2026",
    readTime: "6 min read",
    imageSrc: "/project-harini.jpg",
    imageAlt: "Modern two-story duplex home exterior",
    content: [
      "Planning a home budget starts well before excavation. Across major Indian cities, turnkey construction cost typically varies by structural soil conditions, built-up area, architectural complexity, and finishing specifications.",
      "Always request an itemized Bill of Quantities (BOQ) rather than relying on a single lump-sum rate. A proper BOQ lists steel grades, cement brands, plumbing pipe classes, electrical conduit standards, flooring allowances, and window profiles upfront.",
      "Break payments into verified construction milestones—foundation, plinth, slab casting, brickwork, MEP rough-ins, plastering, flooring, and final handover. Tying each disbursement to documented engineering checks keeps both timelines and cash flow transparent.",
      "Setting aside a small contingency buffer (typically 5–8%) for optional design upgrades or municipal utility fees ensures a smooth, stress-free build from groundbreaking to moving day.",
    ],
  },
  {
    slug: "essential-quality-checks-before-slab-casting",
    title: "Essential Quality Checks Before Every Slab Casting",
    excerpt:
      "From rebar spacing and cover blocks to shuttering alignment and concrete slump tests, here is what engineers inspect before pouring.",
    category: "Quality",
    date: "December 4, 2026",
    readTime: "5 min read",
    imageSrc: "/project-office.jpg",
    imageAlt: "Multi-story concrete construction site with tower crane",
    content: [
      "Slab casting is one of the most critical structural milestones in any residential or commercial building. Once concrete sets, hidden defects become expensive to rectify.",
      "Before pouring begins, site engineers verify formwork plumb, prop bracing, and leak-proof joints. Next comes bar-bending schedule verification—checking main steel diameter, stirrup spacing, lap lengths, and crank locations against structural drawings.",
      "Proper cover blocks maintain uniform protection around reinforcement bars, preventing corrosion over decades. Electrical conduits and plumbing sleeves must also be pressure-checked and tied securely so they do not shift during vibration.",
      "Finally, batch quality, water-cement ratio, slump testing, cube sampling, and continuous curing for the recommended duration safeguard compressive strength across the entire floor plate.",
    ],
  },
  {
    slug: "planning-modern-commercial-spaces-for-long-term-roi",
    title: "Planning Modern Commercial Spaces for Long-Term ROI",
    excerpt:
      "Key architectural, MEP, parking, and daylight decisions that improve tenant comfort and operating efficiency in commercial builds.",
    category: "Commercial",
    date: "November 26, 2026",
    readTime: "5 min read",
    imageSrc: "/project-school.jpg",
    imageAlt: "Modern curved glass commercial campus building",
    content: [
      "Successful commercial buildings balance immediate construction budgets with decades of operating performance. Smart orientation, deep shading fins, and high-performance glazing reduce cooling loads while filling interiors with natural light.",
      "Column-free floor plates and standardized service shafts make it dramatically easier to adapt offices, clinics, retail stores, or classrooms as tenant needs evolve over time.",
      "Dedicated fire-safety routing, accessible ramps, stormwater harvesting, EV-ready parking bays, and reliable vertical circulation directly boost occupancy rates and asset resale value.",
      "Working with a single turnkey partner streamlines architectural coordination, statutory approvals, vendor scheduling, and milestone delivery—getting commercial spaces revenue-ready faster.",
    ],
  },
  {
    slug: "turnkey-vs-labour-contract-which-should-you-choose",
    title: "Turnkey vs. Labour Contract: Which Should You Choose?",
    excerpt:
      "Compare accountability, procurement effort, timeline certainty, and hidden risks before selecting your construction model.",
    category: "Planning",
    date: "November 18, 2026",
    readTime: "4 min read",
    imageSrc: "/project-gururaj.jpg",
    imageAlt: "Five-story beige and terracotta commercial building",
    content: [
      "Homeowners building on an independent plot generally choose between a labour-only contract and a turnkey design-and-build contract.",
      "Under a labour-only contract, you personally source cement, steel, sand, aggregates, tiles, fixtures, and subcontractors. While it appears cheaper initially, material wastage, transport delays, and coordination gaps often push total expenses higher.",
      "With a turnkey model, one accountable team manages design, engineering, procurement, site supervision, quality audits, and handover under a fixed specification schedule.",
      "If you value predictable timelines, documented quality checks, and single-point accountability without spending months chasing vendors, turnkey construction is usually the stronger choice.",
    ],
  },
  {
    slug: "modern-interior-design-trends-2027",
    title: "Modern Interior Design Trends for 2027",
    excerpt:
      "Discover the latest color palettes, materials, and layout innovations reshaping home interiors this year.",
    category: "Planning",
    date: "January 15, 2027",
    readTime: "5 min read",
    imageSrc: "https://i.pinimg.com/736x/49/53/81/495381d0a41226f6541977ccb6e97482.jpg",
    imageAlt: "Sunlit living room with modern furniture",
    content: [
      "Stepping into our new home felt surreal",
      "The fresh spaces combine functionality with aesthetic appeal, creating environments that inspire daily life.",
    ],
  },
  {
    slug: "cost-savings-transparent-procurement",
    title: "Cost Savings Through Transparent Procurement",
    excerpt:
      "How detailed BOQs and vendor comparisons reduce unexpected expenses during construction.",
    category: "Cost Guide",
    date: "January 8, 2027",
    readTime: "4 min read",
    imageSrc: "https://i.pinimg.com/736x/0c/03/9c/0c039cbac7cd317d64ebc5caf5af8496.jpg",
    imageAlt: "Spreadsheet with cost breakdowns and line items",
    content: [
      "They were upfront about every cost",
      "Transparent pricing and milestone-based payments prevent budget surprises and build trust between clients and builders.",
    ],
  }
] as const;

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
