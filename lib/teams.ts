export type TeamMember = {
  name: string;
  role: string;
};

export type Team = {
  id: string;
  name: string;
  track: string;
  stageIndex: number;
  eliminated?: boolean;
  score: number | null;
  rank: number | null;
  members: TeamMember[];
  mentor: string;
  room: string;
  updated: string;
};

export const DEMO_TEAMS: Team[] = [
  {
    id: "LFC-0427",
    name: "Night Owls",
    track: "AI & Machine Learning",
    stageIndex: 3,
    score: 94.5,
    rank: 12,
    members: [
      { name: "Aarav Sharma", role: "Team Lead" },
      { name: "Ishita Verma", role: "ML Engineer" },
      { name: "Rohan Gupta", role: "Designer" },
      { name: "Meera Nair", role: "Backend" },
    ],
    mentor: "Ananya Rao · AI Lead",
    room: "Lab 204 · NIT Patna",
    updated: "2 min ago",
  },
  {
    id: "LFC-1190",
    name: "Crimson Circuit",
    track: "Cybersecurity",
    stageIndex: 2,
    score: 88.0,
    rank: 27,
    members: [
      { name: "Kabir Mehta", role: "Team Lead" },
      { name: "Sana Fatima", role: "Security Analyst" },
      { name: "Devansh Jha", role: "Full-stack" },
    ],
    mentor: "Rahul Sinha · Security Architect",
    room: "Lab 108 · NIT Patna",
    updated: "6 min ago",
  },
  {
    id: "LFC-2208",
    name: "Second Wind",
    track: "Open Innovation",
    stageIndex: 4,
    score: 97.2,
    rank: 3,
    members: [
      { name: "Tanya Singh", role: "Team Lead" },
      { name: "Aditya Raj", role: "Hardware" },
      { name: "Nikhil Kumar", role: "iOS" },
      { name: "Priya Das", role: "Product" },
    ],
    mentor: "Neha Kapoor · Product Mentor",
    room: "Main Stage · NIT Patna",
    updated: "1 min ago",
  },
  {
    id: "LFC-0007",
    name: "Midnight Protocol",
    track: "Web & App Development",
    stageIndex: 1,
    score: null,
    rank: null,
    members: [
      { name: "Arjun Verma", role: "Team Lead" },
      { name: "Riya Kumari", role: "Frontend" },
      { name: "Mohit Anand", role: "Backend" },
    ],
    mentor: "Assigned after shortlist",
    room: "Pending allocation",
    updated: "Just now",
  },
];

export const DEMO_IDS = ["LFC-0427", "LFC-1190", "LFC-2208"];

export async function findTeam(raw: string): Promise<Team | null> {
  const id = raw.trim().toUpperCase();
  if (!id) return null;
  await new Promise((resolve) => setTimeout(resolve, 650));
  return DEMO_TEAMS.find((team) => team.id === id) ?? null;
}
