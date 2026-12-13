import IndexCard from "./IndexCard";
import ContactForm from "./ContactForm";
import { contact } from "../data/content";

export default function Contact() {
  return (
    <IndexCard id="contact" nav="contact">
      <span className="section-index">{contact.index}</span>

      <div className="contact-grid">
        <div className="contact-left">
          <div>
            <h2 className="contact-lead">{contact.title}</h2>
            <p className="contact-note">{contact.note}</p>
          </div>

          <div className="contact-links">
            {contact.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="contact-link-row"
                {...(link.external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                <span className="contact-link-meta">
                  <span className="contact-link-label">{link.label}</span>
                  <span className="contact-link-value">{link.value}</span>
                </span>
                <span className="contact-arrow" aria-hidden="true">
                  ←
                </span>
              </a>
            ))}
          </div>
        </div>

        <ContactForm />

        <p className="contact-footer-copy">{contact.footer}</p>
      </div>
    </IndexCard>
  );
}
