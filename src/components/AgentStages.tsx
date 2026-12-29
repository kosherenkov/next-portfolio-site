const stages = [
  {
    name: "Requirements analysis",
    text: "An agent I built reviews and tests the requirements.",
  },
  {
    name: "Test design",
    text: "Drafts test cases and writes them to Zephyr.",
  },
  {
    name: "API validation",
    text: "Prepares Postman cases, runs them through Newman and hands over a collection.",
  },
  {
    name: "Ticket testing",
    text: "Supports UI and API testing of individual tickets.",
  },
  {
    name: "Test run analysis",
    text: "Goes through the run results and sorts the failures.",
  },
  {
    name: "Log analysis",
    text: "Works through the logs during an investigation.",
  },
  { name: "Defect reporting", text: "Prepares and files bug reports." },
  { name: "Data analysis", text: "Queries and analyses data through MCP." },
];

export default function AgentStages() {
  return (
    <section className="pf-section pf-section-tint" id="agents">
      <div className="pf-head">
        <h2 className="title">AI agents in my QA process</h2>
        <p className="pf-intro lead">
          I use AI agents for the repetitive part of QA work, from requirements
          analysis to defect reporting, and build agents of my own. The agent
          prepares the work. I stay responsible for the result.
        </p>
      </div>
      <dl className="pf-stages">
        {stages.map(({ name, text }) => (
          <div key={name}>
            <dt className="label">{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <h3 className="heading pf-principles-title">How I keep it reliable</h3>
      <div className="pf-principles">
        <div>
          <h4 className="label">Local first</h4>
          <p>API tests run on my machine, through Newman.</p>
        </div>
        <div>
          <h4 className="label">Repeatable</h4>
          <p>The check leaves a Postman collection that can be run again.</p>
        </div>
        <div>
          <h4 className="label pf-accent">Human decision</h4>
          <p>I verify the run in Postman myself before I accept the result.</p>
        </div>
      </div>
    </section>
  );
}
