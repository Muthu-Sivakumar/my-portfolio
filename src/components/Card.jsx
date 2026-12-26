import { useState } from "react";

// One endeavor, styled like a trading card, with its write-up link below.
export default function Card({ card }) {
  const { title, dates, imageUrl, descriptionPhrase, description, tags, writeupUrl } = card;
  // A blank box stands in until the project image exists.
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <article className="card">
      <div className="card__body">
        <header className="card__strip">
          <h4 className="card__title">{title}</h4>
          <span className="card__dates">{dates}</span>
        </header>
        {imageMissing ? (
          <div className="card__image" aria-hidden="true" />
        ) : (
          <img
            className="card__image"
            src={imageUrl}
            alt={title}
            onError={() => setImageMissing(true)}
          />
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
      <a className="card__link" href={writeupUrl} target="_blank" rel="noreferrer">
        Technical write-up
      </a>
    </article>
  );
}
