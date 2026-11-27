import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function SweepButton({
  children,
  to,
  href,
  variant = "dark",
  className = "",
  ...props
}) {
  const classes = `sweep-button ${variant === "light" ? "sweep-light" : ""} ${className}`;
  const content = (
    <>
      <span className="sweep-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <span className="sweep-icon" aria-hidden="true">
        <ArrowRight size={18} />
      </span>
    </>
  );
  if (to)
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
