// All of the site's words live here. Edit this file to change what the site says.
// Style: labels, headings, buttons and tags use Title Case; sentences stay as sentences.
// Everything here comes from the résumé; don't add figures or findings that aren't in it.

export const profile = {
  first: "Nazia",
  last: "Quadri",
  initials: "NQ",
  handle: "nazia",
  location: "Dallas, Texas",
  roles: ["Data Analytics", "Business Intelligence", "Healthcare Data", "Business Analytics & AI"],
  // The sentence under the name at the top of the page. `accent` is the word drawn in gold.
  headline: { before: "Turning messy data into ", accent: "answers", after: " people can act on." },
  // The same line as the console prints it (whoami).
  tagline: "Turning Messy Data Into Answers People Can Act On.",
  bio: [
    "I'm a Business Analytics & Artificial Intelligence student at UT Dallas with a minor in Healthcare Management, focused on the work between raw data and a decision: cleaning it, modeling it, and reporting it clearly.",
    "Right now I'm a Contract Data Analyst at Vizient, supporting contract managers with pricing and financial analysis. I also run digital operations and analytics at Blue Ocean Sports, and before that I kept patient records accurate and HIPAA-compliant at Wellness Care Pediatrics.",
  ],
  email: "nazia.quadri05@gmail.com",
  linkedin: { label: "linkedin.com/in/nazia-quadri", url: "https://www.linkedin.com/in/nazia-quadri" },
  // Add a GitHub link like this and a GitHub card appears in Contact:
  // github: { label: "github.com/your-name", url: "https://github.com/your-name" },
  github: null,
  // Shown above the name, next to a pulsing dot.
  current: { role: "Contract Data Analyst", org: "Vizient" },
  // The query "typed" above the row of key numbers, and the result printed after it. Keep
  // the row count in step with `stats` below.
  boot: { command: "> SELECT * FROM nazia.highlights;", result: "✓ 4 Rows Returned" },
  // Optional. Which square of the stored photo to show in the round picture, in pixels of the original
  // image: { x, y, size, width } where the square starts at (x, y), is `size` pixels on each
  // side, and `width` is the full image width. Without it the photo is centered and cropped.
  // The stored photo (1206 x 1327) is a round picture on a black background; this square sits
  // just inside that circle, so none of the black shows.
  photoCrop: { x: 136, y: 157, size: 933, width: 1206 },
  contactNote: "Open to data analytics and business intelligence opportunities. The fastest way to reach me is email.",
  footer: "Built With Curiosity and Clean Data",
};

// The row of key numbers at the bottom of the hero. `decimals` keeps a decimal place while
// the number counts up.
export const stats = [
  { value: 2.1, decimals: 1, suffix: "M+", label: "Views Analyzed" },
  { value: 500, suffix: "+", label: "SKUs Cleaned And Managed" },
  { value: 32, suffix: "%", label: "Higher Conversions Tied To Short-Form Content" },
  { value: 95, suffix: "%+", label: "Patient Record Accuracy" },
];

export const education = {
  school: "The University of Texas at Dallas",
  degree: "B.S. Business Analytics and Artificial Intelligence",
  minor: "Healthcare Management",
  when: "Expected May 2027",
  gpa: "", // shown as a pill when filled in
  courses: [], // shown as a list when filled in
  orgs: [
    { name: "AI Leadership & Integrated Analytics Scholars Club", role: "Member", when: "Jan 2026" },
    { name: "AI Biz Club", role: "Member", when: "Jan 2026" },
  ],
  languages: ["English", "Urdu", "Hindi"],
};

export const experience = [
  {
    role: "Contract Data Analyst",
    org: "Vizient",
    place: "Irving, TX",
    when: "Oct 2026 – Present",
    current: true,
    featured: true, // its panel gets the color wash
    points: [
      "Support Contract Managers through pricing and financial analysis, contract utilization monitoring, and routine business reviews.",
      "Assist with database and reporting development; compile analysis summaries and recommendations for internal and external stakeholders.",
      "Conduct internal audits to verify contract clarity and accuracy, and process amendments supporting line-item changes.",
      "Support benchmarking and market research projects; standardize tools and procedures for data collection and reporting.",
    ],
    tags: ["Pricing Analysis", "Financial Analysis", "Contract Audits", "Benchmarking", "Reporting"],
  },
  {
    role: "Digital Operations & Data Analytics Specialist",
    org: "Blue Ocean Sports",
    place: "Richardson, TX",
    when: "Nov 2024 – Present",
    current: true,
    points: [
      "Built sales and operational analytics reports tracking 150+ videos, orders, and inventory to improve operational visibility.",
      "Analyzed a dataset of 2.1M+ views, identifying short-form content associated with 28% higher views and 32% higher conversions.",
      "Managed and cleaned inventory data across 500+ SKUs to improve reporting accuracy and reduce errors.",
      "Applied customer and marketing analytics to inventory workflows to support demand forecasting and follower growth.",
    ],
    tags: ["Sales Analytics", "Marketing Analytics", "Inventory Data", "Demand Forecasting"],
  },
  {
    role: "Healthcare Data Entry & Record Keeping",
    org: "Wellness Care Pediatrics",
    place: "Richardson, TX",
    when: "Aug 2024 – Nov 2024",
    points: [
      "Processed 100+ patient records using EHR systems and maintained over 95% accuracy across patient files, appointments, and insurance documentation.",
      "Digitized and structured 500+ records to improve accessibility and workflow efficiency.",
      "Applied HIPAA compliance, data minimization, and access-control practices, reducing unnecessary data entry by 20%.",
    ],
    tags: ["EHR Systems", "HIPAA", "Data Quality", "Record Digitization"],
  },
];

// Each project is a card: a colored top with its kind, date and one small visual, then its
// title, `points` and tools. The visual is whichever of these is present:
//   figures: [{ value, label }]            big numbers
//   steps: ["A", "B"]                      a left-to-right flow
//   facets: { label, items: ["A", "B"] }   a labeled list
export const projects = [
  {
    file: "Case Competition",
    title: "Business Analytics Case Competition",
    when: "Mar 2026",
    tools: ["Excel Pivot Tables", "Tableau"],
    points: [
      "Analyzed a dataset of 10K+ rows to identify product returns.",
      "Presented recommendations to an executive audience, projecting a 15% reduction in returns and 40% lower costs.",
    ],
    figures: [
      { value: "15%", label: "Projected Reduction In Returns" },
      { value: "40%", label: "Projected Lower Costs" },
    ],
  },
  {
    file: "SQL Analysis",
    title: "Healthcare Data SQL Analysis",
    when: "Nov 2025",
    tools: ["SQL", "Excel", "Power BI"],
    points: [
      "Queried patient datasets to identify relationships between treatments and outcomes.",
      "Retrieved targeted data subsets and created structured datasets to support reporting and decision-making.",
    ],
    steps: ["Query", "Subset", "Structure", "Report"],
  },
  {
    file: "Dashboard",
    title: "TikTok & Social Media Analytics Dashboard",
    when: "Sept 2025",
    tools: ["Power BI", "Excel"],
    points: [
      "Built interactive Power BI dashboards analyzing engagement, growth, and content performance.",
      "Identified posting-time and content-type trends to guide engagement and content strategy.",
    ],
    facets: {
      label: "What It Analyzes",
      items: ["Engagement", "Growth", "Content Performance", "Posting Time", "Content Type"],
    },
  },
];

export const skills = [
  { group: "Analytics & BI", items: ["Excel", "Power BI", "Tableau"] },
  { group: "Programming & Data", items: ["SQL", "Python", "R", "Java", "Apache Spark"] },
  { group: "Data Platforms & Infrastructure", items: ["Snowflake", "AWS", "RStudio", "Linux", "Microsoft Office Suite"] },
  { group: "Methodologies", items: ["ETL / ELT Pipelines", "Dimensional Data Modeling", "Star Schema"] },
];

export const certifications = [
  { name: "Power BI Data Analyst", issuer: "Microsoft" },
  { name: "Data Analytics", issuer: "Google" },
  { name: "Introduction to Data Engineering", issuer: "IBM" },
  { name: "Health Informatics", issuer: "Johns Hopkins" },
  { name: "Data Warehousing Workshop Badge", issuer: "Snowflake" },
];

// Shown under the certifications as "Currently Learning" when it has entries, e.g.
// { name: "SnowPro Core", issuer: "Snowflake", status: "In Progress", detail: "Studying for the exam." }
export const learning = [];

// Recommendations. The section appears once there is at least one entry, e.g.
// { name, title, relationship, source: "LinkedIn", quote: "..." }. An entry with an empty
// `quote` shows as a "pending" card while editing and is left out of exported files.
export const recommendations = [];
