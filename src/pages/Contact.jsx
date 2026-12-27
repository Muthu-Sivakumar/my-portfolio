import { useEffect, useRef, useState } from "react";
import data from "../../data/portfolio.template.json";

// Icon licenses (MIT): public/licenses/icons.txt.
const PROFILES = [
  {
    label: "LinkedIn",
    url: data.contact.linkedin,
    path: "M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z",
  },
  {
    label: "GitHub",
    url: data.contact.github,
    path: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8",
  },
  {
    label: "X",
    url: data.contact.x,
    path: "M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z",
  },
];

// The email address with a copy button, as on GitHub: a check mark and
// "Copied!" for 2 seconds.
function EmailBox({ email }) {
  const [result, setResult] = useState(null);
  const text = useRef(null);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    setResult(null);
    try {
      await navigator.clipboard.writeText(email);
      setResult("copied");
      timer.current = setTimeout(() => setResult(null), 2000);
    } catch {
      window.getSelection().selectAllChildren(text.current);
      setResult("failed");
    }
  }

  const copied = result === "copied";

  return (
    <div className="contact__email">
      <div className={copied ? "contact__copy contact__copy--done" : "contact__copy"}>
        <span className="contact__text" ref={text}>
          {email}
        </span>
        <span className="contact__tip" aria-hidden="true">
          Copied!
        </span>
        <button type="button" onClick={copy} aria-label="Copy email address" title="Copy">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            {copied ? (
              <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
            ) : (
              <>
                <path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z" />
                <path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" />
              </>
            )}
          </svg>
        </button>
      </div>
      {/* Keeps its line when unseen, so the page does not change size. */}
      <p className={copied ? "contact__status contact__status--unseen" : "contact__status"} role="status">
        {copied && "Email copied to your clipboard."}
        {result === "failed" && "Couldn't copy. The address is selected, so you can copy it yourself."}
      </p>
    </div>
  );
}

export default function Contact() {
  return (
    <section>
      <h2>Contact</h2>
      <ul className="contact">
        {PROFILES.map(({ label, url, path }) => (
          <li key={label}>
            <a className="contact__link" href={url} target="_blank" rel="noreferrer" aria-label={label}>
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d={path} />
              </svg>
            </a>
            <span aria-hidden="true">{label}</span>
          </li>
        ))}
      </ul>
      <EmailBox email={data.contact.email} />
    </section>
  );
}
