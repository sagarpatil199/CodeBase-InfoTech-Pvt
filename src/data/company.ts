/**
 * Verified company information. Single source of truth for anything the
 * site says about the business. Edit here; pages read from this file.
 *
 * Copy rule: no placement figures, hiring partners, salaries, student
 * counts, ratings or testimonials appear anywhere until they are verified.
 */
export const company = {
  brandName: "CodeBase Infotech",
  legalName: "Codebase Infotech Private Limited",
  status: "Active",
  cin: "U62010MH2026PTC465011",
  incorporationDate: "6 January 2026",
  location: {
    city: "Vasai",
    state: "Maharashtra",
    country: "India",
    display: "Vasai, Maharashtra, India",
  },
  classification: "Computer Programming, Consultancy and Related Activities",
  nicCode: "62010",
  primaryBusiness: "IT Training and Education",
  secondaryBusiness: "Software Development Services",
  instituteType: "IT Training Institute",
  tagline: "Learn. Build. Innovate.",
  introduction:
    "CodeBase Infotech is an IT training institute in Vasai that turns students and graduates into software developers and data engineers through practical, project-led training on the technologies companies use.",
  aim: "Give every learner the practical skills, project experience and confidence to start a career in software.",
  audience: [
    {
      title: "Students",
      description:
        "Build real skills alongside your degree, so you graduate with projects as well as marks.",
    },
    {
      title: "Fresh graduates",
      description:
        "Turn what you studied into what teams ask for in interviews: working code on a modern stack.",
    },
    {
      title: "Working professionals",
      description:
        "Move into software development or data engineering with a structured, one-year path.",
    },
    {
      title: "Career switchers",
      description:
        "Start from the first stage and build up, one technology at a time, with mentors beside you.",
    },
  ],
  /**
   * PLACEHOLDER: the live domain has not been provided. Used only for
   * SEO metadata (canonical URLs, sitemap). Replace before going live.
   */
  siteUrl: "https://www.codebaseinfotech.example",
} as const;

/** The story the homepage and About page tell. */
export const story = {
  heroTitle: "From classroom to production code in one year.",
  heroBody:
    "One programme takes you through the whole stack: React.js, .NET, SQL databases, Azure Cloud and Databricks. You learn each one by building with it, so by the end you can show what you can do, not just say it.",
  gapTitle: "Degrees teach the theory. Teams hire for the practice.",
  gapBody: [
    "Most graduates can explain what an API is. Far fewer have built one, connected it to a database and put it in the cloud. That gap is where careers stall, and it is the gap we exist to close.",
    "At CodeBase Infotech you don't study a technology and move on. You use it on a real-time project, with guidance from experienced mentors, before the next stage begins.",
  ],
  gapContrast: {
    before: [
      "Syllabus topics, one subject at a time",
      "Exams that test what you remember",
      "Little or no code that anyone runs",
    ],
    after: [
      "A complete stack, in the order software is built",
      "Projects that show what you can build",
      "Frontend, backend, database, cloud and data, connected",
    ],
  },
  aboutTitle: "A training institute built around one idea: learn by building.",
  aboutBody: [
    "CodeBase Infotech was founded in Vasai in 2026 with a simple observation. Students finish their degrees knowing the theory of software, but not how to build it. Companies need people who can.",
    "So we designed one focused programme instead of a catalogue of short courses. It follows the path real applications take, from the interface to the server, the database, the cloud and the data platform, and every stage ends in something you have built.",
  ],
} as const;

/** The three institute highlights. */
export const highlights = [
  {
    icon: "wrench",
    title: "Practical training",
    description: "Hands-on, job-oriented learning from the very first stage.",
  },
  {
    icon: "layers",
    title: "Real-time projects",
    description: "Every technology is learned by building something with it.",
  },
  {
    icon: "users",
    title: "Experienced mentors",
    description: "Guidance from experienced mentors at every stage.",
  },
] as const;

/** "Why choose us" reasons. */
export const reasons = [
  {
    icon: "badge",
    title: "Industry-level training",
    description:
      "The stack and the order mirror how applications are built in the industry.",
  },
  {
    icon: "layers",
    title: "Real-time projects",
    description: "You finish each stage with working code, not just notes.",
  },
  {
    icon: "users",
    title: "Experienced mentors",
    description:
      "Learn with guidance from experienced mentors who answer your questions.",
  },
  {
    icon: "wallet",
    title: "One clear fee",
    description: "One fee covers the full one-year programme, all five stages.",
  },
  {
    icon: "calendar",
    title: "Flexible payment",
    description:
      "Pay in full or in parts, and complete payment within 12 months.",
  },
] as const;
