export type Experience = {
  period: string;
  title: string;
  org: string;
  location?: string;
  kind: "Education" | "Internship" | "Thesis" | "Student association";
  summary?: string;
  points: string[];
};

/** Newest first: ordered by end date, and by start date when two end together. */
export const experience: Experience[] = [
  {
    period: "2025 – 2026",
    title: "Thesis: a SEAR model of TikTok addiction",
    org: "Universitas Jenderal Soedirman",
    kind: "Thesis",
    points: [
      "Modelled TikTok addiction among university students as a SEAR compartment model built from differential equations.",
      "Solved the model numerically with the Runge–Kutta method in Python and plotted how each group changes over time.",
      "Ran a sensitivity analysis to see which parameters move the results most.",
    ],
  },
  {
    period: "Aug 2022 – Jun 2026",
    title: "Bachelor of Mathematics (S.Mat.)",
    org: "Universitas Jenderal Soedirman",
    location: "Purwokerto",
    kind: "Education",
    summary: "GPA 3.80 / 4.00.",
    points: [
      "Coursework in statistics, probability, linear algebra, mathematical modelling, numerical methods, operations research and differential equations.",
      "10+ academic projects in statistics, data analysis, regression and mathematical modelling.",
    ],
  },
  {
    period: "Jan – Feb 2025",
    title: "Data Processing Intern",
    org: "BPS Kota Bekasi (Statistics Indonesia)",
    location: "Bekasi",
    kind: "Internship",
    points: [
      "Processed, cleaned and validated 50+ statistical survey datasets in Microsoft Excel.",
      "Checked every dataset for completeness and consistency against BPS standards before it moved on.",
      "Helped prepare the statistical reports built from those datasets.",
    ],
  },
  {
    period: "Feb 2024 – Jan 2025",
    title: "Head of Advocacy",
    org: "HIMATIKA, Mathematics Student Association",
    location: "Purwokerto",
    kind: "Student association",
    points: [
      "Led a four-person division and worked with 10+ other divisions on the association's programmes.",
      "Organised a course selection briefing with faculty staff, attended by about 150 students.",
      "Followed up students' academic and administrative complaints with the department.",
    ],
  },
  {
    period: "Feb 2023 – Jan 2024",
    title: "Advocacy staff",
    org: "HIMATIKA, Mathematics Student Association",
    location: "Purwokerto",
    kind: "Student association",
    points: [
      "Answered 100+ student questions about academic and administrative issues.",
      "Helped run re-registration for more than 150 new students.",
    ],
  },
];
