"use client";

import { useState } from "react";

type Stage = {
  name: string;
  /** What the agent does */
  agent: string;
  /** What I do myself */
  me: string;
  /** There is a case study about this stage */
  hasCase?: boolean;
};

const stages: Stage[] = [
  {
    name: "Requirements analysis",
    agent: "An agent I built reviews and tests the requirements.",
    me: "I clarify the requirements with developers, designers and product managers.",
  },
  {
    name: "Test design",
    agent: "Drafts test cases and writes them to Zephyr.",
    me: "I write test cases by hand too, and build automated ones from ready Playwright steps.",
  },
  {
    name: "API validation",
    agent: "Prepares Postman cases, runs them through Newman and hands over a collection.",
    me: "I verify the run in Postman myself before I accept the result.",
    hasCase: true,
  },
  {
    name: "Ticket testing",
    agent: "Supports UI and API testing of individual tickets.",
    me: "I compare the interface with the design and check permissions.",
  },
  {
    name: "Test run analysis",
    agent: "Goes through the run results and sorts the failures.",
    me: "I build the automated cases in Zephyr and run them through Jenkins.",
    hasCase: true,
  },
  {
    name: "Log analysis",
    agent: "Works through the logs during an investigation.",
    me: "I look at the data and logs behind the endpoint I check.",
  },
  {
    name: "Defect reporting",
    agent: "Prepares and files bug reports.",
    me: "I write bug reports in Jira. Some of them go through an agent.",
  },
  {
    name: "Data analysis",
    agent: "Queries and analyses data through MCP.",
    me: "I check and analyse data in SQL and BigQuery.",
  },
];

/** API validation: the stage with the clearest split of work, and a case study to go on to */
const FIRST_PICKED = 2;

/** The same width as in components.css, where the answer moves under its stage */
const NARROW = "(max-width: 1000px)";

const caseLink = (
  <a className="pf-link ui" href="#cases">
    See the case study
  </a>
);

export default function AgentStages() {
  const [picked, setPicked] = useState(FIRST_PICKED);
  // Matters on a narrow screen only: there a second click closes the answer.
  const [open, setOpen] = useState(true);

  const pick = (index: number) => {
    const close =
      index === picked && open && window.matchMedia(NARROW).matches;
    setPicked(index);
    setOpen(!close);
  };

  return (
    <section className="pf-section pf-section-tint" id="agents">
      <div className="pf-agents">
        <div>
          <h2 className="title">AI agents in my QA process</h2>
          <p className="pf-intro lead">
            I use AI agents for the repetitive part of QA work, from
            requirements analysis to defect reporting, and build agents of my
            own. The agent prepares the work. I stay responsible for the result.
          </p>
          <h3 className="heading">Who does what</h3>
          <p className="pf-stage-hint">
            Pick a stage to see the agent’s part and mine.
          </p>
          <div className="pf-duty" aria-live="polite">
            {stages.map(({ name, agent, me, hasCase }, index) => (
              <div
                key={name}
                className={index === picked ? "is-picked" : undefined}
              >
                <p className="label">{name}</p>
                <dl>
                  <div>
                    <dt>Agent</dt>
                    <dd>{agent}</dd>
                  </div>
                  <div>
                    <dt className="pf-accent">Me</dt>
                    <dd>{me}</dd>
                  </div>
                </dl>
                {hasCase && caseLink}
              </div>
            ))}
          </div>
        </div>
        <ul className="pf-stages">
          {stages.map(({ name, agent, me, hasCase }, index) => (
            <li key={name}>
              <button
                type="button"
                className="pf-stage"
                aria-current={index === picked}
                aria-expanded={index === picked && open}
                onClick={() => pick(index)}
              >
                <span className="label">{name}</span>
                <span>{agent}</span>
              </button>
              <div className="pf-stage-me">
                <b className="pf-accent">Me</b>
                <div>
                  <p>{me}</p>
                  {hasCase && caseLink}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
