"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

const destinations = [
  {
    id: "india",
    number: "01",
    name: "India",
    kicker: "Home base",
    title: "Start close to home. Think beyond borders.",
    description:
      "Build the academic foundation, confidence, and clarity you need before taking your next big step abroad.",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=85",
    tags: ["Foundation", "Career planning", "IELTS & PTE"],
    process: ["Profile and course counselling", "University or institute application", "Offer letter and financial planning", "Visa preparation and departure support"],
  },
  {
    id: "australia",
    number: "02",
    name: "Australia",
    kicker: "Our speciality",
    title: "A brighter route to your global career.",
    description:
      "Find practical courses, world-class campuses, and a student experience designed around your future, not just your next offer letter.",
    image:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1600&q=85",
    tags: ["VET & TAFE", "Higher education", "Student visa"],
    process: ["Course and campus shortlisting", "Application and document review", "Offer acceptance and OSHC", "Subclass 500 visa and pre-departure"],
  },
  {
    id: "america",
    number: "03",
    name: "America",
    kicker: "Big opportunities",
    title: "Go where your ambition gets room to grow.",
    description:
      "Explore flexible programs, ambitious communities, and a clear application strategy for the United States.",
    image:
      "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1600&q=85",
    tags: ["STEM programs", "Scholarships", "University pathway"],
    process: ["University and funding strategy", "Application, essays, and recommendations", "Admission decision and I-20", "F-1 visa interview and arrival planning"],
  },
  {
    id: "germany",
    number: "04",
    name: "Germany",
    kicker: "Future-focused",
    title: "Learn in the engine room of Europe.",
    description:
      "Make an informed move into a culture of research, innovation, and industry-led education.",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1600&q=85",
    tags: ["Public universities", "Research", "Engineering"],
    process: ["Program and eligibility assessment", "Uni-Assist or direct application", "Admission and blocked-account guidance", "National visa and relocation support"],
  },
  {
    id: "europe",
    number: "05",
    name: "Europe",
    kicker: "Many doors",
    title: "One continent. A world of possibilities.",
    description:
      "Compare study destinations across Europe and find the right balance of lifestyle, affordability, and opportunity.",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1600&q=85",
    tags: ["Multi-country", "Affordable study", "Global network"],
    process: ["Compare countries and entry rules", "Course and institution shortlisting", "Application and funding planning", "Visa, travel, and settlement guidance"],
  },
];

const formFields = [
  { name: "fullName", label: "Full name", type: "text", placeholder: "Your full name" },
  { name: "whatsappNumber", label: "WhatsApp number", type: "tel", placeholder: "+91 00000 00000" },
  { name: "email", label: "Email address", type: "email", placeholder: "you@example.com" },
  { name: "currentCity", label: "Current city", type: "text", placeholder: "Where are you based?" },
];

type FormState = Record<string, string>;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDestination, setActiveDestination] = useState("");
  const [selectedDestination, setSelectedDestination] = useState<(typeof destinations)[number] | null>(null);
  const [form, setForm] = useState<FormState>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const updateField = (name: string, value: string) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitEnquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Unable to submit");
      setForm({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Merit Services home">
          <Image src="/merit-logo.webp" alt="Merit Services" width={178} height={52} priority />
        </a>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {destinations.map((destination) => (
            <a className={activeDestination === destination.id ? "active" : ""} key={destination.id} href={`#${destination.id}`} onClick={() => { setActiveDestination(destination.id); setMenuOpen(false); }}>
              <span>{destination.name}</span>
            </a>
          ))}
          <a className="nav-button" href="#enquiry" onClick={() => setMenuOpen(false)}>Plan your move <span>↗</span></a>
        </nav>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> Your next chapter starts here</p>
          <h1>Make your<br /><em>move</em> matter.</h1>
          <p className="hero-copy">Personal guidance for students ready to study further, go further, and make somewhere new feel like home.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#destinations">Explore destinations <span>↓</span></a>
            <a className="text-link" href="#enquiry">Talk to an advisor <span>↗</span></a>
          </div>
        </div>
        <div className="hero-note"><span>Scroll to explore</span><span className="scroll-line" /></div>
        <div className="hero-stamp"><span>Est.</span><strong>2016</strong><span>Global education<br />advisors</span></div>
      </section>

      <section className="intro section-pad">
        <div className="section-label">01 / The Merit approach</div>
        <div className="intro-grid">
          <h2>More than an application.<br /><span>A plan for your life.</span></h2>
          <div><p>Choosing where to study can feel like a lot. We make it feel possible. Our advisors listen first, then bring the right course, country, and next step into focus.</p><a className="text-link" href="#enquiry">Meet your future <span>↗</span></a></div>
        </div>
        <div className="stats-row"><div><strong>10<span>+</span></strong><small>Years of experience</small></div><div><strong>12<span>k</span></strong><small>Students guided</small></div><div><strong>94<span>%</span></strong><small>Visa success rate</small></div><div className="stats-aside">Thoughtful advice.<br />Real outcomes.</div></div>
      </section>

      <section className="destination-section" id="destinations">
        <div className="section-pad destination-heading"><div className="section-label">02 / Find your direction</div><h2>Where will<br /><em>you</em> go?</h2><p>Every destination opens a different door. Explore the places where your ambitions can take shape.</p></div>
        <div className="destination-list">
          {destinations.map((destination) => (
            <article className="destination-card" id={destination.id} key={destination.id}>
              <div className="destination-image" style={{ backgroundImage: `url(${destination.image})` }}><span className="card-number">{destination.number}</span><span className="card-kicker">{destination.kicker}</span></div>
              <div className="destination-copy"><h3>{destination.name}</h3><h4>{destination.title}</h4><p>{destination.description}</p><div className="tag-list">{destination.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button className="circle-arrow" type="button" onClick={() => setSelectedDestination(destination)} aria-label={`View the study process for ${destination.name}`}>↗</button></div>
            </article>
          ))}
        </div>
      </section>

      <section className="pathway section-pad"><div className="section-label">03 / Your pathway</div><div className="pathway-grid"><h2>Clarity at<br />every <em>step.</em></h2><div className="steps"><div className="step"><span>01</span><div><h3>Discover</h3><p>We learn about your goals, strengths, and the life you want to build.</p></div></div><div className="step"><span>02</span><div><h3>Design</h3><p>We shape a realistic study plan around your course, budget, and destination.</p></div></div><div className="step"><span>03</span><div><h3>Depart</h3><p>We stay beside you through applications, visas, and your first day abroad.</p></div></div></div></div></section>

      <section className="enquiry section-pad" id="enquiry"><div className="enquiry-intro"><div className="section-label">04 / Let&apos;s talk</div><h2>Tell us where<br /><em>you&apos;re headed.</em></h2><p>Share a few details and one of our advisors will be in touch within one business day.</p><div className="enquiry-contact"><span>Prefer WhatsApp?</span><a href="https://wa.me/919999999999">+91 99999 99999 <span>↗</span></a></div></div><form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-grid">{formFields.map((field) => <label key={field.name}>{field.label}<input required name={field.name} type={field.type} placeholder={field.placeholder} value={form[field.name] ?? ""} onChange={(event) => updateField(field.name, event.target.value)} /></label>)}<label>{"Highest academic qualification"}<select required name="highestAcademicQualification" value={form.highestAcademicQualification ?? ""} onChange={(event) => updateField("highestAcademicQualification", event.target.value)}><option value="">Select qualification</option><option>Higher Secondary / 12th</option><option>Diploma</option><option>Bachelor&apos;s degree</option><option>Master&apos;s degree</option><option>Other</option></select></label><label>Preferred study level<select required name="preferredStudyLevel" value={form.preferredStudyLevel ?? ""} onChange={(event) => updateField("preferredStudyLevel", event.target.value)}><option value="">Select study level</option><option>Vocational / TAFE</option><option>Bachelor&apos;s</option><option>Master&apos;s</option><option>PhD / Research</option><option>English language</option></select></label><label>Preferred intake<select required name="preferredIntake" value={form.preferredIntake ?? ""} onChange={(event) => updateField("preferredIntake", event.target.value)}><option value="">Select intake</option><option>January - March</option><option>April - June</option><option>July - September</option><option>October - December</option><option>Not sure yet</option></select></label></div><button className="button button-coral" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Start the conversation ↗"}</button>{status === "success" && <p className="form-message success">Thank you. Your enquiry is on its way.</p>}{status === "error" && <p className="form-message error">Something went wrong. Please try again or contact us on WhatsApp.</p>}</form></section>

      <section className="office-section section-pad" id="contact"><div className="office-card"><div className="office-details"><div className="office-detail"><span className="contact-icon" aria-hidden="true">⌖</span><div><strong>Our office</strong><p>Raheja Excelsior, Near AC Market,<br />Tardeo, Mumbai Maharashtra 400034</p><a href="https://www.google.com/maps/search/?api=1&query=Raheja+Excelsior+Near+AC+Market+Tardeo+Mumbai" target="_blank" rel="noreferrer">Get directions ↗</a></div></div><div className="office-detail"><span className="contact-icon" aria-hidden="true">⌕</span><div><strong>Call us</strong><a href="tel:+919326746910">+91 9326746910</a></div></div><div className="office-detail"><span className="contact-icon" aria-hidden="true">✉</span><div><strong>Email us</strong><a href="mailto:hipravwaghela1579@gmail.com">hipravwaghela1579@gmail.com</a></div></div></div><div className="map-frame"><iframe title="Merit Services office location" src="https://www.google.com/maps?q=Raheja%20Excelsior%2C%20Near%20AC%20Market%2C%20Tardeo%2C%20Mumbai%20400034&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div></section>

      <footer className="site-footer"><div className="footer-top"><Image src="/merit-logo.webp" alt="Merit Services" width={150} height={44} /><p>Helping ambitious students<br />find their way forward.</p><a className="footer-arrow" href="#top">Back to top ↑</a></div><div className="footer-bottom"><span>© 2026 Merit Services. All rights reserved.</span><span>Made for the next chapter.</span></div></footer>
      {selectedDestination && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedDestination(null)}><section className="country-modal" role="dialog" aria-modal="true" aria-labelledby="country-modal-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" onClick={() => setSelectedDestination(null)} aria-label="Close country details">×</button><p className="section-label">Study abroad process</p><h2 id="country-modal-title">Study in <em>{selectedDestination.name}</em></h2><p className="modal-summary">A clear, guided route from your first conversation to your first day in {selectedDestination.name}.</p><ol className="modal-process">{selectedDestination.process.map((step, index) => <li key={step}><span>0{index + 1}</span><strong>{step}</strong></li>)}</ol><a className="button button-dark" href="#enquiry" onClick={() => setSelectedDestination(null)}>Talk to an advisor <span>↗</span></a></section></div>}
    </main>
  );
}
