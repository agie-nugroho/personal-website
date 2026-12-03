export type ProjectLink = {
  label: string;
  href: string;
  kind: "code" | "dashboard";
};

export type Project = {
  slug: string;
  title: string;
  /** One sentence: the question the project set out to answer. */
  question: string;
  /** Short summary for the list view and meta description. */
  summary: string;
  data: string;
  method: string[];
  /** Only findings that are visible in the notebook, query or workbook. */
  findings?: string[];
  /** A single number taken directly from the analysis output. */
  figure?: { value: string; label: string; ratio?: { part: number; whole: number } };
  limits?: string;
  tools: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "healthcare-workforce",
    title: "Doctor coverage in Central Java",
    question:
      "Which regencies and cities in Central Java have at least one doctor per 1,000 residents?",
    summary:
      "Exploratory analysis of 2022 health workforce data for 35 regencies and cities, comparing doctor counts with population.",
    data:
      "Central Java health workforce counts for 2022: population and the number of health workers by type (nutritionists, pharmacy staff, midwives, nurses, dentists, specialists and general practitioners) for each of the 35 regencies and cities.",
    method: [
      "Checked the table for missing values and duplicate rows before calculating anything.",
      "Added general practitioners, specialists and dentists into one doctor count per region.",
      "Calculated doctors per 1,000 residents and compared each region with a threshold of 1.",
      "Plotted totals by worker type and ranked the regions by doctor ratio with Matplotlib and Seaborn.",
    ],
    findings: [
      "Only 4 of the 35 regions reach one doctor per 1,000 residents: Kota Semarang, Kota Surakarta, Kota Magelang and Kota Salatiga.",
      "All four are cities. None of the 29 regencies reaches the threshold.",
      "Province-wide, there are 0.49 doctors per 1,000 residents: 18,010 doctors for about 37 million people.",
    ],
    figure: {
      value: "4 of 35",
      label: "regions with at least one doctor per 1,000 residents",
      ratio: { part: 4, whole: 35 },
    },
    limits:
      "The doctor count includes dentists, so the ratios are slightly higher than for medical doctors alone. The 1-per-1,000 threshold is a simple benchmark, and the analysis does not account for patients who travel to a neighbouring city for care.",
    tools: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    links: [
      {
        label: "Notebook on GitHub",
        href: "https://github.com/agie-nugroho/healthcare-workforce-analysis-python",
        kind: "code",
      },
    ],
  },
  {
    slug: "shopping-cart-wrangling",
    title: "Shopping cart data cleaning",
    question:
      "What has to be fixed in a four-table e-commerce dataset before anyone can analyse it?",
    summary:
      "Assessing and cleaning customer, order, product and sales tables in Pandas, then exporting clean CSV files.",
    data:
      "Four CSV tables from an online shop: customers (1,007 rows), orders (1,000), products (1,266) and sales line items (5,000).",
    method: [
      "Assessed each table with info(), describe(), and missing-value and duplicate checks.",
      "Removed duplicate customer and product IDs.",
      "Filled missing gender values with the existing \"Prefer not to say\" category rather than guessing.",
      "Rebuilt missing sale totals as price per unit × quantity.",
      "Converted order and delivery dates from text to datetime and exported the cleaned tables.",
    ],
    findings: [
      "7 duplicate customer IDs and 6 duplicate product IDs.",
      "19 sales rows had no total price. All 19 could be rebuilt from unit price and quantity, so no rows were dropped.",
      "One customer's age was recorded as 700. I flagged it as an entry error; it still needs a decision before age is used in any analysis.",
    ],
    figure: {
      value: "19",
      label: "missing sale totals rebuilt instead of dropped",
    },
    tools: ["Python", "Pandas", "NumPy"],
    links: [
      {
        label: "Notebook on GitHub",
        href: "https://github.com/agie-nugroho/shopping-cart-data-wrangling",
        kind: "code",
      },
    ],
  },
  {
    slug: "nashville-housing",
    title: "Nashville housing data cleaning",
    question:
      "How do you make a housing sales table consistent enough to query reliably?",
    summary:
      "Cleaning the public Nashville housing dataset in SQL Server: dates, missing addresses, split address fields and duplicate sales.",
    data: "Nashville housing sales records (public dataset), imported into SQL Server.",
    method: [
      "Converted the sale date to a proper DATE column.",
      "Filled missing property addresses with a self-join on ParcelID, copying the address from another sale of the same parcel.",
      "Split property and owner addresses into street, city and state with SUBSTRING, CHARINDEX and PARSENAME.",
      "Standardised the SoldAsVacant field from Y/N to Yes/No with CASE WHEN.",
      "Found duplicate sales with ROW_NUMBER() inside a CTE and removed them.",
    ],
    findings: [
      "Missing property addresses did not have to be dropped: the same parcel appears in other sales with the address filled in, so the self-join could recover them.",
    ],
    tools: ["SQL Server", "T-SQL"],
    links: [
      {
        label: "SQL script on GitHub",
        href: "https://github.com/agie-nugroho/Nashville-Housing-Data-Cleaning",
        kind: "code",
      },
    ],
  },
  {
    slug: "covid-19-exploration",
    title: "COVID-19 deaths and vaccinations",
    question:
      "How do infection, death and vaccination rates compare across countries and continents?",
    summary:
      "SQL exploration of global COVID-19 deaths and vaccinations, with the results published as a Tableau dashboard.",
    data:
      "Two global COVID-19 tables, deaths and vaccinations, joined on location and date.",
    method: [
      "Calculated death percentage (deaths ÷ cases) and the share of each population infected.",
      "Ranked countries and continents by infection rate and by death count.",
      "Built a rolling vaccination count with SUM() OVER (PARTITION BY location ORDER BY date).",
      "Used a CTE and a temp table to turn the rolling count into percent vaccinated, and saved a view for visualisation.",
      "Exported four summary tables to Tableau and published the dashboard on Tableau Public.",
    ],
    tools: ["SQL Server", "Window functions", "Tableau"],
    links: [
      {
        label: "SQL on GitHub",
        href: "https://github.com/agie-nugroho/COVID-19-Data-Exploration",
        kind: "code",
      },
      {
        label: "Tableau dashboard",
        href: "https://public.tableau.com/app/profile/agie.nugroho/viz/CovidGlobalAnalytics/Dashboard1?publish=yes",
        kind: "dashboard",
      },
    ],
  },
  {
    slug: "fifa-player-analytics",
    title: "FIFA World Cup player dashboard",
    question:
      "Which players and teams contribute most once goals, assists, appearances and minutes are viewed together?",
    summary:
      "An Excel dashboard built on pivot tables for comparing World Cup players and national teams.",
    data: "FIFA World Cup player statistics: goals, assists, appearances and minutes played.",
    method: [
      "Cleaned and reshaped the player table in Excel.",
      "Built pivot tables that aggregate goals, assists, appearances and minutes by player and by team.",
      "Combined the pivots into one dashboard with filters for team and player.",
    ],
    tools: ["Excel", "Pivot tables"],
    links: [
      {
        label: "Workbook on GitHub",
        href: "https://github.com/agie-nugroho/Fifa-World-Cup-Player-Analytics",
        kind: "code",
      },
    ],
  },
];
