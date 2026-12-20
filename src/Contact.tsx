import { useState, useRef, useEffect } from "react";
import { Mail, Check, Copy } from "lucide-react";
import { siGithub } from "simple-icons";
import { profile } from "./data";

export default function Contact() {
  const [status, setStatus] = useState("");
  const timer = useRef<number>(0);
  const address = useRef<HTMLSpanElement>(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Email copied!");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address.current!);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setStatus("Copy the selected email manually.");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), 2200);
  }
  return (
    <>
      <nav aria-label="Contact">
        <a className="primary" href={"mailto:" + profile.email}>
          <Mail />
          Email
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" rx="4" fill="#0a66c2" />
            <circle cx="5.7" cy="5.8" r="1.85" fill="white" />
            <path
              fill="white"
              d="M4 9h3.4v11H4zM10 9h3.2v1.5c.7-1.1 1.8-1.8 3.5-1.8 3.3 0 4.1 2.1 4.1 5V20h-3.4v-5.6c0-1.4-.2-2.7-1.9-2.7s-2.1 1.4-2.1 2.8V20H10z"
            />
          </svg>
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
            <path d={siGithub.path} />
          </svg>
          GitHub
        </a>
      </nav>
      <div className="copy">
        <span ref={address} className="select-all">
          {profile.email}
        </span>
        <button onClick={copy} aria-label="Copy email">
          {status === "Email copied!" ? <Check /> : <Copy />}
        </button>
        <span role="status" aria-live="polite">
          {status}
        </span>
      </div>
    </>
  );
}
