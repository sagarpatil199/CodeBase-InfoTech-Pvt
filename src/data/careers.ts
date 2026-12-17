/**
 * Career-readiness content. There are NO verified placement statistics,
 * hiring partners, salary figures or job guarantees, so none appear here.
 * Career paths are learning directions the programme's skills lead
 * toward, not job offers.
 */
export const careerJourney = [
  {
    icon: "book",
    title: "Learn",
    description:
      "Work through the five stages in order, from frontend to data engineering.",
  },
  {
    icon: "code",
    title: "Build",
    description:
      "Apply every technology on hands-on, real-time projects as you go.",
  },
  {
    icon: "gear",
    title: "Get industry-ready",
    description:
      "Connect what you studied with what teams expect from a new developer.",
  },
  {
    icon: "briefcase",
    title: "Go for the role",
    description:
      "Apply for roles that match the skills and projects you have built.",
  },
] as const;

export const careerPaths = [
  {
    title: "Software Developer",
    description:
      "Build complete web applications: React.js on the front, .NET and ASP.NET Core behind it, a SQL database underneath.",
    stages: ["01", "02", "03"],
  },
  {
    title: "Data Engineer",
    description:
      "Work with databases, data engineering concepts and Databricks, on the foundation of the full programme.",
    stages: ["03", "05"],
  },
  {
    title: "Cloud technology roles",
    description:
      "Run and manage applications in the cloud with Azure, alongside development teams.",
    stages: ["04"],
  },
] as const;

export const careerNote =
  "These are directions the programme prepares you for, not job offers. We do not promise placement, specific employers or salary packages.";
