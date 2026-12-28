import { CV_FILE, EMAIL_LINK } from "@/content/contacts";
import Badge from "./Badge";
import SiteNav from "./SiteNav";

const facts = [
  { name: "In QA since", value: "2023" },
  { name: "English", value: "B1" },
  { name: "Works", value: "Remotely" },
];

export default function Hero() {
  return (
    <header className="pf-hero">
      <Badge />
      <SiteNav />
      <h1 className="display">Middle QA Engineer</h1>
      <p className="subtitle">I build AI agents that speed up testing</p>
      <p className="lead">
        Web, mobile and API testing, manual and automated. The agent prepares, I
        verify.
      </p>
      <div className="pf-actions">
        <a
          className="pf-button pf-button-primary action"
          href={CV_FILE}
          download
        >
          Download CV
        </a>
        <a className="pf-button action" href={EMAIL_LINK}>
          Email me
        </a>
      </div>
      <dl className="pf-facts">
        {facts.map(({ name, value }) => (
          <div key={name}>
            <dt className="small">{name}</dt>
            <dd className="label">{value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
