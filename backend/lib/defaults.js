/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
// Content shown until the admin saves their own. Also used when no database is configured,
// so the public site always renders something useful.
export const DEFAULT_PROJECT = {
  title: "Fintarg",
  subtitle: "Personal & Business Finance OS",
  eyebrow: "Sri Lanka's Modern Financial OS",
  summary:
    "Eliminate cashflow surprises. Track recurring burn, automate daily savings goals, and manage your complete wealth portfolio with confidence.",
  overviewHeading: "One financial workspace. Complete financial clarity.",
  overview:
    "Fintarg connects personal and business financial management, including ledgers, cashflow analysis, savings goals, salary planning, business operations, and supported records.",
  liveUrl: "https://fintarg-official.vercel.app/welcome",
  facts: [
    { label: "Product", value: "Personal & Business Finance OS" },
    { label: "Company", value: "Raxwo (Pvt) Ltd" },
    { label: "Platform", value: "Responsive financial web application" },
    { label: "Audience", value: "Sri Lankan individuals, professionals, and small businesses" },
  ],
  features: [
    { title: "Financial dashboard", description: "Review liquidity, income, expenses, budgets, and financial health." },
    { title: "Financial ledger", description: "Manage accounts, cards, transactions, loans, finance payments, and pawned items." },
    { title: "Analysis and forecasts", description: "Explore spending, cashflow forecasts, and supported financial indicators." },
    { title: "Goals", description: "Set targets, record contributions, and monitor progress." },
    { title: "Salary and payday", description: "Organize employment, salary, and payday planning." },
    { title: "Business workspace", description: "Manage company and branch financial records." },
    { title: "Advanced tools", description: "Organize agreements, medical records, documents, letters, and reminders." },
    { title: "Responsive experience", description: "Use Fintarg on phones, tablets, and desktops." },
  ],
  technologies: [
    { name: "Next.js", category: "Frontend" },
    { name: "React", category: "Frontend" },
    { name: "TypeScript", category: "Language" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "MongoDB", category: "Database" },
    { name: "Vercel", category: "Hosting" },
  ],
  responsibilities: [
    "Financial workspace design", "Responsive UI", "REST API", "MongoDB data layer", "JWT authentication", "Testing and deployment",
  ],
  outcomes: [],
};
export const DEFAULT_SETTINGS = {
  ownerName: "",
  contactEmail: "",
  socialLinks: [],
  seoTitle: "Fintarg — Personal & Business Finance OS",
  seoDescription:
    "Official portfolio for Fintarg, Sri Lanka's modern financial OS for personal, salary, and business financial management.",
};
export const DEFAULT_CATEGORY_NAMES = ["Personal", "Business", "Planning", "Advanced"];
export const DEFAULT_CATEGORIES = DEFAULT_CATEGORY_NAMES.map((name, i) => ({
  id: `default-${i}`,
  name,
  slug: name.toLowerCase(),
  displayOrder: i,
  isVisible: true,
}));
