/*
 * Careers (2026-12-05). One entry per role. A role goes live on /careers, gets its own page at
 * /careers/<slug>, a sitemap entry and Google for Jobs data (JobPosting) only when `draft` is false.
 *
 * To open a role: fill every field from the approved JD, paste the Google Form link into applyUrl,
 * set datePosted / validThrough, then set draft: false.
 * To close a role: set draft: true (or delete the entry). Its page then 404s and drops out of the sitemap.
 *
 * Never fill a field with a guess (RULES.md, rule 1). The two roles below are waiting for their JDs and form
 * links (Venky, 2026-12-05: "Senior Sales" and "BD Sales" are open; JDs and forms exist but were not found in
 * the project folder or Venky's connected Drive).
 *
 * Google Forms note: a "File upload" question forces applicants to sign in to a Google account. Ask for a
 * resume link or LinkedIn URL instead so nobody drops off.
 */

export type Role = {
  slug: string;
  title: string;
  team: string;
  location: string;
  /** Google for Jobs values: FULL_TIME, PART_TIME, CONTRACTOR, INTERN */
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "INTERN";
  experience: string;
  summary: string;
  sections: { heading: string; points: string[] }[];
  /** Google Form link (forms.gle/... or docs.google.com/forms/...) */
  applyUrl: string;
  /** ISO dates, e.g. "2026-12-05" */
  datePosted: string;
  validThrough: string;
  draft: boolean;
};

export const careersEmail = "hr@directshelf.in";

export const roles: Role[] = [
  {
    // Source: DirectShelf_Sales_Team_Job_Description_Rapid_Commerce.pdf (Downloads/Directshelf/jds), edited 2026-12-05
    // for the brand rules: "last-mile" and "dark stores" claims and "seamless" removed; the JD's "minimum 3-5 years"
    // line dropped because its header says 4-8 years (Venky to confirm which is right).
    slug: "senior-sales-manager",
    title: "Senior Sales Manager",
    team: "Sales and Business Development",
    location: "Bengaluru, Karnataka",
    employmentType: "FULL_TIME",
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
    applyUrl: "", // UNKNOWN: Google Form link for this role
    datePosted: "",
    validThrough: "",
    draft: true, // JD filled; waiting only for the Google Form link (then set datePosted, validThrough, draft: false)
  },
  {
    slug: "business-development-sales",
    title: "Business Development (Sales)",
    team: "Sales and Business Development",
    location: "Bengaluru, Karnataka",
    employmentType: "FULL_TIME",
    experience: "",
    summary: "",
    sections: [],
    applyUrl: "",
    datePosted: "",
    validThrough: "",
    draft: true, // waiting for the JD and the Google Form link
  },
];

export const openRoles = roles.filter((r) => !r.draft);
