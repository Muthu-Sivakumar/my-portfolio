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

// One endeavor, styled like a trading card, with its name above and tags below.
export default function Card({ card }) {
  const { title, dates, imageUrl, videoUrl, descriptionPhrase, description, tags } = card;
  const { liveUrl, sourceUrl, writeupUrl } = card;
  // Every card has the same three places; a link without a URL leaves its place blank.
  const links = [
    ["Live site", liveUrl],
    ["Source code", sourceUrl],
    ["Write-up", writeupUrl],
  ];

  return (
    <article className="card">
      <h3 className="card__heading">
        <span className="card__title">{title}</span> <span className="card__dates">({numericDates(dates)})</span>
      </h3>
      <div className="card__body">
        <p className="card__strip">
          {links.map(([label, url]) =>
            url ? (
              <a key={label} href={url} target="_blank" rel="noreferrer">
                {label}
              </a>
            ) : (
              <span key={label} className="card__blank" aria-hidden="true">
                {label}
              </span>
            ),
          )}
        </p>
        {videoUrl ? (
          <CardVideo title={title} videoUrl={videoUrl} posterUrl={imageUrl} />
        ) : (
          <CardImage title={title} imageUrl={imageUrl} />
        )}
        <p className="card__description">
          <strong>{descriptionPhrase}:</strong> {description}
        </p>
      </div>
      <ul className="card__tags">
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </article>
  );
}
