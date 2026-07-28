export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

export const SKILL_GROUPS = [
  {
    label: "Frontend",
    note: "What people actually click on and judge me for",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS"],
  },
  {
    label: "Backend",
    note: "The part nobody sees until it breaks",
    items: ["Node.js", "Express"],
  },
  {
    label: "Database",
    note: "Where I put things so I can find them again",
    items: ["MongoDB"],
  },
  {
    label: "Tools",
    note: "What's open on my screen most days",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Postman"],
  },
];

export type Project = {
  id: string;
  title: string;
  tag: string;
  description: string;
  stack: string[];
  demoUrl: string;
  githubUrl: string;
  accent: "brass" | "teal";
};

export const PROJECTS: Project[] = [
  {
    id: "surprise vault",
    title: "surprise-vault",
    tag: "surprise package vault",
    description:
      "Built this after noticing that girlfriends day is fast approaching and my guys were thinking of what to get thie babe, so i got this idea, developed it and ask them to use it and send their babe and loved loves locked gifts, letter.",
    stack: ["React", "javascript", "Node.js", "Express", "MongoDB"],
    demoUrl: "https://surprise-package-sigma.vercel.app/",
    githubUrl: "#",
    accent: "brass",
  },
  {
    id: "viseo",
    title: "Viseo AI",
    tag: "AI-Powered Video Toolkit",
    description:
      "I kept sitting on video ideas for weeks because editing felt like a whole second job. Viseo takes a rough idea and gets it most of the way to something postable, so the excuse of 'no time to edit' stops holding up.",
    stack: ["React", "javascript", "Tailwind CSS", "GEMENI API"],
    demoUrl: "https://viseo-sigma.vercel.app/",
    githubUrl: "#",
    accent: "teal",
  },
  {
    id: "landing-page",
    title: "Personal Landing Page",
    tag: "landing page for a real estate company",
    description:
      "i built this for a local real estate company to showcase their properties and services.",
    stack: ["React", "javascript", "Vite", "Tailwind CSS"],
    demoUrl: "https://ads-coral-five.vercel.app/",
    githubUrl: "#",
    accent: "brass",
  },
];

export type JourneyItem = {
  year: string;
  title: string;
  description: string;
};

export const JOURNEY: JourneyItem[] = [
  {
    year: "01",
    title: "Learned HTML & CSS",
    description:
      "Right-clicked 'view source' on a bunch of sites and tried to copy what I saw. Broke a lot of layouts before I understood why they broke.",
  },
  {
    year: "02",
    title: "Picked up JavaScript",
    description:
      "This is where it clicked. Pages could actually do things now instead of just sitting there, and I got a little obsessed.",
  },
  {
    year: "03",
    title: "Started building in React",
    description:
      "Fought the component mental model for a couple weeks, then couldn't imagine going back to plain HTML pages after.",
  },
  {
    year: "04",
    title: "Adopted TypeScript",
    description:
      "Annoying at first, honestly. Then I shipped a bug-free feature for once and became a convert pretty quickly.",
  },
  {
    year: "05",
    title: "Went full-stack with Node.js",
    description:
      "Got tired of waiting on other people's APIs, so I started building my own. Now I own the whole thing, bugs included.",
  },
  {
    year: "06",
    title: "Started building with AI",
    description:
      "Wired language models into real features instead of chat boxes — matching, scoring, summarizing, the boring-but-useful stuff.",
  },
  {
    year: "07",
    title: "Started shipping to real users",
    description:
      "ELedger, Qiao, JobRadar AI — projects that live outside my localhost now, with actual people using them and telling me what's broken.",
  },
];

export const BUILDING_AREAS = [
  {
    title: "AI Products",
    description:
      "Using AI for things that actually save someone time — matching, scoring, sorting — not just another chat window.",
  },
  {
    title: "Business Automation",
    description:
      "Spreadsheets held together with duct tape and someone's memory. I like turning that into something that just runs.",
  },
  {
    title: "SaaS Products",
    description:
      "Software people keep coming back to, not because they have to but because it actually made their week easier.",
  },
  {
    title: "Startup Ideas",
    description:
      "Usually starts with me being annoyed about something, then wondering if other people are annoyed by it too.",
  },
  {
    title: "Product Development",
    description:
      "I'd rather ship something rough and fix it in public than sit on it for six months trying to make it perfect.",
  },
];

export const CONTACT_LINKS = [
  {
    label: "Email",
    value: "uc4lyfe@gmail.com",
    href: "mailto:uc4lyfe@gmail.com",
    icon: "mail",
  },
  {
    label: "GitHub",
    value: "@kelechi",
    href: "https://github.com/geraldkcee",
    icon: "github",
  },
  {
    label: "LinkedIn",
    value: "in/kelechi",
    href: "https://www.linkedin.com/in/ugwuanyi-gerald-kelechi-0b8b94346",
    icon: "linkedin",
  },
  {
    label: "X (Twitter)",
    value: "@kelechibuilds",
    href: "https://x.com/MazikelechiTek",
    icon: "x",
  },
  {
    label: "WhatsApp",
    value: "Message me",
    href: "https://wa.me/2349079576359",
    icon: "whatsapp",
  },
  {
    label: "Tiktok",
    value: "mazikelechitek",
    href: "https://www.tiktok.com/@mazikelechitek",
    icon: "tiktok",
  },
] as const;
