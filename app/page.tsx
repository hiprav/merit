"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";

const destinations = [
  {
    id: "australia",
    number: "01",
    name: "Australia",
    title: "Build your global career.",
    description:
      "Explore recognised universities, industry-focused programs and post-study pathways.",
    image:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1600&q=85",
    tags: ["Undergraduate", "Postgraduate", "Research"],
    process: [
      "Profile and course counselling",
      "University application",
      "Offer acceptance and OSHC",
      "Student visa and departure support",
    ],
  },
  {
    id: "new-zealand",
    number: "02",
    name: "New Zealand",
    title: "Learn in a welcoming environment.",
    description:
      "Find practical learning, quality education and internationally recognised qualifications.",
    image:
      "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1600&q=85",
    tags: ["Diploma", "Undergraduate", "Postgraduate"],
    process: [
      "Academic profile assessment",
      "Course and institution selection",
      "Admission application",
      "Visa and pre-departure guidance",
    ],
  },
  {
    id: "usa",
    number: "03",
    name: "USA",
    title: "Give your ambition room to grow.",
    description:
      "Access leading universities, innovative programs and advanced research opportunities.",
    image:
      "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1600&q=85",
    tags: ["Undergraduate", "Masters", "Research"],
    process: [
      "University and funding strategy",
      "Application essays and documents",
      "Admission decision and I-20",
      "F-1 visa and arrival planning",
    ],
  },
  {
    id: "uk",
    number: "04",
    name: "UK",
    title: "A qualification with global reach.",
    description:
      "Pursue recognised qualifications and specialised courses across leading institutions.",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=85",
    tags: ["Foundation", "Undergraduate", "Postgraduate"],
    process: [
      "Course and eligibility review",
      "University application",
      "Offer and financial planning",
      "Student visa and arrival support",
    ],
  },
  {
    id: "canada",
    number: "05",
    name: "Canada",
    title: "Study with your future in mind.",
    description:
      "Discover career-oriented programs and diverse educational opportunities.",
    image:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1600&q=85",
    tags: ["Diploma", "Undergraduate", "Postgraduate"],
    process: [
      "Program and college selection",
      "Application and document review",
      "Offer and financial planning",
      "Study permit and departure guidance",
    ],
  },
  {
    id: "south-korea",
    number: "06",
    name: "South Korea",
    title: "Study at the edge of innovation.",
    description:
      "Explore scholarships, English-taught programs and technology-driven opportunities.",
    image:
      "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=1600&q=85",
    tags: ["Undergraduate", "Postgraduate", "Scholarships"],
    process: [
      "University and scholarship search",
      "Eligibility and application preparation",
      "Admission and funding confirmation",
      "Visa and arrival support",
    ],
  },
];

const fields = [
  ["fullName", "Full name", "text", "Your full name"],
  ["whatsappNumber", "WhatsApp number", "tel", "+91 00000 00000"],
  ["email", "Email address", "email", "you@example.com"],
  ["currentCity", "Current city", "text", "Where are you based?"],
];

type FormState = Record<string, string>;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDestination, setActiveDestination] = useState("");
  const [selectedDestination, setSelectedDestination] = useState<
    (typeof destinations)[number] | null
  >(null);
  const [form, setForm] = useState<FormState>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const update = (name: string, value: string) =>
    setForm((current) => ({ ...current, [name]: value }));
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error();
      setForm({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Merit Services home">
          <Image
            src="/merit-logo.webp"
            alt="Merit Services"
            width={178}
            height={52}
            priority
          />
        </a>
        <nav
          className={`main-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {destinations.map((destination) => (
            <a
              className={activeDestination === destination.id ? "active" : ""}
              key={destination.id}
              href={`#${destination.id}`}
              onClick={() => {
                setActiveDestination(destination.id);
                setMenuOpen(false);
              }}
            >
              <span>{destination.name}</span>
            </a>
          ))}
          <Link className="nav-contact" href="/contact" onClick={() => setMenuOpen(false)}>
            <span>Contact us</span>
          </Link>
          <a
            className="nav-button"
            href="#enquiry"
            onClick={() => setMenuOpen(false)}
          >
            Free consultation <span>↗</span>
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" /> Merit Education &amp; Migration
            Services
          </p>
          <h1>
            Your global
            <br />
            <em>journey</em> starts here.
          </h1>
          <p className="hero-copy">
            Study abroad, explore opportunities, and build your future with
            personalised education and migration guidance.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#destinations">
              Explore destinations <span>↓</span>
            </a>
            <a className="text-link" href="#enquiry">
              Free profile assessment <span>↗</span>
            </a>
          </div>
        </div>
        <div className="hero-note">
          <span>Scroll to explore</span>
          <span className="scroll-line" />
        </div>
        {/* <div className="hero-stamp">
          <span>Est.</span>
          <strong>2017</strong>
          <span>
            Education &amp;
            <br />
            migration
          </span>
        </div> */}
      </section>

      <section className="intro section-pad">
        <div className="section-label">01 / About Merit</div>
        <div className="intro-grid">
          <h2>
            Your trusted partner
            <br />
            <span>in education &amp; migration.</span>
          </h2>
          <div className="about-copy">
            <p>
              Established in 2017, Merit Education &amp; Migration Services is
              an international education and migration consultancy specialising
              in Study Abroad Services and Australian Migration, committed to
              helping students and individuals achieve their global aspirations.
            </p>
            <p>
              Through our India office in Mumbai, we provide comprehensive
              overseas education services across Australia, New Zealand, USA,
              UK, Canada and South Korea. From personalised education
              counselling and university selection to admission assistance,
              scholarship guidance and student visa applications, we support
              students at every stage of their international education journey.
            </p>
            <p>
              We specialise in Australian Migration Services, backed by the
              expertise of our Registered Migration Agents (MARA), providing
              professional guidance across skilled migration, permanent
              residency, employer-sponsored visas, partner visas, visitor visas
              and other Australian visa pathways in accordance with Australian
              immigration laws and regulations.
            </p>
            <p>
              With years of industry experience, a personalised approach,
              transparent communication and professional expertise, we are
              dedicated to helping our clients make informed decisions and
              achieve their education and migration goals.
            </p>
            {/* <a className="text-link" href="#enquiry">
              Get your profile assessed <span>↗</span>
            </a> */}
          </div>
        </div>
        <div className="stats-row">
          <div>
            <strong>2017</strong>
            <small>Merit established</small>
          </div>
          <div>
            <strong>06</strong>
            <small>Study destinations</small>
          </div>
          <div>
            <strong>1:1</strong>
            <small>Personal guidance</small>
          </div>
          <div className="stats-aside">
            Study.
            <br />
            Work. Migrate.
          </div>
        </div>
      </section>

      <section className="destination-section" id="destinations">
        <div className="section-pad destination-heading">
          <div className="section-label">02 / Study abroad</div>
          <h2>
            Six destinations.
            <br />
            <em>Endless</em> opportunities.
          </h2>
          <p>
            Discover international education across some of the world&apos;s
            leading study destinations.
          </p>
        </div>
        <div className="destination-list">
          {destinations.map((destination) => (
            <article
              className="destination-card"
              id={destination.id}
              key={destination.id}
            >
              <div
                className="destination-image"
                style={{ backgroundImage: `url(${destination.image})` }}
              >
                <span className="card-number">{destination.number}</span>
                <span className="card-kicker">Study in {destination.name}</span>
              </div>
              <div className="destination-copy">
                <h3>{destination.name}</h3>
                <h4>{destination.title}</h4>
                <p>{destination.description}</p>
                <div className="tag-list">
                  {destination.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <button
                  className="circle-arrow"
                  type="button"
                  onClick={() => setSelectedDestination(destination)}
                  aria-label={`View the study process for ${destination.name}`}
                >
                  ↗
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pathway section-pad">
        <div className="section-label">03 / Your pathway</div>
        <div className="pathway-heading">
          <h2>
            Clarity at every <em>step.</em>
          </h2>
          <p>Six simple steps towards your future.</p>
        </div>
        <div className="steps">
          {[
            [
              "01",
              "Free profile assessment",
              "Understand your eligibility and academic options.",
            ],
            [
              "02",
              "Country & university selection",
              "Identify suitable destinations and courses.",
            ],
            [
              "03",
              "Admission application",
              "Prepare and submit your university applications.",
            ],
            [
              "04",
              "Receive your offer",
              "Review your offer and complete admission requirements.",
            ],
            [
              "05",
              "Visa application",
              "Prepare the required documents for your student visa.",
            ],
            [
              "06",
              "Begin your global journey",
              "Receive pre-departure guidance and prepare for your studies.",
            ],
          ].map(([number, title, description]) => (
            <div className="step" key={number}>
              <span>{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="migration section-pad">
        <div className="section-label">04 / Australian migration</div>
        <div className="migration-heading">
          <h2>
            Your pathway
            <br />
            to <em>Australia.</em>
          </h2>
          <p>
            Whether you are visiting, reuniting with family, or exploring
            permanent residency, Merit helps you understand your visa options
            and requirements.
          </p>
        </div>
        <div className="migration-grid">
          {[
            ["General Skilled Migration", "189, 190 & 491"],
            ["Employer-Sponsored Visas", "482, 186 & 494"],
            ["Partner Visas", "309/100 & 820/801"],
            ["Visitor Visas", "600"],
            ["Temporary Graduate", "485"],
            ["Skills Assessments", "Relevant authorities"],
          ].map(([name, category]) => (
            <div className="migration-card" key={name}>
              <span>↗</span>
              <strong>{name}</strong>
              <small>{category}</small>
            </div>
          ))}
        </div>
        <a className="button button-dark" href="#enquiry">
          Discuss your migration options <span>↗</span>
        </a>
      </section>

      <section className="enquiry section-pad" id="enquiry">
        <div className="enquiry-intro">
          <div className="section-label">05 / Let&apos;s talk</div>
          <h2>
            Ready to take
            <br />
            <em>the next step?</em>
          </h2>
          <p>
            Your international future starts with the right guidance. Share your
            profile and our team will help you explore your options.
          </p>
          <div className="enquiry-contact">
            <span>Prefer WhatsApp?</span>
            <a href="https://wa.me/919082494191">
              +91 9082494191 <span>↗</span>
            </a>
          </div>
        </div>
        <form className="enquiry-form" onSubmit={submit}>
          <div className="form-grid">
            {fields.map(([name, label, type, placeholder]) => (
              <label key={name}>
                {label}
                <input
                  required
                  name={name}
                  type={type}
                  placeholder={placeholder}
                  value={form[name] ?? ""}
                  onChange={(event) => update(name, event.target.value)}
                />
              </label>
            ))}
            <label>
              Highest academic qualification
              <select
                required
                name="highestAcademicQualification"
                value={form.highestAcademicQualification ?? ""}
                onChange={(event) =>
                  update("highestAcademicQualification", event.target.value)
                }
              >
                <option value="">Select qualification</option>
                <option>Higher Secondary / 12th</option>
                <option>Diploma</option>
                <option>Bachelor&apos;s degree</option>
                <option>Master&apos;s degree</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              Preferred study level
              <select
                required
                name="preferredStudyLevel"
                value={form.preferredStudyLevel ?? ""}
                onChange={(event) =>
                  update("preferredStudyLevel", event.target.value)
                }
              >
                <option value="">Select study level</option>
                <option>Vocational / TAFE</option>
                <option>Bachelor&apos;s</option>
                <option>Master&apos;s</option>
                <option>PhD / Research</option>
              </select>
            </label>
            <label>
              Preferred intake
              <select
                required
                name="preferredIntake"
                value={form.preferredIntake ?? ""}
                onChange={(event) =>
                  update("preferredIntake", event.target.value)
                }
              >
                <option value="">Select intake</option>
                <option>January - March</option>
                <option>April - June</option>
                <option>July - September</option>
                <option>October - December</option>
                <option>Not sure yet</option>
              </select>
            </label>
          </div>
          <button
            className="button button-coral"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Book a free consultation ↗"}
          </button>
          {status === "success" && (
            <p className="form-message success">
              Thank you. Your enquiry is on its way.
            </p>
          )}
          {status === "error" && (
            <p className="form-message error">
              Something went wrong. Please try again or contact us on WhatsApp.
            </p>
          )}
        </form>
      </section>

      <section className="office-section section-pad" id="contact">
        <div className="office-card">
          <div className="office-details">
            <div className="office-detail">
              <span className="contact-icon" aria-hidden="true">
                ⌖
              </span>
              <div>
                <strong>Mumbai office</strong>
                <p>
                  101, Icon Bellevue, Ramdas Sutrale Marg,
                  <br />
                  Opp. ICICI Bank, Borivali West,
                  <br />
                  Mumbai, Maharashtra - 400092
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=101+Icon+Bellevue+Ramdas+Sutrale+Marg+Borivali+West+Mumbai+400092"
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions ↗
                </a>
              </div>
            </div>
            <div className="office-detail">
              <span className="contact-icon" aria-hidden="true">
                ⌕
              </span>
              <div>
                <strong>Call us</strong>
                <a href="tel:+919082494191">+91 9082494191</a>
              </div>
            </div>
            <div className="office-detail">
              <span className="contact-icon" aria-hidden="true">
                ✉
              </span>
              <div>
                <strong>Email us</strong>
                <a href="mailto:india@meritservices.com.au">
                  india@meritservices.com.au
                </a>
              </div>
            </div>
          </div>
          <div className="map-frame">
            <iframe
              title="Merit Education and Migration Services Mumbai office"
              src="https://www.google.com/maps?q=101%20Icon%20Bellevue%2C%20Ramdas%20Sutrale%20Marg%2C%20Borivali%20West%2C%20Mumbai%20400092&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <Image
            src="/merit-logo.webp"
            alt="Merit Services"
            width={150}
            height={44}
          />
          <p>
            Education &amp; Migration Services
            <br />
            Study · Work · Migrate
          </p>
          <a className="footer-arrow" href="#top">
            Back to top ↑
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Merit Education &amp; Migration Services.</span>
          <span>All rights reserved.</span>
        </div>
      </footer>
      {selectedDestination && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setSelectedDestination(null)}
        >
          <section
            className="country-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="country-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              onClick={() => setSelectedDestination(null)}
              aria-label="Close country details"
            >
              ×
            </button>
            <p className="section-label">Study abroad process</p>
            <h2 id="country-modal-title">
              Study in <em>{selectedDestination.name}</em>
            </h2>
            <p className="modal-summary">
              A clear, guided route from your first conversation to your first
              day in {selectedDestination.name}.
            </p>
            <ol className="modal-process">
              {selectedDestination.process.map((step, index) => (
                <li key={step}>
                  <span>0{index + 1}</span>
                  <strong>{step}</strong>
                </li>
              ))}
            </ol>
            <a
              className="button button-dark"
              href="#enquiry"
              onClick={() => setSelectedDestination(null)}
            >
              Talk to an advisor <span>↗</span>
            </a>
          </section>
        </div>
      )}
    </main>
  );
}
