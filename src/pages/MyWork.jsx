import Card from "../components/Card.jsx";
import data from "../../data/portfolio.template.json";

const SECTIONS = [
  { key: "fullStack", heading: "Full-stack work" },
  { key: "research", heading: "Research" },
];

export default function MyWork() {
  return (
    <div className="work">
      <h2>My Work</h2>
      {SECTIONS.map(({ key, heading }) => (
        <section key={key} className="work__section">
          <h3 className="work__heading">{heading}</h3>
          <div className="work__cards">
            {data.work[key].map((card) => (
              <Card key={card.id} card={card} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
