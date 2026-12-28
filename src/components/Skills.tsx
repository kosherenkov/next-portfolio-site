type SkillGroup = {
  title: string;
  summary: string;
  /** A line with a detail opens on click, a line without one is plain text. */
  skills: { name: string; detail?: string }[];
};

const groups: SkillGroup[] = [
  {
    title: "API and data",
    summary:
      "I check endpoints in Postman, then look at the data and logs behind them.",
    skills: [
      {
        name: "Postman, Newman",
        detail:
          "An agent writes the cases and runs them locally through Newman. I check the run in Postman.",
      },
      {
        name: "SQL, BigQuery",
        detail:
          "Data checks and analysis, also with an agent connected through MCP.",
      },
      {
        name: "Log analysis",
        detail: "Agents help me go through the logs.",
      },
      { name: "Swagger, REST, JSON, XML" },
      { name: "Google Cloud Platform" },
    ],
  },
  {
    title: "Test design",
    summary:
      "I turn requirements into test cases, checklists and a traceability matrix.",
    skills: [
      {
        name: "Requirements testing",
        detail: "I create agents that test the requirements.",
      },
      {
        name: "Test cases in Zephyr",
        detail: "Written by hand and through agents.",
      },
      {
        name: "Traceability matrix",
        detail: "Shows which requirement each test covers.",
      },
      {
        name: "Bug reports in Jira",
        detail: "Some of them filed through an agent.",
      },
      { name: "Test plans, Gherkin, TestRail" },
    ],
  },
  {
    title: "Automation",
    summary:
      "I build automated cases in Zephyr, run them in Jenkins and hand part of the routine to agents.",
    skills: [
      {
        name: "Playwright",
        detail:
          "Our automation team writes the steps. I build test cases from them in Zephyr.",
      },
      {
        name: "Jenkins",
        detail: "I run the automated Zephyr cases through it.",
      },
      {
        name: "AI agents, MCP",
        detail:
          "I create agents and use them from requirements to bug reports. The next section shows how.",
      },
      {
        name: "JMeter",
        detail: "A learning project, to get to know load testing.",
      },
      { name: "Docker, Git, JavaScript" },
    ],
  },
  {
    title: "Web and mobile",
    summary:
      "I run smoke and regression, compare the interface with the design and check permissions.",
    skills: [
      {
        name: "UI against the design",
        detail: "I compare the finished interface with the mockups.",
      },
      {
        name: "Permission testing",
        detail: "I create a permission table and test against it.",
      },
      {
        name: "Chrome, Safari, DevTools",
        detail: "Cross-browser testing.",
      },
      { name: "Regression, smoke" },
      { name: "Integration testing" },
    ],
  },
];

export default function Skills() {
  return (
    <section className="pf-section" id="skills">
      <div className="pf-head">
        <h2 className="title">Skills</h2>
        <p className="pf-hint small">
          Open a line with <b>+</b> to see what I did
        </p>
      </div>
      <div className="pf-skills">
        {groups.map(({ title, summary, skills }) => (
          <div key={title}>
            <h3 className="heading">{title}</h3>
            <p className="small">{summary}</p>
            <div>
              {skills.map(({ name, detail }) =>
                detail ? (
                  <details key={name}>
                    <summary className="ui">{name}</summary>
                    <p className="small">{detail}</p>
                  </details>
                ) : (
                  <div key={name} className="pf-skill ui">
                    {name}
                  </div>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
