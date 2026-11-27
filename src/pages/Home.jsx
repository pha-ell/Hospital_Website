import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Plus, ShieldCheck } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import SweepButton from "../components/SweepButton";
import DepartmentCard from "../components/DepartmentCard";
import DoctorCard from "../components/DoctorCard";
import { hospital, stats, values, faqs } from "../data/site";
import { departments } from "../data/departments";
import { doctors } from "../data/doctors";
import { testimonials } from "../data/testimonials";

function BotanicalArt() {
  return (
    <div className="hero-art">
      <div className="art-grid" />
      <span className="art-label">
        ROOTED IN COMPASSION.
        <br />
        GROWING WITH YOU.
      </span>
      <svg
        className="botanical"
        viewBox="0 0 520 570"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--color-lime-300)" />
            <stop offset="1" stopColor="var(--color-moss-600)" />
          </linearGradient>
          <linearGradient id="leaf-light" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--color-bone-50)" />
            <stop offset="1" stopColor="var(--color-lime-300)" />
          </linearGradient>
        </defs>
        <circle
          cx="275"
          cy="260"
          r="187"
          stroke="var(--color-lime-300)"
          strokeOpacity=".2"
        />
        <circle
          cx="275"
          cy="260"
          r="141"
          stroke="var(--color-lime-300)"
          strokeOpacity=".13"
        />
        <path
          d="M260 560C242 421 285 286 311 114"
          stroke="var(--color-lime-300)"
          strokeWidth="3"
        />
        <path
          d="M272 432C141 431 91 337 90 260C218 266 286 330 272 432Z"
          fill="url(#leaf)"
        />
        <path
          d="M269 435C215 364 151 304 90 260"
          stroke="var(--color-forest-700)"
          strokeOpacity=".5"
        />
        <path
          d="M276 369C286 266 371 223 449 236C425 338 356 392 276 369Z"
          fill="url(#leaf-light)"
        />
        <path
          d="M279 366C336 320 389 276 449 236"
          stroke="var(--color-moss-600)"
          strokeOpacity=".6"
        />
        <path
          d="M291 287C187 275 157 205 164 137C263 158 306 204 291 287Z"
          fill="url(#leaf-light)"
        />
        <path
          d="M290 284L164 137"
          stroke="var(--color-moss-600)"
          strokeOpacity=".5"
        />
        <path
          d="M302 215C303 135 360 89 429 87C417 171 376 217 302 215Z"
          fill="url(#leaf)"
        />
        <path
          d="M305 212L429 87"
          stroke="var(--color-forest-700)"
          strokeOpacity=".5"
        />
        <path
          d="M312 144C258 109 261 55 289 17C337 65 341 101 312 144Z"
          fill="url(#leaf-light)"
        />
        <path
          d="M312 141L289 17"
          stroke="var(--color-moss-600)"
          strokeOpacity=".5"
        />
      </svg>
      <div className="art-bottom">
        <span className="art-symbol">✳</span>
        <span>
          Good care is in
          <br />
          our nature.
        </span>
        <span className="art-year">
          EST.
          <br />
          1998
        </span>
      </div>
      <div className="care-note">
        <span className="care-note-icon">
          <ShieldCheck size={22} strokeWidth={1.4} />
        </span>
        <div>
          Expert hands. Human hearts.<small>Your wellbeing comes first.</small>
        </div>
      </div>
    </div>
  );
}
export default function Home() {
  return (
    <>
      <section className="container hero">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <span className="status-dot" /> YOUR HEALTH. OUR CALLING.
          </div>
          <h1>
            Care that heals.
            <br />
            People who <span className="serif-word">listen.</span>
          </h1>
          <p>{hospital.blurb}</p>
          <div className="hero-actions">
            <SweepButton to="/appointments">Find your care</SweepButton>
            <Link className="text-link" to="/doctors">
              Meet our doctors <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="hero-foot">
            <div className="mini-marks">
              <span>AR</span>
              <span>MS</span>
              <span>IC</span>
            </div>
            <span>
              Expertise you can trust.
              <br />
              <strong>A team that knows your name.</strong>
            </span>
          </div>
        </div>
        <BotanicalArt />
        <div className="hero-bottom">
          <span>COMPASSION AT THE HEART OF EVERYTHING.</span>
          <a href="#our-care">
            A little more about us <ArrowDown size={14} />
          </a>
        </div>
      </section>
      <div className="stats-band">
        <div className="container stats-grid">
          {stats.map((stat) => (
            <div key={stat.label}>
              <span>
                {stat.value}
                <small>{stat.value === "28" ? "+" : ""}</small>
              </span>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <section id="our-care" className="section container" data-reveal>
        <SectionTitle
          label="CARE, BUILT AROUND YOU"
          number="01"
          title={
            <>
              Specialized care.
              <br />
              <span className="text-muted">A personal touch.</span>
            </>
          }
        >
          <p>
            From everyday wellness to specialist support, find the right care
            for you and the people you love.
          </p>
          <Link className="text-link" to="/departments">
            Explore all departments <ArrowUpRight size={18} />
          </Link>
        </SectionTitle>
        <div className="department-grid">
          {departments.map((department, index) => (
            <DepartmentCard
              key={department.id}
              department={department}
              index={index}
            />
          ))}
        </div>
      </section>
      <section className="philosophy-section" data-reveal>
        <div className="container section">
          <SectionTitle label="THE ST. RAPHAEL WAY" number="02" />
          <div className="philosophy-grid">
            <div>
              <span className="large-asterisk">✳</span>
              <h2>
                Medicine is a science.
                <br />
                <span className="text-lime-300">Caring is human.</span>
              </h2>
              <p>
                Behind every appointment is a person with a story. We’re here to
                listen to yours.
              </p>
              <SweepButton to="/about" variant="light">
                Get to know us
              </SweepButton>
            </div>
            <div className="values-list">
              {values.map((value, index) => (
                <article key={value.title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="container section" data-reveal>
        <SectionTitle
          label="GOOD PEOPLE. GREAT CARE."
          number="03"
          title={
            <>
              A familiar face.
              <br />
              <span className="text-muted">A trusted expert.</span>
            </>
          }
        >
          <p>
            Meet the people who bring our promise of thoughtful, personal care
            to life.
          </p>
          <Link className="text-link" to="/doctors">
            Meet the whole team <ArrowUpRight size={18} />
          </Link>
        </SectionTitle>
        <div className="doctor-grid home-doctors">
          {/* Arrays: .slice() selects three doctors, then .map() renders their cards. */}
          {doctors.slice(0, 3).map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </section>
      <section className="stories-section" data-reveal>
        <div className="container section">
          <SectionTitle
            label="WORDS THAT MATTER"
            number="04"
            title="Care, in their words."
          >
            <p>
              Illustrative patient stories.
              <br />
              The kind of experience we believe in.
            </p>
          </SectionTitle>
          <div className="testimonial-grid">
            {testimonials.map((story) => (
              <figure key={story.id}>
                <span className="quote-mark">“</span>
                <blockquote>{story.quote}</blockquote>
                <figcaption>
                  <span className="testimonial-avatar">{story.author[0]}</span>
                  <span>
                    {story.author}
                    <small>{story.context}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="container section faq-section" data-reveal>
        <SectionTitle label="A LITTLE CLARITY" number="05" />
        <div className="faq-grid">
          <div>
            <h2>
              Good questions.
              <br />
              <span className="text-muted">Thoughtful answers.</span>
            </h2>
            <p>Taking the first step should feel simple.</p>
            <Link to="/contact" className="text-link">
              Let’s talk <ArrowUpRight size={18} />
            </Link>
          </div>
          <div>
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>
                  {faq.q}
                  <Plus size={19} />
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="container cta-wrap" data-reveal>
        <div className="cta">
          <div>
            <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
            <h2>Let’s take care of you.</h2>
            <p>One conversation. A healthier tomorrow.</p>
          </div>
          <SweepButton to="/appointments">Request an appointment</SweepButton>
        </div>
      </section>
    </>
  );
}
