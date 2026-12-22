export type Track = {
  index: string;
  name: string;
  desc: string;
  icon: "ai" | "web" | "cyber" | "fintech" | "health" | "open";
};

export const TRACKS: Track[] = [
  {
    index: "01",
    name: "AI & Machine Learning",
    desc: "Agents, vision and generative models that reason, learn and act before the clock strikes zero.",
    icon: "ai",
  },
  {
    index: "02",
    name: "Web & App Development",
    desc: "Fast, expressive products for the open web — from realtime interfaces to local-first software.",
    icon: "web",
  },
  {
    index: "03",
    name: "Cybersecurity",
    desc: "Hunt vulnerabilities, harden systems and defend the dark hours when everything is on the line.",
    icon: "cyber",
  },
  {
    index: "04",
    name: "Fintech & Blockchain",
    desc: "New rails for money, trust and ownership. Payments, DeFi and tools for the next billion.",
    icon: "fintech",
  },
  {
    index: "05",
    name: "HealthTech & Bio",
    desc: "Technology for longer, better lives — diagnostics, accessibility and care at the edge.",
    icon: "health",
  },
  {
    index: "06",
    name: "Open Innovation",
    desc: "No box, no limits. Robotics, space, climate, hardware — build the unexpected.",
    icon: "open",
  },
];

export type Theme = {
  index: string;
  kicker: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
  position: string;
};

export const THEMES: Theme[] = [
  {
    index: "01",
    kicker: "Civic tech · Belonging",
    title: "Community Building",
    desc: "Local circles, shared spaces and mutual-aid rails that make a neighbourhood feel like a network.",
    image: "/images/theme-community.jpg",
    alt: "Neighbours talking over a shared table of seedlings and food in warm golden-hour light",
    position: "center 52%",
  },
  {
    index: "02",
    kicker: "Security · Privacy",
    title: "Cybersecurity",
    desc: "Zero-trust defences, private-by-default systems and resilience for the services we can't afford to lose.",
    image: "/images/theme-cyber.jpg",
    alt: "A hooded security researcher silhouetted before monitors in a dark operations room",
    position: "center 40%",
  },
  {
    index: "03",
    kicker: "Resilience · Response",
    title: "Disaster Management",
    desc: "Early-warning networks, offline-first tools and response logistics that hold up when the grid goes down.",
    image: "/images/theme-disaster.jpg",
    alt: "A glowing storm lantern on a wooden table beside a window lit by lightning",
    position: "center 55%",
  },
  {
    index: "04",
    kicker: "Fintech · Access",
    title: "Finance",
    desc: "Fraud detection, micro-credit and transparent rails that make everyday money work for more people.",
    image: "/images/theme-finance.jpg",
    alt: "An open ledger lit by a warm lamp on a dark wooden desk",
    position: "center 56%",
  },
  {
    index: "05",
    kicker: "Food systems · Equity",
    title: "Food and Hunger",
    desc: "Surplus redistribution, smarter supply chains and community kitchens that get good food to every table.",
    image: "/images/theme-food.jpg",
    alt: "Two people sharing a meal at a wooden table in warm window light",
    position: "center 52%",
  },
  {
    index: "06",
    kicker: "Health · Care",
    title: "Healthcare",
    desc: "Low-bandwidth care, assistive diagnostics and private health records built for the next clinic.",
    image: "/images/theme-health2.jpg",
    alt: "A caregiver holding an elderly patient's hands in warm golden light",
    position: "center 46%",
  },
  {
    index: "07",
    kicker: "Justice · Access",
    title: "Law and Justice",
    desc: "Plain-language legal aid, case tracking and tools that make justice faster, fairer and easier to reach.",
    image: "/images/theme-law.jpg",
    alt: "A bronze statue of Lady Justice on a library desk in warm amber light",
    position: "center 38%",
  },
  {
    index: "08",
    kicker: "Open source · Wildcard",
    title: "Open Innovation",
    desc: "Open hardware, public-interest AI and wildcard ideas that don't fit a box but move the world forward.",
    image: "/images/theme-open.jpg",
    alt: "A glowing open-hardware electronics kit on a maker's workbench",
    position: "center 54%",
  },
];

export const TIMELINE = [
  {
    phase: "Phase 01",
    date: "05 Jan 2027",
    title: "Registrations Open",
    desc: "Assemble your team, pick your arena and lock in your spot before the clock runs out.",
  },
  {
    phase: "Phase 02",
    date: "20 Jan 2027",
    title: "Idea Submission",
    desc: "Submit your abstract and a two-minute pitch. Only the boldest ideas advance.",
  },
  {
    phase: "Phase 03",
    date: "28 Jan 2027",
    title: "Shortlist Revealed",
    desc: "Selected squads receive their confirmation, mentor match and track briefing.",
  },
  {
    phase: "Phase 04",
    date: "12 Feb 2027 · 18:00",
    title: "Hackathon Begins",
    desc: "Thirty-six hours on the clock. Think, build and ship through the night.",
  },
  {
    phase: "Phase 05",
    date: "14 Feb 2027 · 06:00",
    title: "Submissions Close",
    desc: "Repositories locked. Final demos uploaded. No extensions after zero hour.",
  },
  {
    phase: "Phase 06",
    date: "14 Feb 2027 · 16:00",
    title: "Grand Finale",
    desc: "Top teams take the stage at NIT Patna. Winners announced under the spotlights.",
  },
];

export const EVENT_START = "2027-02-12T18:00:00+05:30";

export type SponsorIcon =
  | "diamond"
  | "hex"
  | "sun"
  | "orbit"
  | "signal"
  | "anvil"
  | "pixel"
  | "circle"
  | "stack";

export type Sponsor = {
  name: string;
  tier: string;
  style: "display" | "default" | "serif";
  icon: SponsorIcon;
};

export const SPONSORS: {
  title: Sponsor[];
  gold: Sponsor[];
  community: Sponsor[];
} = {
  title: [
    { name: "Aurelion", tier: "Title Sponsor", style: "display", icon: "diamond" },
    { name: "Nexalab", tier: "Powered By", style: "default", icon: "hex" },
  ],
  gold: [
    { name: "Helios Cloud", tier: "Gold Partner", style: "serif", icon: "sun" },
    { name: "Orbit Pay", tier: "Gold Partner", style: "default", icon: "orbit" },
    { name: "Signalworks", tier: "Gold Partner", style: "display", icon: "signal" },
  ],
  community: [
    { name: "Forge Labs", tier: "Community Partner", style: "default", icon: "anvil" },
    { name: "Pixel Union", tier: "Community Partner", style: "serif", icon: "pixel" },
    { name: "Dev Circle", tier: "Community Partner", style: "display", icon: "circle" },
    { name: "Open Stack", tier: "Community Partner", style: "default", icon: "stack" },
  ],
};

export const TEAM_STAGES = [
  "Registered",
  "Idea Review",
  "Shortlisted",
  "Build Sprint",
  "Grand Finale",
];
