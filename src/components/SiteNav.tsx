import ThemeSwitch from "./ThemeSwitch";

export default function SiteNav() {
  return (
    <nav className="pf-nav ui" aria-label="Sections">
      <a href="#skills">Skills</a>
      <a href="#agents">AI agents</a>
      <a href="#cases">Case studies</a>
      <a href="#experience">Experience</a>
      <ThemeSwitch />
    </nav>
  );
}
