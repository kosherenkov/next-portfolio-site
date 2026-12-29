"use client";

import { useEffect, useState } from "react";

type Props = {
  /** Id of a section. The arrow shows once the end of it is above the middle of the screen. */
  after: string;
};

export default function ToTop({ after }: Props) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const section = document.getElementById(after);
    if (!section) return;
    const update = () =>
      setShown(section.getBoundingClientRect().bottom < window.innerHeight / 2);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [after]);

  return (
    <div className={shown ? "pf-top is-shown" : "pf-top"}>
      <a href="#top" aria-label="Back to top">
        ↑
      </a>
    </div>
  );
}
