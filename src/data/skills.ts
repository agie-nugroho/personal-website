export type Skill = {
  name: string;
  detail: string;
  /** Where the skill was actually used. Only things shown elsewhere on the site. */
  evidence: string;
};

export const skills: Skill[] = [
  {
    name: "SQL",
    detail: "SQL Server, MySQL · joins, CTEs, window functions",
    evidence:
      "Nashville housing cleaning, COVID-19 exploration, four NgulikData SQL certificates.",
  },
  {
    name: "Excel",
    detail: "Cleaning, validation, pivot tables, dashboards",
    evidence: "50+ survey datasets at BPS Kota Bekasi, FIFA player dashboard.",
  },
  {
    name: "Python",
    detail: "Pandas, NumPy, Matplotlib, Seaborn",
    evidence:
      "Doctor coverage analysis, shopping cart cleaning, thesis model simulation.",
  },
  {
    name: "Tableau",
    detail: "Dashboards on Tableau Public",
    evidence: "COVID-19 deaths and vaccinations dashboard.",
  },
  {
    name: "Statistics and modelling",
    detail: "Descriptive statistics, regression, differential equations",
    evidence: "Mathematics degree, SEAR thesis model with sensitivity analysis.",
  },
];

/** Names for the moving ticker. Only tools already listed in `skills` above. */
export const ticker = [
  "SQL",
  "SQL Server",
  "MySQL",
  "Window functions",
  "Excel",
  "Pivot tables",
  "Python",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "Seaborn",
  "Tableau",
  "Regression",
  "Differential equations",
];

/** Tools used in training or coursework but without a public project yet. */
export const familiar = [
  "Power BI",
  "Scikit-learn (basics)",
  "Git and GitHub",
  "HTML, CSS, JavaScript",
  "Node.js and REST APIs",
];
