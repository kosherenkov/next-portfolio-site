import { useEffect, type Ref } from "react";
import { bugs } from "@/content/bugs";

type Props = {
  ref: Ref<HTMLElement>;
  index: number;
  /** How many bugs are still not found */
  left: number;
  onClose: () => void;
  onNext: () => void;
};

export default function BugReport({ ref, index, left, onClose, onNext }: Props) {
  const bug = bugs[index];

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <aside
      ref={ref}
      className="pf-report"
      role="dialog"
      aria-labelledby="pf-report-title"
      tabIndex={-1}
    >
      <div className="pf-report-bar small">
        <span>
          BUG-{index + 1}, {bug.type.toLowerCase()}
        </span>
        <button
          type="button"
          className="pf-button pf-button-compact pf-report-close label"
          aria-label="Close the report"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <h3 className="heading" id="pf-report-title">
        {bug.title}
      </h3>
      <dl className="small">
        <dt>Severity</dt>
        <dd>{bug.severity}</dd>
        <dt>Environment</dt>
        <dd>{bug.environment}</dd>
        <dt>Steps</dt>
        <dd>
          <ol>
            {bug.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </dd>
        <dt>Expected</dt>
        <dd>{bug.expected}</dd>
        <dt>Actual</dt>
        <dd>{bug.actual}</dd>
        <dt>Impact</dt>
        <dd>{bug.impact}</dd>
        <dt>Status</dt>
        <dd className="pf-accent">Fixed</dd>
      </dl>
      <div className="pf-report-bar small">
        <span>{left ? `${left} left to find` : "All of them found"}</span>
        {left > 0 && (
          <button
            type="button"
            className="pf-button pf-button-compact action"
            onClick={onNext}
          >
            Next bug
          </button>
        )}
      </div>
    </aside>
  );
}
