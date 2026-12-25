import data from "../../data/portfolio.template.json";

function Section({ section }) {
  return (
    <section className="about__section">
      <h3 className="about__heading">{section.heading}</h3>
      {section.paragraphs.map((text) => (
        <p key={text}>{text}</p>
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
          <div>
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
