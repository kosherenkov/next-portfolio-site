import ProfileLinks from "./ProfileLinks";
import ThemeSwitch from "./ThemeSwitch";

export default function SiteNav() {
  return (
    <nav className="pf-nav ui" aria-label="Sections and contacts">
      <div className="pf-nav-sections">
        <a href="#skills">Skills</a>
        <a href="#agents">AI agents</a>
        <a href="#cases">Case studies</a>
        <a href="#experience">Experience</a>
      </div>
      <div className="pf-nav-contacts">
        <ProfileLinks />
      </div>
      <ThemeSwitch />
    </nav>
  );
}
