import { EMAIL_LINK } from "@/content/contacts";
import ProfileLinks from "./ProfileLinks";

export default function ContactLinks() {
  return (
    <div className="pf-links ui">
      <a className="pf-link" href={EMAIL_LINK}>
        Email
      </a>
      <ProfileLinks />
    </div>
  );
}
