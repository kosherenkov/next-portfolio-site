"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL, EMAIL_LINK } from "@/content/contacts";

const COPIED_MS = 2000;

/** The address is visible and can be copied, because a mailto link does nothing without a mail app. */
export default function EmailCopy() {
  const [copied, setCopied] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [name, domain] = EMAIL.split("@");

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // The clipboard is blocked: copy the old way. If that fails too, the address stays selected for Ctrl+C.
      const selection = window.getSelection();
      if (!selection || !link.current) return;
      selection.selectAllChildren(link.current);
      if (!document.execCommand("copy")) return;
      selection.removeAllRanges();
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_MS);
  };

  return (
    <div className="pf-email">
      <a ref={link} className="ui" href={EMAIL_LINK}>
        <span>
          {name}
          <wbr />
          {`@${domain}`}
        </span>
      </a>
      <button
        type="button"
        className="action"
        aria-label={copied ? undefined : "Copy email address"}
        onClick={copy}
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="pf-email-status" role="status">
        {copied && "Email address copied"}
      </span>
    </div>
  );
}
