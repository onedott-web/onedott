import Link from "next/link";
import { Container } from "@/components/common";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE_CONFIG } from "@/data/site";

export function ContactEnquirySection() {
  return (
    <section aria-labelledby="contact-form-heading" className="section-padding">
      <Container>
        <h2 id="contact-form-heading" className="sr-only">
          Project enquiry
        </h2>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
              <h3 className="font-display text-xl font-medium text-text">
                Prefer email?
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                Send your brief or questions directly to our studio inbox.
              </p>
              <p className="mt-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-base font-medium underline underline-offset-4"
                >
                  Email OneDott ({SITE_CONFIG.email})
                </a>
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
              <h3 className="font-display text-xl font-medium text-text">
                What happens next
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                We’ll review what you’ve shared and get in touch to discuss the
                scope and next steps.
              </p>
              <p className="mt-4 text-sm text-text-muted">
                Details submitted here are handled in line with our{" "}
                <Link
                  href="/privacy-policy"
                  className="underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
