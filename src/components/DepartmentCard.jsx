import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function DepartmentCard({
  department,
  index = 0,
  detailed = false,
}) {
  // Destructuring: extract the values used by this card.
  const { id, name, icon: Icon, blurb, conditions } = department;
  return (
    <article className="department-card">
      <div className="card-top">
        <Icon size={29} strokeWidth={1.25} />
        <span className="eyebrow">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3>{name}</h3>
      <p>{blurb}</p>
      {detailed && (
        <ul className="condition-list">
          {conditions.map((condition) => (
            <li key={condition}>{condition}</li>
          ))}
        </ul>
      )}
      <Link className="text-link" to={`/doctors?department=${id}`}>
        View doctors <ArrowUpRight size={18} />
      </Link>
    </article>
  );
}
