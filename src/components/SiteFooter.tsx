import { DATE_BUG } from "@/content/bugs";
import ContactLinks from "./ContactLinks";
import { PlantedBug } from "./bugs/PlantedBugs";

export default function SiteFooter() {
  return (
    <footer className="pf-footer">
      <h2 className="title">Let’s talk</h2>
      <p className="pf-footer-date small">
        Updated <PlantedBug index={DATE_BUG} />
      </p>
      <ContactLinks />
    </footer>
  );
}
