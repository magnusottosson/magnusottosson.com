export const SITE_URL = "https://magnusottosson.com/";
export const EMAIL = "magnus@magnusottosson.com";
export const RESUME_PATH = "/magnus-ottosson.pdf";

export const INTRODUCTION =
  "I’ve dedicated my professional and personal life to becoming the best software developer I can be, and to staying one step ahead of the curve.";

export interface TimelineEntry {
  dates: string;
  name: string;
  role: string;
  sentence: string;
  isCurrent?: boolean;
}

export const TIMELINE: TimelineEntry[] = [
  {
    dates: "2024–",
    name: "Husqvarna Group",
    role: "Tech lead and architect",
    sentence: "I build the platforms other teams ship on. So do my agents.",
    isCurrent: true,
  },
  {
    dates: "2024–",
    name: "Gazzosa Capital",
    role: "Founder",
    sentence: "I run a family office that invests for the long run.",
  },
  {
    dates: "2023–24",
    name: "Volvo CE",
    role: "Senior software developer",
    sentence: "I wrote backends for machines that move earth.",
  },
  {
    dates: "2018–22",
    name: "Stendahls",
    role: "Tech lead",
    sentence: "I led the build of husqvarna.com for 100+ markets.",
  },
  {
    dates: "2020–21",
    name: "Safe Lane Gaming",
    role: "Interim CTO and board member",
    sentence: "I answered for the code behind the games.",
  },
  {
    dates: "2018",
    name: "Collector Bank",
    role: "Head of development, mobile",
    sentence: "I ran the team of 12 that put a bank in your pocket.",
  },
  {
    dates: "2016–17",
    name: "Stendahls",
    role: "Tech lead",
    sentence: "I kept the tech on track for Husqvarna and Polestar.",
  },
  {
    dates: "2015–",
    name: "We Are Angels",
    role: "Co-founder",
    sentence: "I back startups with my own money.",
  },
  {
    dates: "2012–15",
    name: "Nixon Nixon",
    role: "Founder and technical director",
    sentence: "I founded an agency for the small screen.",
  },
  {
    dates: "2008–12",
    name: "Stendahls",
    role: "Lead developer",
    sentence: "I built for Husqvarna, Volvo Cars, Wallenstam and more.",
  },
  {
    dates: "2007–08",
    name: "Wyatt Media Group",
    role: "Mobile lead developer",
    sentence: "I built for phones before they were smart.",
  },
  {
    dates: "2007",
    name: "LunarStorm",
    role: "Software developer",
    sentence: "I helped build the place where Sweden hung out.",
  },
  {
    dates: "2003–06",
    name: "IT University of Gothenburg",
    role: "BSc, software engineering and management",
    sentence: "I learned to write software and lead people.",
  },
];

export interface SkillGroup {
  name: string;
  skills: string;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Agents",
    skills:
      "Multi-agent collaboration, human-in-the-loop (HITL) routing, reflection/self-correction loops, context management",
  },
  {
    name: "Languages",
    skills: "TypeScript, JavaScript, C#, Swift, Objective-C",
  },
  { name: "Frontend", skills: "React, design systems, web performance" },
  {
    name: "Backend",
    skills: "Node.js, Bun, .NET, GraphQL, PostgreSQL, Sitecore",
  },
  { name: "Platform", skills: "Azure, OpenShift, Kubernetes, CI/CD" },
  { name: "Leading", skills: "Architecture, people management" },
  { name: "Spoken", skills: "Swedish, English" },
];
