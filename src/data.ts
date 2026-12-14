export const profile = {
  name: "Claudia Farkas",
  email: "claudia.farkas@outlook.com",
  phone: "+1 (647) 871-7445",
  phoneHref: "tel:+16478717445",
  github: "https://github.com/claudiafarkas",
  linkedin: "https://www.linkedin.com/in/claudia-farkas/",
  x: "https://x.com/claudwithme",
  location: "Toronto, Ontario",
  languages: ["English", "French", "Hungarian"],
  blurb:
    "I’m a data analyst and engineer with an M.Sc. in computer science and artificial intelligence. Recent work includes Databricks pipelines at BlackBerry, automated reporting at RBC, and LLM cost and AI strategy with a CEO. I also study how machine learning research makes it into real software, and I build at hackathons when I want to try a new tool in a weekend.",
  awayTitle: "Away from the desk",
  away: [
    "Adventurous.",
    "Building social capital at networking events across the GTA.",
    "Always looking for a creative solution to the problems that show up in an ordinary day.",
    "Plant mom. I keep more than ten plants.",
  ],
};

export type ProjectKind = "research" | "project" | "hackathon";

export type ProjectLink = {
  href: string;
  label: string;
};

export type Project = {
  id: string;
  kind: ProjectKind;
  eyebrow: string;
  title: string;
  summary: string;
  detail: string;
  links: ProjectLink[];
  image?: string;
  x: number;
  y: number;
  width: number;
  rotate: number;
  depth: number;
  delay: number;
};

export const projects: Project[] = [
  {
    id: "linkup",
    kind: "hackathon",
    eyebrow: "Hackathon · Stan · Dec 2026",
    title: "LinkUp",
    summary: "A map of who can actually introduce you to someone.",
    detail:
      "HackAI Toronto asked for a tool that helps you reach people through someone you already know. LinkUp turns a LinkedIn network into that map: where an introduction started, how two people are connected, and who can help you reach the next one. Built over the weekend at Stan’s headquarters.",
    links: [
      { href: "https://hackathon-stan.vercel.app/", label: "Live site" },
      { href: "https://github.com/claudiafarkas/hackathon-stan", label: "GitHub" },
      { href: "https://luma.com/hackaistan", label: "Event" },
      {
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7537267548518772737/",
        label: "LinkedIn",
      },
    ],
    x: 3,
    y: 2,
    width: 340,
    rotate: -1.6,
    depth: 0.92,
    delay: 0,
    image: "/assets/stan_linkup_hackathon.jpg",
  },
  {
    id: "zara",
    kind: "hackathon",
    eyebrow: "Hackathon · Ideogram · 1st",
    title: "Zara, generated",
    summary: "First place for a generative fashion storefront.",
    detail:
      "The Ideogram challenge was to reimagine fashion e-commerce with generative AI: a model that fits the brand, styled in the brand’s products, with images ready for a storefront. My team did that for Zara and took first place at Ideogram’s Toronto office in December 2026.",
    image: "/assets/ideogram_hackathon.png",
    links: [
      { href: "https://luma.com/zlaaelz6", label: "Event" },
      {
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7534666868037521408/",
        label: "LinkedIn",
      },
    ],
    x: 64,
    y: 7,
    width: 320,
    rotate: 1.5,
    depth: 0.78,
    delay: 0.8,
  },
  {
    id: "snapchat",
    kind: "hackathon",
    eyebrow: "Hackathon · Snapchat · 2nd",
    title: "Easy Lens",
    summary: "Second place for an AR lens published on Snapchat.",
    detail:
      "At Snapchat’s Toronto office, the Easy Lens speed challenge was to go from a prompt to a published lens. With Noor Abbas, Alexandra Nguyen, and Tien Duong, I built an interactive AR lens with generative AI. It placed second and went live on Snapchat.",
    image: "/assets/snapchat_hackathon.JPG",
    links: [
      { href: "https://luma.com/ib2xdnou", label: "Event" },
      {
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7527035124434092032/",
        label: "LinkedIn",
      },
    ],
    x: 22,
    y: 24,
    width: 330,
    rotate: -0.8,
    depth: 0.55,
    delay: 1.4,
  },
  {
    id: "supafridge",
    kind: "hackathon",
    eyebrow: "Hackathon · Supabase · Dec 2026",
    title: "Supafridge",
    summary: "A shared fridge door, shipped in 90 minutes.",
    detail:
      "Supabase Builder Day gives every city 90 minutes to ship. Supafridge is a door people share: notes, letter magnets, polaroids, a grocery list, a calendar, and a snack-matching game, all synced through one Supabase project. The door can look modern, old school, or futuristic.",
    links: [
      { href: "https://supafridge.vercel.app/", label: "Live site" },
      { href: "https://github.com/claudiafarkas/supafridge-door", label: "GitHub" },
      { href: "https://luma.com/supabase-builder-day-toronto", label: "Event" },
    ],
    x: 66,
    y: 34,
    width: 300,
    rotate: 1.8,
    depth: 0.4,
    delay: 0.3,
    image: "/assets/supafridge_hackathon.jpg",
  },
  {
    id: "tensorflow-papers",
    kind: "research",
    eyebrow: "Research · ICPC 2025",
    title: "How papers make it into machine learning frameworks",
    summary: "A study of how academic ideas are reviewed into TensorFlow.",
    detail:
      "Co-authored with Federica Pepe, Maleknaz Nayebi, Giuliano Antoniol, and Massimiliano Di Penta. We studied 16 pull requests where a paper’s idea landed in TensorFlow, and how that review mixes a check on the science with ordinary questions about readability, tests, and maintenance. Early Research Achievements track, ICPC 2025.",
    links: [
      {
        href: "https://conf.researchr.org/details/icpc-2025/icpc-2025-early-research-achievements-era/2/How-do-Papers-Make-into-Machine-Learning-Frameworks-A-Preliminary-Study-on-TensorFlo",
        label: "Conference page",
      },
      { href: "https://zenodo.org/records/14203745", label: "Replication package" },
    ],
    x: 4,
    y: 48,
    width: 350,
    rotate: 1.1,
    depth: 0.88,
    delay: 1.1,
  },
  {
    id: "weekly-signal",
    kind: "project",
    eyebrow: "Project · Python",
    title: "Weekly Signal",
    summary: "A pipeline that picks noteworthy stories and explains them plainly.",
    detail:
      "It watches reputable news and technology sources, decides which stories are worth attention, and writes an accessible explanation of each one.",
    links: [
      { href: "https://weekly-signal-eli5.vercel.app/", label: "Live site" },
      { href: "https://github.com/claudiafarkas/weekly-signal-eli5", label: "GitHub" },
    ],
    x: 58,
    y: 54,
    width: 290,
    rotate: -1.4,
    depth: 0.62,
    delay: 1.9,
    image: "/assets/weekly_signal.png",
  },
  {
    id: "ad-exposure",
    kind: "project",
    eyebrow: "Project · Analysis",
    title: "Ad exposure and conversion",
    summary: "How e-commerce ad exposure lines up with what happens next.",
    detail:
      "A notebook study of ad exposure and the conversion events that move with it, and which of those relationships are strong enough to trust.",
    links: [
      {
        href: "https://github.com/claudiafarkas/ad-exposure-conversion-analysis",
        label: "GitHub",
      },
    ],
    x: 8,
    y: 72,
    width: 310,
    rotate: -1.2,
    depth: 0.34,
    delay: 0.5,
  },
  {
    id: "crash-courses",
    kind: "project",
    eyebrow: "Project · Notes",
    title: "DS & ML crash courses",
    summary: "Working notes on data science and machine learning ideas.",
    detail:
      "A public set of crash courses for concepts I want to be able to explain cleanly, from the basics through the pieces I use in analysis work.",
    links: [{ href: "https://github.com/claudiafarkas/crashcourses", label: "GitHub" }],
    x: 48,
    y: 80,
    width: 300,
    rotate: 1.3,
    depth: 0.5,
    delay: 2.2,
  },
];

export type TimelineEntry = {
  id: string;
  side: "left" | "right";
  title: string;
  place: string;
  when: string;
  points: string[];
};

export const timeline: TimelineEntry[] = [
  {
    id: "rbc",
    side: "right",
    title: "Commercial Insights & Reporting Analyst",
    place: "RBC · Toronto",
    when: "Sep 2025 – Apr 2026",
    points: [
      "Analyzed SaaS metrics including retention, churn, and NPS to find performance trends and support KPI reporting for leadership.",
      "Set up reproducible, audit-ready data governance so the data behind models and executive reports could be trusted.",
      "Replaced manual reporting with Python and Datameer pipelines, cutting turnaround from days to hours.",
    ],
  },
  {
    id: "palomino",
    side: "left",
    title: "AI Data Analyst",
    place: "Palomino Systems Inc. · Toronto",
    when: "Jun 2025 – Aug 2025",
    points: [
      "Worked with the CEO to model scenarios and turn AI-agent usage into recommendations for company-wide AI strategy.",
      "Led a study of LLM prompt cost, including correlation checks and assumption testing. The workflow changes were adopted across the company.",
      "Ran workshops that turned the findings into practical guidance on AI tools and data literacy.",
    ],
  },
  {
    id: "msc",
    side: "right",
    title: "M.Sc. Computer Science, Artificial Intelligence",
    place: "York University · Toronto",
    when: "Sep 2024 – Dec 2025",
    points: [
      "Completed. Accredited by the Vector Institute.",
      "Coursework in fairness and bias in AI, data science for software requirements, data mining, and neural networks.",
      "Co-authored an ICPC 2025 paper on how research papers make it into TensorFlow.",
    ],
  },
  {
    id: "ta",
    side: "left",
    title: "Teaching Assistant",
    place: "York University · Toronto",
    when: "Sep 2024 – Dec 2024",
    points: [
      "Supported student learning in software design concepts and how to apply them.",
    ],
  },
  {
    id: "blackberry",
    side: "right",
    title: "Data Engineer",
    place: "BlackBerry · Waterloo",
    when: "May 2024 – Aug 2024",
    points: [
      "Compared Databricks workload cost before and after a move to AWS serverless compute, confirming a 30% drop in execution time.",
      "Built a Databricks observability dashboard so engineering could see pipeline health.",
      "Led daily Scrum ceremonies and kept delivery aligned.",
      "Used SQL and Delta Lake in a medallion architecture to watch active jobs and fire timeout alerts.",
    ],
  },
  {
    id: "qnx-cm",
    side: "left",
    title: "Configuration Management Analyst",
    place: "BlackBerry QNX · Ottawa",
    when: "May 2022 – Dec 2022",
    points: ["Co-op on the QNX configuration management team."],
  },
  {
    id: "qnx-kernel",
    side: "right",
    title: "Kernel Test Automation",
    place: "BlackBerry QNX · Ottawa",
    when: "Sep 2021 – Dec 2021",
    points: ["Co-op automating tests for the QNX kernel."],
  },
  {
    id: "bsc",
    side: "left",
    title: "B.Sc. Honours Computer Science",
    place: "Lassonde School of Engineering, York University",
    when: "Sep 2018 – Oct 2023",
    points: [
      "Completed.",
      "Coursework included database management systems, software design, and business essentials for tech.",
    ],
  },
];

export const skillGroups = [
  {
    label: "AI and machine learning",
    items: [
      "Classification",
      "Natural language",
      "LLM evaluation",
      "Embeddings",
      "PyTorch",
      "scikit-learn",
      "Fairness and bias",
      "Retrieval augmented generation",
    ],
  },
  {
    label: "Data engineering",
    items: ["SQL", "Python", "Pandas", "Spark", "Airflow", "Databricks", "Delta Lake", "PostgreSQL"],
  },
  {
    label: "Cloud and analysis",
    items: ["AWS", "Google Cloud", "Docker", "Terraform", "Tableau", "Forecasting", "KPI design"],
  },
];
