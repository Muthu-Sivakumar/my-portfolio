import { Link } from "react-router-dom";
import data from "../../data/portfolio.template.json";

// Turns [words](/page) in the JSON text into a link to that page.
function withLinks(text) {
  // Splitting on the two captured groups gives: text, words, page, text, ...
  const parts = text.split(/\[([^\]]+)\]\(([^)]+)\)/);
  return parts.map((part, i) => {
    if (i % 3 === 1) {
      return (
        <Link key={i} to={parts[i + 1]}>
          {part}
        </Link>
      );
    }
    return i % 3 === 0 ? part : null;
  });
}

function Section({ section }) {
  return (
    <section className="about__section">
      <h3 className="about__heading">{section.heading}</h3>
      {section.paragraphs.map((text) => (
        <p key={text}>{withLinks(text)}</p>
      ))}
      {section.highlight && <p className="about__highlight">{section.highlight}</p>}
    </section>
  );
}

export default function About() {
  const { name, welcome, sections, closing, imageUrl } = data.about;
  // The image sits to the right of the sections from the first one up to
  // the one marked "showImage" in the JSON, level with the first heading.
  const split = sections.findIndex((section) => section.showImage) + 1;

  return (
    <div className="about">
      <h2 className="about__welcome">{welcome}</h2>

      {split > 0 && (
        <div className="about__split">
          <div className="about__text">
            {sections.slice(0, split).map((section) => (
              <Section key={section.heading} section={section} />
            ))}
          </div>
          {imageUrl ? (
            <img className="about__image" src={imageUrl} alt={name} />
          ) : (
            <div className="about__image" aria-hidden="true" />
          )}
        </div>
      )}

      {sections.slice(split).map((section) => (
        <Section key={section.heading} section={section} />
      ))}

      <p className="about__closing">{closing}</p>
    </div>
  );
}
