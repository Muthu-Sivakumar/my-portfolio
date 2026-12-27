import { useState } from "react";
import CardVideo from "./CardVideo.jsx";

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

// "2024 Mar - Present" is shown as "03/2024 - Present".
const numericDates = (dates) =>
  dates.replace(/(\d{4}) ([A-Z][a-z]{2})/g, (all, year, month) =>
    `${String(MONTHS.indexOf(month) + 1).padStart(2, "0")}/${year}`,
  );

// A still image for a card without a video, or a blank box if that is missing.
function CardImage({ title, imageUrl }) {
  const [missing, setMissing] = useState(false);

  return missing ? (
    <div className="card__media" aria-hidden="true" />
  ) : (
    <img className="card__media" src={imageUrl} alt={title} onError={() => setMissing(true)} />
  );
}

// One endeavor, styled like a trading card, with its links below.
export default function Card({ card }) {
  const { title, dates, imageUrl, videoUrl, descriptionPhrase, description, tags } = card;
  const { liveUrl, sourceUrl, writeupUrl } = card;
  // Each link appears only once it has somewhere to go.
  const textLinks = [
    ["Source code", sourceUrl],
    ["How I built it", writeupUrl],
  ].filter(([, url]) => url);

  return (
    <article className="card">
      <div className="card__body">
        <header className="card__strip">
          <h3 className="card__title">{title}</h3>
          <p className="card__dates">{numericDates(dates)}</p>
        </header>
        {videoUrl ? (
          <CardVideo title={title} videoUrl={videoUrl} posterUrl={imageUrl} />
        ) : (
          <CardImage title={title} imageUrl={imageUrl} />
        )}
        <p className="card__description">
          <strong>{descriptionPhrase}:</strong> {description}
        </p>
        <ul className="card__tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
      <div className="card__links">
        {liveUrl && (
          <a className="card__live" href={liveUrl} target="_blank" rel="noreferrer">
            Live site
          </a>
        )}
        {textLinks.length > 0 && (
          <p className="card__text-links">
            {textLinks.map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noreferrer">
                {label}
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}
