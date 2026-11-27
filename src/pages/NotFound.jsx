import SweepButton from "../components/SweepButton";

export default function NotFound({ doctor = false }) {
  return (
    <section className="container section not-found">
      <span className="eyebrow">
        {doctor ? "PROFILE NOT FOUND" : "404 / A LITTLE OFF THE PATH"}
      </span>
      <h1>
        {doctor ? "We couldn’t find that doctor." : "Let’s find your way back."}
      </h1>
      <p>
        {doctor
          ? "This profile doesn’t exist. Explore our team to find your specialist."
          : "The page you’re looking for isn’t here. A fresh start is just a click away."}
      </p>
      <SweepButton to={doctor ? "/doctors" : "/"}>
        {doctor ? "Explore our doctors" : "Back to home"}
      </SweepButton>
    </section>
  );
}
