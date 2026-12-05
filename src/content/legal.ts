/*
 * Privacy Policy and Terms of Use (drafted 2026-12-05).
 *
 * Standard Indian website templates: Information Technology Act, 2000; IT (Reasonable Security Practices and
 * Procedures and Sensitive Personal Data or Information) Rules, 2011; IT (Intermediary Guidelines) Rules, 2021
 * grievance-officer practice; and the notice and rights in the Digital Personal Data Protection Act, 2023.
 * Written for what this site actually does: a contact form (Superfone CRM + Google Form + email), phone and
 * WhatsApp enquiries, job applications through Google Forms, hosting on Netlify, and no cookies or analytics.
 *
 * NOT LEGAL ADVICE. Have a lawyer review before launch.
 *
 * Anything we do not know is written as TO_CONFIRM(...). Never replace it with a guess (RULES.md, rule 1).
 * scripts/check-site.mjs warns while any TO_CONFIRM text is still on a built page.
 */
import { company } from "./site";

export const TO_CONFIRM = (what: string) => `[To confirm: ${what}]`;

// Name, GSTIN and address from the GST registration certificate (Form GST REG-06, issued 08/10/2025),
// Downloads/Directshelf/docs. The certificate spells the street "EAGAL STREET"; offer letters say Eagle Street.
export const legal = {
  entityName: "DirectShelf Private Limited",
  gstin: "29AALCD5841L1Z2",
  address: "No. 71, Eagle Street, Hosur Road, Bengaluru, Karnataka 560025",
  grievanceOfficer: {
    name: TO_CONFIRM("Grievance Officer name"),
    email: TO_CONFIRM("Grievance Officer email"),
  },
  lastUpdated: "5 December 2026",
};

export type LegalBlock = string | { list: string[] };
export type LegalSection = { heading: string; body: LegalBlock[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };

const who = `${legal.entityName} ("DirectShelf", "we", "us"), GSTIN ${legal.gstin}, with its principal place of business at ${legal.address}`;

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  intro:
    "This policy explains what personal data DirectShelf collects through directshelf.in and when you contact us, why we collect it, who we share it with, and the choices you have.",
  sections: [
    {
      heading: "1. Who we are",
      body: [
        `This website is run by ${who}. For anything in this policy, write to ${company.email} or to our Grievance Officer (section 10).`,
      ],
    },
    {
      heading: "2. What this policy covers",
      body: [
        "It covers personal data you share with us through this website, by phone, by WhatsApp or by email, and when you apply for a job with us. It does not cover the data of our clients' end customers that we handle while fulfilling orders; that is governed by our written agreement with each client.",
      ],
    },
    {
      heading: "3. Personal data we collect",
      body: [
        {
          list: [
            "Enquiries: your name, company, work email, mobile number and anything you write in the message box.",
            "Calls and WhatsApp messages: your number, the time of the call or message, and what you tell us. Calls through our business phone system may be recorded for quality and training.",
            "Job applications: the details you enter in our application form, such as your name, contact details, experience and a link to your resume or LinkedIn profile.",
            "Technical data: our hosting provider keeps standard server logs (IP address, browser type, pages requested and time) to run and secure the site.",
          ],
        },
        "This website does not use cookies, advertising trackers or analytics tools. If that changes, we will update this policy first.",
      ],
    },
    {
      heading: "4. Why we use it",
      body: [
        {
          list: [
            "To reply to your enquiry, understand your warehousing and fulfilment needs, and send you a proposal.",
            "To call or message you about your enquiry, and to follow up if you asked us to.",
            "To assess your job application and contact you about it.",
            "To keep the website secure, prevent misuse and meet our legal obligations.",
          ],
        },
        "We process this data with your consent, which you give when you submit a form or contact us, and for the legitimate uses the law allows. We do not sell your personal data, and we do not use it for unrelated marketing without your consent.",
      ],
    },
    {
      heading: "5. Who we share it with",
      body: [
        "Only with service providers who process it for us, under their own security and confidentiality terms:",
        {
          list: [
            "Google (Google Workspace and Google Forms): email, documents and form responses.",
            "Superfone: our customer relationship and business phone system, where enquiries are stored and calls are made.",
            "Netlify: hosting for this website.",
            "Meta (WhatsApp): when you choose to message us on WhatsApp.",
          ],
        },
        "We may also disclose data when the law requires it, for example to a court or a government authority.",
      ],
    },
    {
      heading: "6. Where your data is stored",
      body: [
        "Some of these providers store or process data on servers outside India. Where that happens, we rely on their contractual and security commitments, and we will follow any transfer restrictions notified under Indian law.",
      ],
    },
    {
      heading: "7. How long we keep it",
      body: [
        "We keep enquiry and application data only as long as we need it for the purpose it was collected, typically up to 24 months after our last contact with you, unless the law requires us to keep it longer. After that we delete it or make it anonymous.",
      ],
    },
    {
      heading: "8. How we protect it",
      body: [
        "Access is limited to the people in our team who need it. Our providers encrypt data in transit and at rest. No system is perfectly secure, so please do not send us passwords, payment card details or other sensitive information through the website.",
      ],
    },
    {
      heading: "9. Your rights",
      body: [
        "Under the Digital Personal Data Protection Act, 2023, you can ask us to:",
        {
          list: [
            "tell you what personal data we hold about you and how we use it;",
            "correct, complete or update it;",
            "erase it, where we no longer need it or you withdraw consent;",
            "stop processing it by withdrawing your consent at any time, as easily as you gave it;",
            "nominate someone to exercise these rights for you in the event of death or incapacity.",
          ],
        },
        `To use any of these rights, write to ${company.email} or to our Grievance Officer. We may need to confirm your identity first.`,
      ],
    },
    {
      heading: "10. Grievance Officer",
      body: [
        `${legal.grievanceOfficer.name}, Grievance Officer, ${who}. Email: ${legal.grievanceOfficer.email}.`,
        "We will acknowledge your complaint promptly and aim to resolve it within 30 days. If you are not satisfied with our response, you may approach the Data Protection Board of India.",
      ],
    },
    {
      heading: "11. Children",
      body: [
        "This website is meant for businesses and job seekers aged 18 and over. We do not knowingly collect personal data from children.",
      ],
    },
    {
      heading: "12. Changes to this policy",
      body: [
        "We may update this policy. The date at the top shows when it last changed. If a change materially affects how we use your data, we will say so on this page.",
      ],
    },
  ],
};

export const termsOfUse: LegalDoc = {
  title: "Terms of Use",
  intro:
    "These terms apply to your use of directshelf.in. By using this website, you agree to them. If you do not agree, please do not use the site.",
  sections: [
    {
      heading: "1. About us",
      body: [`This website is run by ${who}.`],
    },
    {
      heading: "2. Information only",
      body: [
        "The website describes our warehousing, fulfilment and related services. Nothing on it is an offer, quotation or contract. Our services are provided only under a separate written agreement, and that agreement prevails over anything on this website.",
      ],
    },
    {
      heading: "3. Accuracy",
      body: [
        "We work to keep the content accurate and current, including figures about our cities, space and clients, but we do not guarantee that it is complete or free of errors. Please confirm details with our team before relying on them.",
      ],
    },
    {
      heading: "4. Intellectual property",
      body: [
        "The DirectShelf name, logo, text, images and design of this website belong to us or our licensors. Client names and logos belong to their owners and are shown to identify brands we work with. You may view and share pages for personal or internal business use, but you may not copy, modify or republish the content for commercial purposes without our written permission.",
      ],
    },
    {
      heading: "5. Acceptable use",
      body: [
        "You agree not to:",
        {
          list: [
            "submit false, misleading or someone else's information through our forms;",
            "send spam, malicious code or automated requests to the website or its forms;",
            "try to gain unauthorised access to the website or the systems behind it;",
            "use the website in any way that breaks the law.",
          ],
        },
      ],
    },
    {
      heading: "6. Links to other websites",
      body: [
        "The website links to third-party sites such as LinkedIn, Instagram, WhatsApp and Google Forms. We do not control those sites and are not responsible for their content or privacy practices.",
      ],
    },
    {
      heading: "7. Disclaimer",
      body: [
        'The website is provided "as is" and "as available". To the extent the law allows, we disclaim all warranties, express or implied, about the website and its content.',
      ],
    },
    {
      heading: "8. Limitation of liability",
      body: [
        "To the extent the law allows, we are not liable for any indirect, incidental or consequential loss arising from your use of, or inability to use, the website or its content.",
      ],
    },
    {
      heading: "9. Privacy",
      body: ["How we handle personal data is explained in our Privacy Policy at directshelf.in/privacy."],
    },
    {
      heading: "10. Governing law",
      body: [
        "These terms are governed by the laws of India. The courts at Bengaluru, Karnataka have exclusive jurisdiction over any dispute arising from them.",
      ],
    },
    {
      heading: "11. Changes",
      body: [
        "We may update these terms. The date at the top shows when they last changed. Continuing to use the website after a change means you accept the updated terms.",
      ],
    },
    {
      heading: "12. Contact",
      body: [`Questions about these terms: ${company.email} or ${company.phone}.`],
    },
  ],
};
