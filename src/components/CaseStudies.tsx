import { TYPO_BUG } from "@/content/bugs";
import { PlantedBug } from "./bugs/PlantedBugs";

type CaseStudy = {
  title: string;
  metric: string;
  comparedWith: string;
  /** Length of the second bar, in percent of the first one */
  share: number;
  problem: string;
  approach: string;
  /** The last step is the one a human does */
  steps?: string[];
  outcome: string;
};

const cases: CaseStudy[] = [
  {
    title: "Endpoint validation with an agent",
    metric: "10 min",
    comparedWith: "instead of 1 hour per validation ticket",
    share: 16.7,
    problem: "Checking a single validation ticket took about an hour.",
    approach:
      "An agent takes over the first check of the endpoint, and I verify its run.",
    steps: [
      "Writes the Postman cases",
      "Runs them locally through Newman",
      "Analyses the results",
      "Prepares a Postman collection",
      "I verify the run in Postman",
    ],
    outcome:
      "A ticket is checked in 10 minutes, and the collection stays for the next run.",
  },
  {
    title: "Shorter regression",
    metric: "−20%",
    comparedWith: "regression time",
    share: 80,
    problem: "Regression cycles took too long.",
    approach:
      "I introduced automated coverage and kept extending it. I build the cases in Zephyr from Playwright steps written by our automation team and run them through Jenkins. Agents help to analyse the runs.",
    outcome: "Regression takes 20% less time, and it keeps getting shorter.",
  },
];

export default function CaseStudies() {
  return (
    <section className="pf-section" id="cases">
      <div className="pf-head">
        <h2 className="title">Case studies</h2>
      </div>
      {cases.map((study) => (
        <article className="pf-case" key={study.title}>
          <div>
            <h3 className="heading">{study.title}</h3>
            <p className="metric">{study.metric}</p>
            <p className="pf-case-was">{study.comparedWith}</p>
            <div className="pf-bars" aria-hidden="true">
              <i />
              <i style={{ width: `${study.share}%` }} />
            </div>
          </div>
          <dl>
            <div>
              <dt>Problem</dt>
              <dd>{study.problem}</dd>
            </div>
            <div>
              <dt>Approach</dt>
              <dd>
                {study.approach}
                {study.steps && (
                  <ol className="pf-steps">
                    {study.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
              </dd>
            </div>
            <div>
              <dt>Outcome</dt>
              <dd>{study.outcome}</dd>
            </div>
          </dl>
        </article>
      ))}
      <p className="pf-note small">
        Product details and client data are left out on{" "}
        <PlantedBug index={TYPO_BUG} />
      </p>
    </section>
  );
}
