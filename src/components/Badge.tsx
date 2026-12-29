"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ContactLinks from "./ContactLinks";

export default function Badge() {
  const [flipped, setFlipped] = useState(false);
  const turned = useRef(false);
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);

  // After a turn the focus moves to the button on the side that is now visible.
  useEffect(() => {
    if (!turned.current) return;
    const button = flipped ? backButton.current : frontButton.current;
    button?.focus({ preventScroll: true });
  }, [flipped]);

  const turn = () => {
    turned.current = true;
    setFlipped(!flipped);
  };

  return (
    <div className={flipped ? "pf-badge is-flipped" : "pf-badge"}>
      <i className="pf-badge-strap" aria-hidden="true" />
      <div className="pf-badge-card">
        <div className="pf-badge-face pf-badge-front">
          <Image
            src="/14.jpg"
            alt="Portrait of Artem Kosherenkov"
            width={419}
            height={537}
            sizes="208px"
            priority
          />
          <b className="label">Artem Kosherenkov</b>
          <span className="small">Ivano-Frankivsk</span>
          <button
            ref={frontButton}
            type="button"
            className="pf-button pf-button-compact action"
            onClick={turn}
          >
            Show contacts
          </button>
        </div>
        <div className="pf-badge-face pf-badge-back">
          <b className="label">Contacts</b>
          <ContactLinks />
          <button
            ref={backButton}
            type="button"
            className="pf-button pf-button-compact action"
            onClick={turn}
          >
            Show photo
          </button>
        </div>
      </div>
    </div>
  );
}
