/*
 * Careers (2026-12-05, Venky: "careers page should mention open roles: Senior Sales, Sales Lead, HR Ops ...
 * it should be a card and for applying they should mail the CV to us").
 *
 * One card per role on /careers. Applying = emailing a CV to careersEmail (the address the existing JDs use).
 * A role shows its full JD only when `sections` is filled from an approved DirectShelf JD. Never write JD text
 * from a guess (RULES.md, rule 1). To close a role, delete its entry.
 *
 * JDs on hand (Downloads/Directshelf/jds): only Senior Sales Manager is a DirectShelf JD. The other two files are
 * ZippStor JDs and stay off this site (RULES.md, rule 2). Sales Lead and HR Operations: JD not yet provided.
 */

export type Role = {
  slug: string;
  title: string;
  team: string;
  /** Leave blank when not stated in a JD */
  location: string;
  experience: string;
  summary: string;
  sections: { heading: string; points: string[] }[];
};

export const careersEmail = "hr@directshelf.in";

export const roles: Role[] = [
  {
    // Source: DirectShelf_Sales_Team_Job_Description_Rapid_Commerce.pdf, edited 2026-12-05 for the brand rules:
    // "last-mile" and "dark stores" claims and "seamless" removed; the JD's "minimum 3-5 years" line dropped because
    // its header says 4-8 years (Venky to confirm which is right).
    slug: "senior-sales-manager",
    title: "Senior Sales Manager",
    team: "Sales and Business Development",
    location: "Bengaluru",
    experience: "4 to 8 years",
    summary:
      "Win and grow warehousing and fulfilment clients for DirectShelf. You will find new brands, understand their storage and fulfilment needs, close commercial proposals and work with our operations team to onboard them smoothly. Reports to the Sales Head.",
    sections: [
      {
        heading: "What you will do",
        points: [
          "Identify and onboard new clients in warehousing, logistics and retail distribution.",
          "Build and maintain a strong pipeline of leads through networking, cold calling and market research.",
          "Understand each client's storage, fulfilment and logistics needs and propose the right DirectShelf solution.",
          "Negotiate and close commercial proposals in line with company pricing and profitability guidelines.",
          "Work with operations and warehouse teams so every client requirement is delivered as agreed.",
          "Run client visits, warehouse walkthroughs and regular performance reviews.",
          "Keep accurate records of sales activity, client communication and pipeline progress in the CRM.",
          "Meet monthly and quarterly sales targets set by management.",
          "Track market trends, competitor offerings and pricing benchmarks in logistics and warehousing.",
        ],
      },
      {
        heading: "What you bring",
        points: [
          "4 to 8 years in sales or business development, ideally at a logistics, warehousing or 3PL company.",
          "A graduate degree; an MBA in business, logistics or supply chain management is a plus.",
          "A strong grasp of B2B sales and client relationship management.",
          "Clear communication, negotiation and presentation skills.",
          "Comfort with MS Office and CRM tools.",
          "Self-driven and target-oriented, able to work independently.",
          "Experience working with operations, finance and client service teams.",
        ],
      },
      {
        heading: "Backgrounds we value",
        points: [
          "Warehousing, 3PL or fulfilment centres",
          "E-commerce or retail distribution",
          "Logistics service providers",
          "Quick commerce platforms",
        ],
      },
      {
        heading: "Compensation",
        points: ["Competitive salary with performance-based incentives and room to grow in a fast-scaling team."],
      },
    ],
  },
  {
    slug: "sales-lead",
    title: "Sales Lead",
    team: "Sales and Business Development",
    location: "",
    experience: "",
    summary: "",
    sections: [], // JD not yet provided
  },
  {
    slug: "hr-operations",
    title: "HR Operations",
    team: "Human Resources",
    location: "",
    experience: "",
    summary: "",
    sections: [], // JD not yet provided
  },
];

/** mailto link with the role in the subject, so applications are easy to sort in the inbox */
export const applyHref = (title: string) =>
  `mailto:${careersEmail}?subject=${encodeURIComponent(`Application: ${title}`)}&body=${encodeURIComponent(
    `Hi DirectShelf team,\n\nI would like to apply for the ${title} role. My CV is attached.\n\nName:\nPhone:\nCurrent location:\nYears of experience:\n`,
  )}`;
