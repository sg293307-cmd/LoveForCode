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
  tag: string;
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
    tag: "Realtime · Interfaces",
    kicker: "Theme 01 — Bend the clock",
    title: "Time Collapse",
    desc: "Realtime systems, live collaboration and interfaces that make hours feel like seconds. Build for the moment before it disappears.",
    image: "/images/theme-time.jpg",
    alt: "An hourglass resting on dark stones, tinted crimson",
    position: "center 52%",
  },
  {
    index: "02",
    tag: "AI · Autonomous",
    kicker: "Theme 02 — Let it loose",
    title: "Agents Unchained",
    desc: "Autonomous AI that acts, reasons and ships while you sleep. Give it a goal and watch it work.",
    image: "/images/theme-agents.jpg",
    alt: "A humanoid robot sitting on a bench in deep crimson light",
    position: "center 35%",
  },
  {
    index: "03",
    tag: "Security · Privacy",
    kicker: "Theme 03 — In the shadows",
    title: "Shadow Systems",
    desc: "Security, privacy and resilient infrastructure for the unseen hours. Trust nothing. Verify everything.",
    image: "/images/theme-shadow.jpg",
    alt: "A dark laptop glowing with streams of code in the night",
    position: "center 50%",
  },
  {
    index: "04",
    tag: "People · Future",
    kicker: "Theme 04 — Stay human",
    title: "Human by Design",
    desc: "Health, accessibility and technology that puts people first. Build machines that remember who they are for.",
    image: "/images/theme-human.jpg",
    alt: "A person wearing a VR headset in dramatic crimson light",
    position: "center 30%",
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
