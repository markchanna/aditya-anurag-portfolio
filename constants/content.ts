import type {
  CaseStudy,
  EducationItem,
  Experience,
  Metric,
  NavItem,
  Principle,
  SkillCategory,
  TimelineEntry,
} from "@/types";

export const SITE = {
  name: "Aditya Anurag Bhyravajhula",
  short: "Aditya",
  initials: "A",
  role: "Product Strategy · Investment · Operations",
  location: "Dubai, UAE",
  email: "adityaanurag1997@gmail.com",
  phone: "+971 56 839 8071",
  whatsapp: "https://wa.me/971568398071",
  linkedin: "https://www.linkedin.com/in/aditya-anurag-092ab7147/",
  url: "https://adityabhyravajhula.com",
  tagline:
    "MBA Candidate · Product Strategy · Real Estate Investment · Operations Excellence",
};

export const NAV: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Impact", href: "#impact" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const HERO_METRICS: Metric[] = [
  { value: "4+", label: "Industries" },
  { value: "5+", label: "Years Experience" },
  { value: "$100K+", label: "Operational Savings" },
  { value: "20%+", label: "Process Improvement" },
];

export const IMPACT_METRICS: Metric[] = [
  { value: "₹2 Cr", label: "Cost Savings Delivered", detail: "Tata Boeing Aerospace · Lean program" },
  { value: "$100K", label: "Supply Chain Savings", detail: "Accenture · Strategic sourcing" },
  { value: "40%", label: "Efficiency Increase", detail: "Production line optimization" },
  { value: "20%", label: "Logistics Improvement", detail: "Vendor + route consolidation" },
  { value: "15%", label: "Performance Growth", detail: "Project delivery KPIs" },
  { value: "20%", label: "Workflow Optimization", detail: "Cross-functional ops cadence" },
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Big Education",
    role: "Product Management Intern",
    period: "Mar 2026 – May 2026",
    location: "Remote",
    focus: ["Market Research", "Product Strategy", "Pricing", "GTM", "Segmentation"],
    achievements: [
      "Ran competitor benchmarking across the EdTech category",
      "Synthesised product–market fit insights from 40+ user signals",
      "Built a pricing framework spanning three customer tiers",
      "Authored the go-to-market plan for the next product release",
    ],
    logo: "/logos/big-education.jpeg",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "EdTech learning collaboration",
  },
  {
    company: "Moti Associate Properties",
    role: "Property Consultant Intern",
    period: "Jan 2026 – May 2026",
    location: "Dubai, UAE",
    focus: ["Investment Advisory", "Market Research", "Portfolio Strategy"],
    achievements: [
      "Evaluated Dubai prime + emerging property submarkets",
      "Modelled ROI scenarios across rental, capital and hybrid plays",
      "Mapped opportunities to investor risk and horizon profiles",
      "Aligned client portfolios to long-term wealth objectives",
    ],
    logo: "/logos/moti.png",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Dubai skyline at sunset",
  },
  {
    company: "Accenture",
    role: "Operations & Sourcing Specialist",
    period: "Feb 2024 – Sep 2025",
    location: "India",
    focus: ["Supply Chain", "Manufacturing Ops", "Strategic Sourcing"],
    achievements: [
      "Delivered $100K in annualised savings through sourcing strategy",
      "Led a cross-functional pod across procurement and logistics",
      "Optimised inbound and outbound logistics by 20%",
      "Stood up production analytics for daily performance review",
    ],
    domain: "accenture.com",
    logo: "/logos/accenture.png",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Logistics and supply chain operations",
  },
  {
    company: "Tata Boeing Aerospace",
    role: "Production & Operations Engineer",
    period: "Aug 2021 – Feb 2024",
    location: "Hyderabad, India",
    focus: ["Lean Manufacturing", "Cost Reduction", "Process Improvement"],
    achievements: [
      "Unlocked ₹2 Cr in cost savings through lean initiatives",
      "Rebuilt inventory policy across critical aerospace components",
      "Raised OEE through downtime and changeover engineering",
      "Sequenced production schedules for AH-64 fuselage delivery",
    ],
    domain: "boeing.com",
    logo: "/logos/tata-boeing.jpeg",
    image:
      "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Boeing aerospace aircraft",
  },
];

export const TIMELINE: TimelineEntry[] = [
  { year: "2015", title: "Bachelor's Begins", detail: "Aeronautical Engineering, JNTU Hyderabad" },
  { year: "2019", title: "MSc Aeronautics", detail: "University of Manchester" },
  { year: "2019", title: "Tata Boeing Aerospace", detail: "Production & Operations Engineer" },
  { year: "2022", title: "Accenture", detail: "Operations & Sourcing Specialist" },
  { year: "2024", title: "Hult MBA", detail: "Dubai · Strategy & Entrepreneurship" },
  { year: "2026", title: "Big Education", detail: "Product Management Intern" },
  { year: "2026", title: "Moti Properties", detail: "Real Estate Investment Advisory" },
  { year: "2026", title: "MBA Conferred", detail: "Hult International Business School" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Product",
    skills: [
      { name: "Product Management", description: "Discovery → delivery across the lifecycle." },
      { name: "Market Research", description: "Primary and secondary research synthesis." },
      { name: "Positioning", description: "Sharp narrative and category framing." },
      { name: "GTM Strategy", description: "Launch sequencing for measurable traction." },
      { name: "Pricing", description: "Value-based and tiered monetisation models." },
      { name: "Segmentation", description: "JTBD-driven customer cohorting." },
    ],
  },
  {
    name: "Strategy",
    skills: [
      { name: "Business Strategy", description: "Where to play, how to win." },
      { name: "Investment Analysis", description: "Real estate, market, and venture lenses." },
      { name: "Consulting", description: "Structured problem solving on the page." },
      { name: "Stakeholders", description: "Executive comms and alignment." },
    ],
  },
  {
    name: "Operations",
    skills: [
      { name: "Lean Manufacturing", description: "Waste removal across the value stream." },
      { name: "Supply Chain", description: "Sourcing, inbound, and distribution design." },
      { name: "Inventory", description: "Policy, MOQ, and working capital control." },
      { name: "Process Optimisation", description: "Cycle time and throughput engineering." },
      { name: "Production Planning", description: "S&OP and master scheduling cadence." },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Power BI", description: "Operational and commercial dashboards." },
      { name: "Excel", description: "Modelling, scenarios, and decision frames." },
      { name: "MS Project", description: "Critical path and milestone control." },
      { name: "CATIA", description: "Aerospace component design context." },
      { name: "Data Analysis", description: "From raw data to executive decision." },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "edtech-pricing-gtm",
    title: "Pricing & GTM for an EdTech Launch",
    client: "Big Education",
    category: "Product Strategy",
    year: "2026",
    role: "Product Management Intern",
    duration: "Mar 2026 – May 2026",
    location: "Remote · India",
    overview:
      "Big Education was preparing a new offering into a crowded EdTech segment where price was a battleground and differentiation was thin. I led the pricing architecture and the go-to-market motion — translating competitor data, customer signals and JTBD insights into a defensible commercial design.",
    challenge:
      "A new EdTech offering needed a defensible price architecture and a focused launch motion in a crowded segment where users were saturated with free alternatives and competitor pricing was opaque.",
    approach:
      "Synthesised competitor pricing, willingness-to-pay signals, and segmentation to design a three-tier framework, then sequenced a phased GTM by channel — tested against real user signals before any spend was committed.",
    steps: [
      {
        title: "Market & Competitor Teardown",
        body: "Audited 20+ competitors across pricing, positioning, feature depth, and onboarding to map the white space and identify weak commercial seams to exploit.",
      },
      {
        title: "Customer Segmentation by JTBD",
        body: "Clustered users into three jobs-to-be-done cohorts. Validated cohorts against funnel signals so segmentation was usable for marketing — not just slide-decks.",
      },
      {
        title: "Pricing Architecture",
        body: "Designed a three-tier value ladder anchored to willingness-to-pay, with annual / monthly options and a clear upgrade path between tiers.",
      },
      {
        title: "Channel-Sequenced GTM",
        body: "Built a phased launch plan sequenced by channel readiness — organic, paid, partnerships — with leading indicators for each before scaling spend.",
      },
    ],
    outcome:
      "The pricing framework and launch sequence were adopted into the product's commercial roadmap. Positioning was tested with users before launch — sharpening narrative and reducing the risk of an expensive miss at the top of the funnel.",
    impact: [
      "Three-tier pricing aligned to JTBD",
      "Channel-by-channel launch plan",
      "Positioning narrative tested with users",
    ],
    metrics: [
      { value: "3", label: "Pricing Tiers Designed" },
      { value: "20+", label: "Competitors Benchmarked" },
      { value: "4", label: "GTM Channels Sequenced" },
    ],
    reflection:
      "The lesson: pricing is a strategy artefact, not a finance one. Anchor the tiers to the jobs the customer is trying to do — the rest follows.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Education and product collaboration",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80",
        alt: "Whiteboard product strategy session",
      },
      {
        src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
        alt: "Data analysis for go-to-market planning",
      },
      {
        src: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=1200&q=80",
        alt: "EdTech learning interface",
      },
    ],
  },
  {
    slug: "uae-real-estate-investment",
    title: "UAE Real Estate Investment Strategy",
    client: "Moti Associate Properties",
    category: "Investment Advisory",
    year: "2026",
    role: "Property Consultant Intern",
    duration: "Jan 2026 – May 2026",
    location: "Dubai, UAE",
    overview:
      "Working with HNW investors looking at Dubai property, I built a submarket-level ROI model and translated it into risk-tiered recommendations that mapped directly to each investor's horizon and conviction.",
    challenge:
      "High-net-worth investors needed clarity on Dubai submarkets and risk-adjusted entry points across rental and capital plays. The market was hot, narratives were everywhere, but defensible numbers were scarce.",
    approach:
      "Modelled ROI across communities, layered macro and demand signals, and mapped opportunities to investor risk and horizon profiles — so every recommendation came with a number, a thesis, and an exit.",
    steps: [
      {
        title: "Submarket Mapping",
        body: "Built a community-by-community view of Dubai prime and emerging submarkets — capital appreciation, rental yield, occupancy, time-on-market.",
      },
      {
        title: "ROI Modelling",
        body: "Layered rental, capital and hybrid scenarios with sensitivity analysis around financing, vacancy and exit timing.",
      },
      {
        title: "Risk Tiering",
        body: "Classified opportunities by risk band — defensive yield, balanced, growth — so each investor could match capital to their profile.",
      },
      {
        title: "Investor Alignment",
        body: "Translated the model into one-page memos per investor — thesis, target community, expected return, and exit triggers.",
      },
    ],
    outcome:
      "Investors moved with sharper conviction. Recommendations were rooted in a model, not vibes — and the framework became reusable as a standard tool inside the advisory practice.",
    impact: [
      "Submarket-level ROI model",
      "Risk-tiered portfolio recommendations",
      "Sharper client conviction on entry",
    ],
    metrics: [
      { value: "12", label: "Submarkets Modelled" },
      { value: "3", label: "Risk Tiers Defined" },
      { value: "100%", label: "Memos Personalised" },
    ],
    reflection:
      "Real estate looks emotional from the outside. Behind every confident recommendation should be a model you'd defend in front of a hostile committee.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dubai skyline at sunset",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=1200&q=80",
        alt: "Dubai luxury residential tower",
      },
      {
        src: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80",
        alt: "Dubai marina at dusk",
      },
      {
        src: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1200&q=80",
        alt: "Investment portfolio analysis",
      },
    ],
  },
  {
    slug: "accenture-sourcing-supply-chain",
    title: "Strategic Sourcing & Supply Chain Optimisation",
    client: "Accenture",
    category: "Operations",
    year: "2024",
    role: "Operations & Sourcing Specialist",
    duration: "Feb 2024 – Sep 2025",
    location: "India",
    overview:
      "Procurement spend was fragmented and logistics was bleeding margin. I led a cross-functional sourcing programme — consolidated vendors, redesigned routes, and put a weekly analytics cadence in place that made cost visible to the people who could move it.",
    challenge:
      "Procurement spend was fragmented across categories, vendors were duplicating, and logistics costs were eroding margin. The numbers were known — but no one could act on them in time.",
    approach:
      "Consolidated vendors, renegotiated terms, redesigned routes, and stood up weekly performance reviews backed by analytics — turning data into decisions on a recurring cadence.",
    steps: [
      {
        title: "Spend Diagnostic",
        body: "Pulled and cleaned 12+ months of procurement data; surfaced fragmentation, leakage and the categories worth attacking first.",
      },
      {
        title: "Vendor Consolidation",
        body: "Rationalised the supplier base, renegotiated terms with strategic partners, and built fallback logic for continuity risk.",
      },
      {
        title: "Logistics Redesign",
        body: "Re-engineered inbound and outbound routes; reduced touches, dwell time and unnecessary mileage across the network.",
      },
      {
        title: "Operating Cadence",
        body: "Stood up weekly performance reviews backed by Power BI dashboards — making cost, OTIF and KPI movement visible to the people who could move it.",
      },
    ],
    outcome:
      "Procurement and logistics moved from passive cost centre to actively managed line. Annualised $100K in sourcing savings and a 20% lift in logistics efficiency — sustained because the cadence outlived the project.",
    impact: [
      "$100K annualised savings",
      "20% logistics improvement",
      "Production performance dashboards live",
    ],
    metrics: [
      { value: "$100K", label: "Annualised Savings" },
      { value: "20%", label: "Logistics Improvement" },
      { value: "Weekly", label: "Performance Cadence" },
    ],
    reflection:
      "Savings that don't survive the consultant leaving aren't savings. The cadence is the deliverable.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Logistics and supply chain warehouse",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80",
        alt: "Warehouse logistics operations",
      },
      {
        src: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80",
        alt: "Analytics dashboard for operations",
      },
      {
        src: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1200&q=80",
        alt: "Container shipping logistics",
      },
    ],
  },
  {
    slug: "tata-boeing-manufacturing",
    title: "Manufacturing Operations, Engineered to Perform.",
    client: "Tata Boeing Aerospace",
    category: "Manufacturing Consulting",
    year: "2022",
    role: "Production & Operations Engineer",
    duration: "Aug 2021 – Feb 2024",
    location: "Hyderabad, India",
    overview:
      "Critical aerospace lines were leaking margin — heavy inventory, long changeovers, and OEE drag on high-value components. I led a lean programme that reset inventory policy, engineered faster changeovers, and re-sequenced the master schedule for a steady takt the floor could actually hold.",
    challenge:
      "Critical aerospace lines were leaking margin. Inventory was heavy, changeovers were long, and OEE was dragging across components where every defect carried six-figure consequences.",
    approach:
      "Diagnosed the value stream end-to-end. Reset inventory policy on critical SKUs, engineered faster changeovers, and re-sequenced the master schedule for a steady takt the floor could actually hold.",
    steps: [
      {
        title: "Value Stream Diagnostic",
        body: "Walked the line. Quantified waste at each station — inventory, motion, waiting and over-processing — to focus the lean programme.",
      },
      {
        title: "Inventory Policy Reset",
        body: "Reset MOQ, safety stock and reorder logic on critical SKUs. Released working capital without compromising line continuity.",
      },
      {
        title: "Changeover Engineering",
        body: "Applied SMED principles to the highest-leverage changeovers; shaved meaningful minutes off cycle and improved availability.",
      },
      {
        title: "Schedule Re-sequencing",
        body: "Re-sequenced the master schedule to a takt the floor could hold — smoothed flow, reduced firefighting, made the plan trustworthy.",
      },
    ],
    outcome:
      "₹2 Cr in annualised cost savings, a material OEE lift, and an inventory policy reset that held after the programme closed. The floor walked the new cadence as the default.",
    impact: [
      "₹2 Cr in annualised cost savings",
      "Material OEE lift across the line",
      "Inventory policy reset on critical SKUs",
    ],
    metrics: [
      { value: "₹2 Cr", label: "Annual Savings" },
      { value: "OEE↑", label: "Across the Line" },
      { value: "SMED", label: "Changeover Engineering" },
    ],
    reflection:
      "Aerospace ops is unforgiving — quality and takt are non-negotiable. Margin lives in the boring middle: inventory policy, schedule discipline, and the operator on the floor trusting the plan.",
    image:
      "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Aerospace aircraft on the runway",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?auto=format&fit=crop&w=1200&q=80",
        alt: "Aerospace manufacturing facility",
      },
      {
        src: "https://images.unsplash.com/photo-1569629743817-70d8db6c323b?auto=format&fit=crop&w=1200&q=80",
        alt: "Jet engine precision",
      },
      {
        src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
        alt: "Aircraft in flight",
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    school: "Hult International Business School",
    degree: "MBA",
    period: "UAE",
    emphasis: "Strategy · Entrepreneurship",
    detail: "Dubai campus. Building, scaling and investing in modern businesses. Completing in August.",
    domain: "hult.edu",
    logo: "/logos/hult.png",
  },
  {
    school: "University of Manchester",
    degree: "MSc Aerospace Engineering",
    period: "United Kingdom",
    detail: "Advanced engineering foundations underpinning systems thinking.",
    domain: "manchester.ac.uk",
    logo: "/logos/manchester-uni.png",
  },
  {
    school: "JNTU Hyderabad",
    degree: "B.Tech, Aeronautical Engineering",
    period: "India",
    detail: "First-principles training in mechanics, materials and operations.",
    domain: "jntuh.ac.in",
    logo: "/logos/jntu.png",
  },
];

export const PRINCIPLES: Principle[] = [
  {
    title: "Data Driven Thinking",
    body: "Every decision is anchored to evidence. Models, not opinions, lead the conversation.",
    icon: "BarChart3",
  },
  {
    title: "Execution Excellence",
    body: "Strategy only matters if it ships. Operating cadence converts ideas into outcomes.",
    icon: "Rocket",
  },
  {
    title: "Strategic Problem Solving",
    body: "Frame the right problem first. Structure clears the path to a clean recommendation.",
    icon: "Compass",
  },
  {
    title: "Customer Centricity",
    body: "The user is the brief. Real adoption is the only honest measure of value.",
    icon: "Heart",
  },
  {
    title: "Operational Efficiency",
    body: "Margin is engineered. Process and analytics compound into a lasting moat.",
    icon: "Cog",
  },
];
