export type Track = {
  index: string;
  name: string;
  desc: string;
  icon: "web" | "app" | "blockchain" | "ai" | "cyber" | "open";
};

export const TRACKS: Track[] = [
  {
    index: "01",
    name: "Web Development",
    desc: "Fast, expressive web apps — from realtime interfaces to local-first tools.",
    icon: "web",
  },
  {
    index: "02",
    name: "App Development",
    desc: "Native and cross-platform apps that feel effortless in the palm.",
    icon: "app",
  },
  {
    index: "03",
    name: "Blockchain",
    desc: "New rails for trust and ownership — DeFi, payments and on-chain tools.",
    icon: "blockchain",
  },
  {
    index: "04",
    name: "AI/ML",
    desc: "Agents, vision and generative models that reason, learn and act.",
    icon: "ai",
  },
  {
    index: "05",
    name: "Cybersecurity",
    desc: "Hunt vulnerabilities, harden systems and defend the dark hours.",
    icon: "cyber",
  },
  {
    index: "06",
    name: "Open Innovation",
    desc: "No box, no limits. Build the unexpected.",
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
    desc: "Local circles and shared spaces that make a neighbourhood feel like a network.",
    image: "/images/theme-community.jpg",
    alt: "Neighbours talking over a shared table of seedlings and food in warm golden-hour light",
    position: "center 52%",
  },
  {
    index: "02",
    kicker: "Security · Privacy",
    title: "Cybersecurity",
    desc: "Zero-trust defences and private-by-default systems for the services we rely on.",
    image: "/images/theme-cyber.jpg",
    alt: "A hooded security researcher silhouetted before monitors in a dark operations room",
    position: "center 40%",
  },
  {
    index: "03",
    kicker: "Resilience · Response",
    title: "Disaster Management",
    desc: "Early-warning networks and offline-first tools that survive when the grid goes down.",
    image: "/images/theme-disaster.jpg",
    alt: "A glowing storm lantern on a wooden table beside a window lit by lightning",
    position: "center 55%",
  },
  {
    index: "04",
    kicker: "Fintech · Access",
    title: "Finance",
    desc: "Transparent rails that make everyday money work for more people.",
    image: "/images/theme-finance.jpg",
    alt: "An open ledger lit by a warm lamp on a dark wooden desk",
    position: "center 56%",
  },
  {
    index: "05",
    kicker: "Food systems · Equity",
    title: "Food and Hunger",
    desc: "Smarter supply chains and community kitchens that get good food to every table.",
    image: "/images/theme-food.jpg",
    alt: "Two people sharing a meal at a wooden table in warm window light",
    position: "center 52%",
  },
  {
    index: "06",
    kicker: "Health · Care",
    title: "Healthcare",
    desc: "Low-bandwidth care, assistive diagnostics and private records for the next clinic.",
    image: "/images/theme-health2.jpg",
    alt: "A caregiver holding an elderly patient's hands in warm golden light",
    position: "center 46%",
  },
  {
    index: "07",
    kicker: "Justice · Access",
    title: "Law and Justice",
    desc: "Plain-language legal aid and case tracking that make justice easier to reach.",
    image: "/images/theme-law.jpg",
    alt: "A bronze statue of Lady Justice on a library desk in warm amber light",
    position: "center 38%",
  },
  {
    index: "08",
    kicker: "Open source · Wildcard",
    title: "Open Innovation",
    desc: "Open hardware and wildcard ideas that don't fit a box but move the world forward.",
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
    desc: "Assemble your team, pick your track and lock in your spot.",
  },
  {
    phase: "Phase 02",
    date: "20 Jan 2027",
    title: "Idea Submission",
    desc: "Submit your abstract and a two-minute pitch.",
  },
  {
    phase: "Phase 03",
    date: "28 Jan 2027",
    title: "Shortlist Revealed",
    desc: "Selected squads get confirmation and a mentor match.",
  },
  {
    phase: "Phase 04",
    date: "12 Feb 2027 · 18:00",
    title: "Hackathon Begins",
    desc: "Thirty-six hours on the clock. Build through the night.",
  },
  {
    phase: "Phase 05",
    date: "14 Feb 2027 · 06:00",
    title: "Submissions Close",
    desc: "Repos locked. No extensions after zero hour.",
  },
  {
    phase: "Phase 06",
    date: "14 Feb 2027 · 16:00",
    title: "Grand Finale",
    desc: "Top teams pitch at NIT Patna. Winners announced.",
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
