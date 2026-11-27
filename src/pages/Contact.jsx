import { useState } from "react";
import { MapPin, Phone, Mail, Clock3, Check } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import SweepButton from "../components/SweepButton";
import { hospital } from "../data/site";

export default function Contact() {
  const [sent, setSent] = useState(false);
  function submit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }
  return (
    <div className="container section page-section">
      <SectionTitle label="LET’S CONNECT" number="01" />
      <div className="page-intro">
        <h1>
          A question?
          <br />
          <span className="text-muted">We’re listening.</span>
        </h1>
        <p>
          Sometimes a conversation is the best place to start. Find our details
          below or leave a demonstration message.
        </p>
      </div>
      <div className="contact-grid">
        <div className="contact-details">
          <h3>A little closer to care.</h3>
          {[
            [MapPin, "Find us", hospital.address],
            [Phone, "Call us", hospital.phone],
            [Mail, "Write to us", hospital.email],
            [Clock3, "Clinic hours", hospital.hours],
          ].map(([Icon, title, text]) => (
            <div className="contact-item" key={title}>
              <Icon size={22} strokeWidth={1.3} />
              <div>
                <span className="eyebrow">{title}</span>
                <p>{text}</p>
              </div>
            </div>
          ))}
          <div
            className="location-art"
            aria-label="Decorative location illustration; not an actual map"
          >
            <span className="map-road road-one" />
            <span className="map-road road-two" />
            <span className="map-road road-three" />
            <span className="map-marker">
              <MapPin size={25} /> St. Raphael
            </span>
            <small>ILLUSTRATIVE LOCATION · COURSE PROJECT</small>
          </div>
          <p className="small-note">These contact details are fictional.</p>
        </div>
        <form className="form-card" onSubmit={submit}>
          <span className="eyebrow">A NOTE TO OUR TEAM</span>
          <h3>What’s on your mind?</h3>
          <p>Use fictional details for this local-only form.</p>
          <div className="field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              minLength="3"
              placeholder="Your full name"
              onChange={() => setSent(false)}
            />
          </div>
          <div className="field">
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              autoComplete="email"
              type="email"
              required
              placeholder="you@example.com"
              onChange={() => setSent(false)}
            />
          </div>
          <div className="field">
            <label htmlFor="contact-message">Your message</label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows="5"
              placeholder="How can we help?"
              onChange={() => setSent(false)}
            />
          </div>
          <SweepButton type="submit">Submit message</SweepButton>
          {sent && (
            <p className="success-message" role="status">
              <Check size={18} /> Thank you. Your demonstration message was
              accepted locally. Nothing was sent.
            </p>
          )}
          <p className="small-note">
            This form demonstrates local interaction only.
          </p>
        </form>
      </div>
    </div>
  );
}
