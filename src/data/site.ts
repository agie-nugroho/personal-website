import { withBase } from "../lib/paths";

export const site = {
  name: "Agie Nugroho",
  initials: "AN",
  role: "Data Analyst",
  email: "agienugroho1671@gmail.com",
  phone: "+62 878-3801-3523",
  location: "Bekasi, Indonesia",
  github: "https://github.com/agie-nugroho",
  linkedin: "https://www.linkedin.com/in/agie-nugroho/",
  /** Drop the original CV here to replace the generated copy in public/. */
  cv: withBase("/cv/agie-nugroho-cv.pdf"),
  photo: withBase("/agi.png"),
  availability: "Looking for a data analyst role",
  description:
    "Agie Nugroho, Mathematics graduate from Universitas Jenderal Soedirman. Data cleaning and analysis projects in SQL, Python, Excel and Tableau.",
} as const;

export const nav = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
] as const;
