export const PROJECT_CATEGORIES = [
  "All",
  "Websites",
  "E-commerce",
  "Web apps",
];

export const PROJECTS = [
  {
    slug: "sealforge",
    name: "SealForge",
    category: "Websites",
    featured: true,
    client: "SealForge",
    role: "Design & Front-end Development",
    date: "Pending confirmation",
    teamCredits: "OneDott",
    stack: ["Next.js", "Tailwind CSS"],
    liveUrl: "",
    summary:
      "SealForge is a rotating equipment manufacturer. The site redesign made product categories easier to browse and gave visitors a clear route to send an enquiry.",
    challenge:
      "Industrial buyers struggled to locate specific rotating equipment categories and technical specifications, leading to drop-offs before reaching the enquiry form.",
    approach: [
      {
        title: "Clear category hierarchy",
        description:
          "Reorganized product families around how engineers and procurement teams search for parts.",
      },
      {
        title: "Direct enquiry pathways",
        description:
          "Placed contextual enquiry calls to action alongside product specifications rather than burying them on a single contact page.",
      },
    ],
    shipped: [
      "Structured product category directory",
      "Responsive marketing and specification pages",
      "Streamlined enquiry routing",
    ],
    outcome:
      "Gave visitors a clearer path from product discovery to technical enquiry. Scope and attribution pending final launch confirmation.",
  },
  {
    slug: "wheyer",
    name: "Wheyer",
    category: "E-commerce",
    featured: false,
    client: "Wheyer",
    role: "E-commerce Design & Development",
    date: "Pending confirmation",
    teamCredits: "OneDott",
    stack: ["Next.js", "E-commerce Integration"],
    liveUrl: "",
    summary:
      "An online storefront designed to simplify product comparison, variant selection, and mobile checkout.",
    challenge:
      "Shoppers on mobile devices faced friction when comparing flavours, sizes, and nutritional details before adding items to their cart.",
    approach: [
      {
        title: "Guided product selection",
        description:
          "Simplified variant and pack-size selection with clear pricing and stock visibility.",
      },
      {
        title: "Focused checkout flow",
        description:
          "Reduced unnecessary steps between cart review and order confirmation.",
      },
    ],
    shipped: [
      "Responsive product and collection pages",
      "Variant selector and slide-over cart",
      "Checkout and payment integration",
    ],
    outcome:
      "Delivered a cleaner buying journey tailored for mobile shoppers. Details pending final launch confirmation.",
  },
  {
    slug: "glowison",
    name: "Glowison",
    category: "Websites",
    featured: false,
    client: "Glowison",
    role: "Website Design & Build",
    date: "Pending confirmation",
    teamCredits: "OneDott",
    stack: ["Next.js", "CSS"],
    liveUrl: "",
    summary:
      "A company website presenting Glowison's product lines and services with clear navigation for trade and retail visitors.",
    challenge:
      "Visitors needed an accessible overview of offerings and an easier way to contact the team across desktop and mobile.",
    approach: [
      {
        title: "Content-first page architecture",
        description:
          "Structured core pages so visitors can scan offerings and move directly to contact.",
      },
      {
        title: "Responsive layout system",
        description:
          "Ensured consistent readability and navigation across mobile and desktop viewports.",
      },
    ],
    shipped: [
      "Multi-page company website",
      "Responsive navigation and product overview pages",
      "Contact and enquiry workflow",
    ],
    outcome:
      "Established a clear web presence ready for ongoing content updates. Details pending final launch confirmation.",
  },
  {
    slug: "glowison-erp",
    name: "Glowison ERP",
    category: "Web apps",
    featured: false,
    client: "Glowison",
    role: "UI Architecture & Web App Development",
    date: "Pending confirmation",
    teamCredits: "OneDott",
    stack: ["React", "Next.js"],
    liveUrl: "",
    summary:
      "An internal web application built to organize daily operations, inventory tracking, and team workflows in one interface.",
    challenge:
      "Staff relied on disconnected spreadsheets and manual updates across departments, slowing down order tracking and reporting.",
    approach: [
      {
        title: "Task-focused operational views",
        description:
          "Designed screens around daily staff workflows so common actions take fewer steps.",
      },
      {
        title: "Consistent data tables and forms",
        description:
          "Standardized input validation, status badges, and keyboard navigation across modules.",
      },
    ],
    shipped: [
      "Role-based operational dashboard",
      "Inventory and order management views",
      "Internal reporting workflows",
    ],
    outcome:
      "Consolidated core operational workflows into a single browser-based tool. Details pending final launch confirmation.",
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug) || null;
}

export function getNextProject(currentSlug) {
  const index = PROJECTS.findIndex((project) => project.slug === currentSlug);
  if (index === -1 || PROJECTS.length < 2) return null;
  return PROJECTS[(index + 1) % PROJECTS.length];
}
