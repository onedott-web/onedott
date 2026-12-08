import { Container } from "@/components/common";
import { SITE_CONFIG } from "@/data/site";

const POLICY_SECTIONS = [
  {
    title: "Who operates the site",
    body: `This website is operated by ${SITE_CONFIG.name}. For privacy-related questions, contact ${SITE_CONFIG.email}. Launch blocker: confirm legal entity name, registered studio email, and effective date before publishing.`,
  },
  {
    title: "Information we receive",
    body: "When you submit the project enquiry form, we receive the details you enter—such as your name, email address, company, project scope, and message—alongside standard technical request data.",
  },
  {
    title: "How information is used",
    body: "Information submitted through the contact form is used to review your project enquiry, reply to your message, and discuss potential scope and collaboration.",
  },
  {
    title: "Cookies and analytics",
    body: "Launch blocker: confirm whether analytics or cookies are enabled in production and document each tool and purpose here before launch.",
  },
  {
    title: "Service providers",
    body: "Launch blocker: confirm and list the hosting, email delivery, and form-handling providers used in production prior to launch.",
  },
  {
    title: "Retention and requests",
    body: `Enquiry details are retained only as long as needed to respond and manage studio communications. You can request access, correction, or deletion by emailing ${SITE_CONFIG.email}. Launch blocker: confirm exact retention period.`,
  },
  {
    title: "Updates and contact",
    body: `This policy will be updated whenever our practices change. Launch blocker: confirm last updated date and verified privacy contact details (${SITE_CONFIG.email}).`,
  },
];

export function PrivacyContentSection() {
  return (
    <section
      aria-labelledby="privacy-sections-heading"
      className="section-padding"
    >
      <Container>
        <h2 id="privacy-sections-heading" className="sr-only">
          Policy details
        </h2>
        <div className="max-w-3xl space-y-10">
          {POLICY_SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-2xl font-medium text-text">
                {section.title}
              </h2>
              <p className="mt-3 text-base text-text-muted">{section.body}</p>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
