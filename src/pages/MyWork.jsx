import Card from "../components/Card.jsx";
import data from "../../data/portfolio.template.json";

// Each group gets its own rows of cards, without a heading.
const SECTIONS = ["fullStack", "research"];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2025 Mar" as a number of months. "Present" is later than any date.
function monthNumber(text) {
  if (text === "Present") return Number.MAX_SAFE_INTEGER;
  const [year, month] = text.split(" ");
  return Number(year) * 12 + MONTHS.indexOf(month);
}

// Newest first: by end date, then by start date.
function newestFirst(a, b) {
  const [aStart, aEnd = aStart] = a.dates.split(" - ").map(monthNumber);
  const [bStart, bEnd = bStart] = b.dates.split(" - ").map(monthNumber);
  return bEnd - aEnd || bStart - aStart;
}

export default function MyWork() {
  return (
    <div className="work">
      <h2>Full-Stack Projects</h2>
      {SECTIONS.filter((key) => data.work[key].length > 0).map((key) => (
        <section key={key} className="work__section">
          <div className="work__cards">
            {[...data.work[key]].sort(newestFirst).map((card) => (
              <Card key={card.id} card={card} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
