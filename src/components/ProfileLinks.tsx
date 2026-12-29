import { GITHUB_LINK, LINKEDIN_LINK } from "@/content/contacts";

export default function ProfileLinks() {
  return (
    <>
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
    </>
  );
}
