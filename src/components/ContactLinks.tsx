import { EMAIL_LINK, GITHUB_LINK, LINKEDIN_LINK } from "@/content/contacts";

export default function ContactLinks() {
  return (
    <div className="pf-links ui">
      <a className="pf-link" href={EMAIL_LINK}>
        Email
      </a>
      <a
        className="pf-link"
        href={LINKEDIN_LINK}
        target="_blank"
        rel="noopener"
      >
        LinkedIn
      </a>
      <a className="pf-link" href={GITHUB_LINK} target="_blank" rel="noopener">
        GitHub
      </a>
    </div>
  );
}
