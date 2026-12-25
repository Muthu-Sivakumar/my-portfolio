import data from "../../data/portfolio.template.json";

export default function About() {
  const { welcome, sections, closing, imageUrl } = data.about;

  return (
    <div className="about">
      <h2 className="about__welcome">{welcome}</h2>

      {sections.map((section) => (
        <section
          key={section.heading}
          className={section.showImage ? "about__section about__section--split" : "about__section"}
        >
          <div>
            <h3 className="about__heading">{section.heading}</h3>
            {section.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {section.highlight && <p className="about__highlight">{section.highlight}</p>}
          </div>

          {section.showImage &&
            (imageUrl ? (
              <img className="about__image" src={imageUrl} alt={data.about.name} />
            ) : (
              <div className="about__image" aria-hidden="true" />
            ))}
        </section>
      ))}

      <p className="about__closing">{closing}</p>
    </div>
  );
}
