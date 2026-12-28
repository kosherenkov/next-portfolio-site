import { COUNTER_BUG } from "@/content/bugs";
import { BugList, PlantedBug } from "./bugs/PlantedBugs";

export default function BugReports() {
  return (
    <section className="pf-section pf-section-tint" id="bugs">
      <div className="pf-bugs">
        <div>
          <h2 className="title">Bug reports</h2>
          <p className="pf-intro lead">
            I left three small bugs on this page on purpose. Each has a wavy
            line under it. Click one to read the report I would file, and the
            page fixes itself.
          </p>
          <p className="label">
            Found: <PlantedBug index={COUNTER_BUG} />
          </p>
        </div>
        <BugList />
      </div>
    </section>
  );
}
