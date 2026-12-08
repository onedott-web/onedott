export const SITE_CONFIG = {
  name: "OneDott",
  url: "https://onedott.com",
  tagline: "OneDott is a web design and development studio.",
  description:
    "OneDott creates websites, online stores, and custom web applications tailored to how your business works.",
  email: "hello@onedott.com",
  navLinks: [
    { href: "/", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
  ],
  ctaLink: { href: "/contact", label: "Start a project" },
  footerLinks: [
    { href: "/", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy-policy", label: "Privacy Policy" },
  ],
};

export const SERVICES = [
  {
    id: "websites",
    title: "Website design and development",
    shortDescription:
      "A new website structured around your content, responsive pages, and the actions visitors need to take.",
    headline: "A website people can use with confidence.",
    description:
      "We structure your content, design responsive pages, and build the site around the actions visitors need to take.",
    deliverables: ["Landing pages", "Business websites", "Site redesigns"],
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    shortDescription:
      "An online store built around the buying journey, from product discovery through checkout.",
    headline: "An online store built around the buying journey.",
    description:
      "Help customers browse products, choose the right option, and complete checkout.",
    deliverables: [
      "Product and category pages",
      "Cart and checkout flows",
      "Payment and shipping integrations",
    ],
  },
  {
    id: "web-apps",
    title: "Custom web applications",
    shortDescription:
      "Interfaces and tools built around your team's daily workflow, from portals to dashboards.",
    headline: "Web apps built around your workflow.",
    description:
      "We design interfaces for the work your team does every day, from customer portals to dashboards and internal tools.",
    deliverables: ["Customer portals", "Operational dashboards", "Internal tools"],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover the goals",
    description: "Align on audience, core requirements, and project scope.",
    deliverable: "Project scope",
  },
  {
    step: "02",
    title: "Design the experience",
    description: "Plan page structure, user flows, and visual interface.",
    deliverable: "Screens or prototype",
  },
  {
    step: "03",
    title: "Build and test",
    description: "Develop responsive pages, integrations, and interactions.",
    deliverable: "Testable build",
  },
  {
    step: "04",
    title: "Launch and hand over",
    description: "Deploy to production and hand over documentation and access.",
    deliverable: "Agreed handover",
  },
];

export const HOME_FAQS = [
  {
    question: "Can you redesign an existing website?",
    answer:
      "Yes. Share the current site and the problems you want to solve. We’ll discuss what to keep and what needs to change.",
  },
  {
    question: "Can you help if I’m still planning the project?",
    answer:
      "Yes. We can discuss your audience, the main features, and what to include in the first release.",
  },
  {
    question: "How much will the project cost?",
    answer:
      "The scope depends on the number of pages, required features, integrations, and content. Share what you have in mind so we can discuss a quote.",
  },
  {
    question: "Can I update the website after launch?",
    answer:
      "Tell us what you need to edit regularly. We can discuss the right editing setup and include it in the project scope.",
  },
];
