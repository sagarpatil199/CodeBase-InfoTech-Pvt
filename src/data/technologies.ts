/**
 * The verified technology stack, grouped into the five learning stages.
 * Do not add technologies here unless the institute actually teaches them.
 */
export type LearningStage = {
  number: string;
  title: string;
  /** Short label used in the hero build pipeline. */
  short: string;
  summary: string;
  technologies: string[];
};

export const learningStages: LearningStage[] = [
  {
    number: "01",
    title: "Frontend Development",
    short: "Frontend",
    summary:
      "Start where users start. Build the screens people see and use, in React.js.",
    technologies: ["React.js"],
  },
  {
    number: "02",
    title: "Backend Development",
    short: "Backend",
    summary:
      "Write the server-side logic and Web APIs behind the interface, with .NET and ASP.NET Core.",
    technologies: [".NET", "ASP.NET Core", "Web API", "MVC"],
  },
  {
    number: "03",
    title: "Database Management",
    short: "Databases",
    summary:
      "Store, query and manage the data every application depends on, across three major databases.",
    technologies: ["SQL Server", "Oracle", "PostgreSQL"],
  },
  {
    number: "04",
    title: "Cloud Technologies",
    short: "Cloud",
    summary:
      "Take applications off your laptop and work with them in the cloud, on Azure.",
    technologies: ["Azure Cloud"],
  },
  {
    number: "05",
    title: "Data Engineering",
    short: "Data",
    summary:
      "Go from application data to data engineering, and prepare data for analysis in Databricks.",
    technologies: ["Data Engineering", "Databricks"],
  },
];

export const allTechnologies = learningStages.flatMap((s) => s.technologies);
