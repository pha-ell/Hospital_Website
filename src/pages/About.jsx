import SectionTitle from "../components/SectionTitle";
import SweepButton from "../components/SweepButton";
import { hospital, stats, values } from "../data/site";

export default function About() {
  // Objects: nested hospital data groups the established year within our story.
  const story = { hospital, purpose: "Good care starts with being heard." };
  return (
    <>
      <section className="container section page-section">
        <SectionTitle label="OUR STORY" number="01" />
        <div className="page-intro">
          <h1>
            Rooted in care.
            <br />
            <span className="text-muted">Here for you.</span>
          </h1>
          <p>
            Since {story.hospital.established}, our story has been built around
            a simple belief: healthcare should feel human.
          </p>
        </div>
        <div className="about-panel">
          <div className="about-art" aria-hidden="true">
            <span>✳</span>
            <p>
              PEOPLE FIRST.
              <br />
              ALWAYS.
            </p>
          </div>
          <div>
            <span className="eyebrow">THE HEART OF ST. RAPHAEL</span>
            <h2>{story.purpose}</h2>
            <p>
              We imagine a place where expertise meets kindness. Where you have
              time to ask another question, and where every person is met with
              respect.
            </p>
            <p>
              Our six departments and eight specialists share one approach:
              listen closely, explain clearly, and care for the person behind
              the symptoms.
            </p>
            <p className="small-note">
              This hospital, its history, and its people are fictional, created
              for a JavaScript course assignment.
            </p>
          </div>
        </div>
      </section>
      <div className="stats-band">
        <div className="container stats-grid">
          {stats.map((stat) => (
            <div key={stat.label}>
              <span>{stat.value}</span>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <section className="container section" data-reveal>
        <SectionTitle
          label="WHAT WE BELIEVE"
          number="02"
          title="Our values. Your experience."
        />
        <div className="department-grid">
          {values.map((value, index) => (
            <article className="department-card" key={value.title}>
              <span className="eyebrow">0{index + 1} / OUR PROMISE</span>
              <h3>{value.title}</h3>
              <p>{value.body}</p>
            </article>
          ))}
        </div>
        <div className="section-end">
          <SweepButton to="/doctors">
            Meet the people behind our care
          </SweepButton>
        </div>
      </section>
    </>
  );
}
