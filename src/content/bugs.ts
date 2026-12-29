export type Bug = {
  type: string;
  where: string;
  title: string;
  severity: string;
  environment: string;
  steps: string[];
  expected: string;
  actual: string;
  impact: string;
  /** Text with the bug. Gets the number of bugs found so far. */
  wrong: (found: number) => string;
  /** Correct text. The server sends this one, so search engines see a clean page. */
  right: (found: number) => string;
  /** Punctuation right after the word */
  after?: string;
};

/** Change this date whenever the page content changes. */
const LAST_UPDATED = "28 December 2026";

export const COUNTER_BUG = 0;
export const TYPO_BUG = 1;
export const DATE_BUG = 2;

export const bugs: Bug[] = [
  {
    type: "Logic",
    where: "Very close to this list",
    title: "Counter shows four bugs, but there are three",
    severity: "Minor",
    environment: "All browsers, desktop and mobile",
    steps: [
      "Open the Bug reports section.",
      "Read how many bugs the text promises.",
      "Compare it with the counter.",
    ],
    expected: "Text and counter both say three.",
    actual: "The counter ends with “of 4”.",
    impact: "The visitor keeps looking for a bug that does not exist.",
    wrong: (found) => `${found} of 4`,
    right: (found) => `${found} of 3`,
  },
  {
    type: "Text",
    where: "In the note under the case studies",
    title: "Typo in the note under the case studies",
    severity: "Trivial",
    environment: "All browsers, desktop and mobile",
    steps: ["Scroll to the end of Case studies.", "Read the last line."],
    expected: "“…are left out on purpose.”",
    actual: "“…are left out on puprose.”",
    impact: "Blocks nobody, but lowers trust in a page about quality.",
    wrong: () => "puprose",
    right: () => "purpose",
    after: ".",
  },
  {
    type: "Data",
    where: "In the footer",
    title: "Footer shows a date that does not exist",
    severity: "Minor",
    environment: "All browsers, desktop and mobile",
    steps: ["Scroll to the footer.", "Read the date of the last update."],
    expected: "A real calendar date.",
    actual: "“31 February 2026”.",
    impact: "The date is not validated, so any wrong value could be shown.",
    wrong: () => "31 February 2026",
    right: () => LAST_UPDATED,
  },
];
