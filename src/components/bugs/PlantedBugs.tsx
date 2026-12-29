"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { bugs } from "@/content/bugs";
import BugReport from "./BugReport";

const PHONE_WIDTH = 560;
const HIGHLIGHT_MS = 2600;

type Bugs = {
  /** False in the server HTML, which has the correct texts, true in the browser */
  planted: boolean;
  found: number[];
  shown: number | null;
  open: (index: number) => void;
  show: (index: number) => void;
};

const BugsContext = createContext<Bugs | null>(null);

function useBugs() {
  const value = useContext(BugsContext);
  if (!value) throw new Error("Planted bugs only work inside <PlantedBugs>");
  return value;
}

const placeOf = (index: number) =>
  document.querySelector<HTMLElement>(`[data-bug="${index}"]`);

const nothingToWatch = () => () => {};

/** Keeps the state of the three bugs that are left on the page on purpose, and shows their reports. */
export function PlantedBugs({ children }: { children: React.ReactNode }) {
  const planted = useSyncExternalStore(
    nothingToWatch,
    () => true,
    () => false,
  );
  const [found, setFound] = useState<number[]>([]);
  const [opened, setOpened] = useState<number | null>(null);
  // An object, so that a second click on the same bug scrolls to it again
  const [shown, setShown] = useState<{ index: number } | null>(null);
  const panel = useRef<HTMLElement>(null);

  const open = (index: number) => {
    setFound((before) =>
      before.includes(index) ? before : [...before, index],
    );
    setOpened(index);
  };

  const show = (index: number) => setShown({ index });

  const close = () => {
    document
      .querySelector<HTMLElement>(`[data-read="${opened}"]`)
      ?.focus({ preventScroll: true });
    setOpened(null);
  };

  const showNext = () => {
    setOpened(null);
    show(bugs.findIndex((_, index) => !found.includes(index)));
  };

  useEffect(() => {
    if (opened === null) return;
    document.body.classList.add("pf-report-open");
    panel.current?.focus({ preventScroll: true });
    // The report covers most of a phone screen, so the fixed word moves above it.
    if (window.innerWidth <= PHONE_WIDTH) {
      placeOf(opened)?.scrollIntoView({
        block: "start",
        behavior: "instant",
      });
    }
    return () => document.body.classList.remove("pf-report-open");
  }, [opened]);

  useEffect(() => {
    const word = shown && placeOf(shown.index)?.querySelector("button");
    if (!word) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    word.scrollIntoView({
      block: "center",
      behavior: calm ? "auto" : "smooth",
    });
    word.focus({ preventScroll: true });
    const timer = setTimeout(() => setShown(null), HIGHLIGHT_MS);
    return () => clearTimeout(timer);
  }, [shown]);

  return (
    <BugsContext.Provider
      value={{ planted, found, shown: shown?.index ?? null, open, show }}
    >
      {children}
      {opened !== null && (
        <BugReport
          ref={panel}
          key={opened}
          index={opened}
          left={bugs.length - found.length}
          onClose={close}
          onNext={showNext}
        />
      )}
    </BugsContext.Provider>
  );
}

/** The word with a bug. A click opens its report and puts the correct text in its place. */
export function PlantedBug({ index }: { index: number }) {
  const { planted, found, shown, open } = useBugs();
  const { wrong, right, after } = bugs[index];
  const isFound = found.includes(index);

  if (planted && !isFound) {
    return (
      <span data-bug={index}>
        <button
          type="button"
          className={shown === index ? "pf-bug is-shown" : "pf-bug"}
          aria-haspopup="dialog"
          onClick={() => open(index)}
        >
          {wrong(found.length)}
        </button>
        {after}
      </span>
    );
  }

  return (
    <span data-bug={index}>
      {right(found.length)}
      {after}
      {isFound && <span className="pf-fixed small">Fixed</span>}
    </span>
  );
}

export function BugList() {
  const { found, open, show } = useBugs();

  return (
    <ul className="pf-bug-list">
      {bugs.map(({ type, where, title, severity }, index) =>
        found.includes(index) ? (
          <li key={type}>
            <div>
              <b className="label">{title}</b>
              <span className="small">{severity}, fixed</span>
            </div>
            <button
              type="button"
              className="pf-button pf-button-compact action"
              data-read={index}
              onClick={() => open(index)}
            >
              Read report
            </button>
          </li>
        ) : (
          <li key={type}>
            <div>
              <b className="label">{type} bug</b>
              <span className="small">{where}</span>
            </div>
            <button
              type="button"
              className="pf-button pf-button-compact action"
              aria-label={`Show me the ${type.toLowerCase()} bug`}
              onClick={() => show(index)}
            >
              Show me
            </button>
          </li>
        ),
      )}
    </ul>
  );
}
