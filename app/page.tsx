"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, PointerEvent, useEffect, useState } from "react";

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

const partnerSlides = [
  [
    ["SWINBURNE", "Swinburne University of Technology", "swinburne"],
    ["VICTORIA", "Victoria University", "victoria"],
    ["UC", "University of Canberra", "canberra"],
    ["CSU", "Charles Sturt University", "charles-sturt"],
    ["UTAS", "University of Tasmania", "tasmania"],
  ],
  [
    ["UP", "UP Education", "up"],
    ["TasTAFE", "TasTAFE", "tastafe"],
    ["CIM", "Canterbury Institute of Management", "cim"],
    ["IHM", "IHM Australia", "ihm"],
    ["UTAS", "University of Tasmania", "tasmania"],
  ],
  [
    ["CSU", "Charles Sturt University", "charles-sturt"],
    ["UC", "University of Canberra", "canberra"],
    ["SWINBURNE", "Swinburne University of Technology", "swinburne"],
    ["VICTORIA", "Victoria University", "victoria"],
    ["LMU", "London Metropolitan University", "london"],
  ],
  [
    ["TasTAFE", "TasTAFE", "tastafe"],
    ["UP", "UP Education", "up"],
    ["VIT", "Victorian Institute of Technology", "vit"],
    ["AE", "Acknowledge Education", "acknowledge"],
    ["SCHE", "Southern Cross Education Institute", "sche"],
  ],
  [
    ["KOI", "King's Own Institute", "koi"],
    ["IMC", "Australian National Institute of Management and Commerce", "imc"],
    ["CIM", "Canterbury Institute of Management", "cim"],
    ["IHM", "IHM Australia", "ihm"],
    ["LMU", "London Metropolitan University", "london"],
  ],
] as const;

const partnerItems = partnerSlides.flat();

const countryGuides: Record<string, { intakes: string; sections: { title: string; items: string[] }[] }> = {
  australia: { intakes: "February & July", sections: [
    { title: "Basic admission requirements", items: ["12th Standard for undergraduate programmes", "Relevant bachelor's degree for postgraduate programmes", "IELTS, PTE or accepted equivalent", "Course-specific academic requirements"] },
    { title: "Admission document checklist", items: ["Valid passport", "Academic transcripts and certificates", "English language test results", "Statement of Purpose, if required", "Resume and recommendation letters, if required"] },
    { title: "Student visa requirements - Subclass 500", items: ["Confirmation of Enrolment (CoE)", "Overseas Student Health Cover (OSHC)", "Genuine Student (GS) requirement", "Evidence of financial capacity, as applicable", "Health and character requirements"] },
    { title: "Scholarship opportunities", items: ["University scholarships", "Academic merit-based scholarships", "Course-specific scholarships"] },
  ] },
  uk: { intakes: "January, May & September", sections: [
    { title: "Basic admission requirements", items: ["12th Standard or equivalent for undergraduate programmes", "Relevant bachelor's degree for postgraduate programmes", "University-specific academic grades", "IELTS, PTE or other accepted English language evidence", "English language exemption at eligible institutions", "Work experience for selected programmes"] },
    { title: "Admission document checklist", items: ["Valid passport", "10th and 12th Standard marksheets and certificates", "Degree certificate and academic transcripts, if applicable", "English language proficiency evidence", "Statement of Purpose (SOP)", "Letters of Recommendation (LOR), where required", "Updated resume (CV), where required", "Employment and study gap documents, if applicable"] },
    { title: "Student visa requirements - UK Student Visa", items: ["Valid passport", "Confirmation of Acceptance for Studies (CAS)", "Financial evidence for tuition fees and living expenses, where required", "Education loan or financial sponsorship documents, if applicable", "Tuberculosis (TB) test certificate, where required", "English language evidence, where required", "ATAS certificate for applicable courses", "Student visa application and Immigration Health Surcharge payment"] },
    { title: "Scholarship opportunities", items: ["University scholarships", "Academic merit-based scholarships", "International student tuition fee discounts", "Eligible postgraduate scholarships"] },
  ] },
  usa: { intakes: "January, February & August Multiple intakes at selected institutions", sections: [
    { title: "Basic admission requirements", items: ["12th Standard or equivalent for undergraduate programmes", "Relevant bachelor's degree for postgraduate programmes", "University-specific academic grades and GPA requirements", "IELTS, TOEFL, Duolingo or other accepted English language evidence", "SAT, ACT, GRE or GMAT, where required"] },
    { title: "Admission document checklist", items: ["Valid passport", "10th and 12th Standard marksheets and certificates", "Degree certificate and academic transcripts, if applicable", "English language test results", "SAT, ACT, GRE or GMAT results, if required", "Statement of Purpose or admission essays", "Letters of Recommendation (LOR)", "Updated resume (CV), where required", "Financial documents, where required"] },
    { title: "Student visa requirements - F-1 Visa", items: ["Valid passport", "Form I-20 issued by an SEVP-certified institution", "DS-160 confirmation page", "SEVIS I-901 fee payment receipt", "Visa application fee receipt and appointment confirmation", "Financial capacity and sponsorship evidence", "Academic qualifications and test results", "Evidence supporting temporary study intentions", "Visa interview, as required"] },
    { title: "Scholarship opportunities", items: ["University scholarships", "Academic merit-based scholarships", "Institutional financial aid", "Graduate research assistantships", "Graduate teaching assistantships"] },
  ] },
  "south-korea": { intakes: "March & September", sections: [
    { title: "Basic admission requirements", items: ["12th Standard or equivalent for bachelor's programmes", "Relevant bachelor's degree for master's programmes", "University-specific academic grades", "English language proficiency for English-taught programmes", "TOPIK proficiency for Korean-taught programmes, where required", "Admission without IELTS at selected universities, subject to eligibility"] },
    { title: "Admission document checklist", items: ["Valid passport", "10th and 12th Standard marksheets and certificates", "Bachelor's degree certificate and academic transcripts, if applicable", "Apostilled academic certificates and transcripts, as required", "English language proficiency or TOPIK results, where applicable", "Medium of Instruction (MOI) certificate, where accepted", "Statement of Purpose (SOP) and study plan", "Letters of Recommendation (LOR), where required", "Birth certificate or family relationship documents", "Parents' identification documents", "Bank balance certificate and financial sponsorship documents"] },
    { title: "Student visa requirements - D-2 Visa", items: ["Valid passport", "Visa application form and photographs", "Certificate of Admission (CoA)", "University business registration certificate", "Apostilled academic documents, where required", "Bank balance certificate and financial evidence", "Financial sponsorship and family relationship documents, if applicable", "Tuition fee payment receipt, where required", "Tuberculosis (TB) test certificate, where required"] },
    { title: "Scholarship opportunities", items: ["University scholarships", "Academic merit-based scholarships", "Partial or full tuition fee scholarships, subject to eligibility", "English and Korean language proficiency-based scholarships"] },
  ] },
  canada: { intakes: "January & September", sections: [
    { title: "Basic admission requirements", items: ["12th Standard or equivalent for undergraduate and diploma programmes", "Relevant bachelor's degree for postgraduate programmes", "Institution-specific academic grades", "IELTS, TOEFL, PTE or other accepted English language evidence", "Course-specific prerequisites and work experience, where required"] },
    { title: "Admission document checklist", items: ["Valid passport", "10th and 12th Standard marksheets and certificates", "Degree or diploma certificates and academic transcripts", "English language proficiency results", "Statement of Purpose (SOP), where required", "Updated resume (CV), where required", "Letters of Recommendation, where required", "Employment and study gap evidence, if applicable"] },
    { title: "Student visa requirements - Study Permit", items: ["Valid passport", "Letter of Acceptance (LOA) from a Designated Learning Institution (DLI)", "Provincial or Territorial Attestation Letter (PAL/TAL), where applicable", "Quebec Acceptance Certificate (CAQ), where applicable", "Financial evidence for tuition fees, living expenses and transportation", "Tuition fee payment or education loan evidence, if applicable", "Study plan or letter of explanation", "Biometrics and medical examination, where required", "Additional country-specific supporting documents"] },
    { title: "Scholarship opportunities", items: ["University and college scholarships", "International student entrance scholarships", "Academic merit-based scholarships", "Graduate research funding opportunities"] },
  ] },
  "new-zealand": { intakes: "February & September additional intakes at selected institutions", sections: [
    { title: "Basic admission requirements", items: ["12th Standard or equivalent for undergraduate programmes", "Relevant bachelor's degree for postgraduate programmes", "Institution-specific academic grades", "IELTS, PTE, TOEFL or other accepted English language evidence", "Relevant work experience for selected programmes"] },
    { title: "Admission document checklist", items: ["Valid passport", "10th and 12th Standard marksheets and certificates", "Degree certificate and academic transcripts", "English language proficiency results", "Statement of Purpose (SOP), where required", "Updated resume (CV), where required", "Letters of Recommendation, where required", "Employment and study gap evidence, if applicable"] },
    { title: "Student visa requirements - Fee Paying Student Visa", items: ["Valid passport", "Offer of Place from an approved education provider", "Tuition fee payment evidence or applicable payment arrangements", "Financial evidence for living expenses", "Financial sponsorship or education loan documents, if applicable", "Evidence of genuine study intentions", "Medical and travel insurance requirements", "Medical examination and police clearance, where required", "Evidence of onward travel or sufficient funds"] },
    { title: "Scholarship opportunities", items: ["University scholarships", "International student scholarships", "Academic merit-based scholarships", "Undergraduate and postgraduate tuition fee scholarships"] },
  ] },
};

const fields = [
  ["fullName", "Full name", "text", "Your full name"],
  ["whatsappNumber", "WhatsApp number", "tel", "+91 00000 00000"],
  ["email", "Email address", "email", "you@example.com"],
  ["currentCity", "Current city", "text", "Where are you based?"],
];

type FormState = Record<string, string>;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": "#organization",
      name: "Merit Education & Migration Services",
      description:
        "Study abroad consultancy in Mumbai providing education counselling, university admissions, scholarship guidance and student visa support.",
      telephone: "+91 9082494191",
      email: "india@meritservices.com.au",
      address: {
        "@type": "PostalAddress",
        streetAddress: "101, Icon Bellevue, Ramdas Sutrale Marg, Borivali West",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        postalCode: "400092",
        addressCountry: "IN",
      },
      areaServed: "Mumbai",
      sameAs: [
        "https://www.instagram.com/merit_studyabroadconsultant",
        "https://www.facebook.com/share/1DUSieEYiK/",
      ],
    },
    {
      "@type": "Service",
      name: "Study Abroad Consulting",
      provider: { "@id": "#organization" },
      serviceType: "International education consultancy",
      areaServed: "Mumbai",
      description:
        "Guidance to study in South Korea, Australia and the UK, including master's course selection, university applications and student visa preparation.",
    },
  ],
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [activePartnerSlide, setActivePartnerSlide] = useState(0);
  const [partnerStep, setPartnerStep] = useState(4);
  const [partnerDrag, setPartnerDrag] = useState({ start: 0, offset: 0 });
  const [isDraggingPartners, setIsDraggingPartners] = useState(false);
  const [activeDestination, setActiveDestination] = useState("");
  const [selectedDestination, setSelectedDestination] = useState<
    (typeof destinations)[number] | null
  >(null);
  const [form, setForm] = useState<FormState>({});
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % 3);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const updatePartnerStep = () => setPartnerStep(window.innerWidth <= 800 ? 2 : 4);
    updatePartnerStep();
    window.addEventListener("resize", updatePartnerStep);
    return () => window.removeEventListener("resize", updatePartnerStep);
  }, []);

  useEffect(() => {
    if (isDraggingPartners) return;
    const timer = window.setInterval(() => {
      setActivePartnerSlide((current) => (current + 1) % partnerItems.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isDraggingPartners]);

  function startPartnerDrag(event: PointerEvent<HTMLDivElement>) {
    setIsDraggingPartners(true);
    setPartnerDrag({ start: event.clientX, offset: 0 });
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function movePartnerDrag(event: PointerEvent<HTMLDivElement>) {
    if (!isDraggingPartners) return;
    setPartnerDrag((current) => ({ ...current, offset: event.clientX - current.start }));
  }

  function finishPartnerDrag() {
    if (!isDraggingPartners) return;
    if (Math.abs(partnerDrag.offset) > 55) {
        setActivePartnerSlide((current) =>
        partnerDrag.offset < 0
          ? (current + 1) % partnerItems.length
          : (current - 1 + partnerItems.length) % partnerItems.length,
      );
    }
    setIsDraggingPartners(false);
    setPartnerDrag({ start: 0, offset: 0 });
  }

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

  async function copyPhoneNumber() {
    await navigator.clipboard.writeText("9082494191");
    setPhoneCopied(true);
    window.setTimeout(() => setPhoneCopied(false), 1800);
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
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
          <Link
            className="nav-contact"
            href="/contact"
            onClick={() => setMenuOpen(false)}
          >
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

      <a className="back-to-top" href="#top" aria-label="Back to top">  
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5M6.5 10.5 12 5l5.5 5.5" />
        </svg>
      </a>

      <section className="hero" id="top">
        <div className="hero-slideshow" aria-label="Study abroad destinations">
          {destinations.slice(0, 3).map((destination, index) => (
            <div
              aria-hidden={heroSlide !== index}
              className={`hero-image-slide ${heroSlide === index ? "is-active" : ""}`}
              key={destination.id}
              style={{ backgroundImage: `url(${destination.image})` }}
            />
          ))}
        </div>
        <div className="hero-video-overlay" />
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
            {/* <a className="text-link" href="#enquiry">
              Free profile assessment <span>↗</span>
            </a> */}
          </div>
        </div>
        <div className="hero-slide-dots">
          {["Australia", "New Zealand", "USA"].map((name, index) => (
            <button
              aria-label={`Show ${name} image`}
              className={heroSlide === index ? "is-active" : ""}
              key={name}
              onClick={() => setHeroSlide(index)}
              type="button"
            />
          ))}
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

      <section className="seo-programs section-pad" aria-labelledby="programs-title">
        <div className="section-label">03 / Choose your destination</div>
        <div className="seo-programs-heading">
          <h2 id="programs-title">
            Find the right course for your <em>next chapter.</em>
          </h2>
          <p>
            Planning to study abroad from Mumbai? Merit helps you compare
            universities, courses and entry requirements so you can make an
            informed decision about your international education.
          </p>
        </div>
        <div className="seo-program-grid">
          <article>
            <span>01</span>
            <h3>Study in South Korea</h3>
            <p>
              Explore English-taught degrees, technology-focused universities
              and scholarship opportunities in South Korea. We support your
              application, documents and D-2 student visa preparation.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Study in Australia</h3>
            <p>
              Choose an Australian university or institution with guidance on
              course selection, admission applications, scholarships and the
              Subclass 500 student visa.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Study in the UK</h3>
            <p>
              Plan your UK education journey with support for university
              applications, postgraduate options, financial documents and the
              UK Student Visa process.
            </p>
          </article>
        </div>
        <p className="seo-programs-footer">
          Looking for a master&apos;s in South Korea, a master&apos;s in
          Australia or a master&apos;s in the UK? Share your academic profile
          for personalised course and university guidance.
        </p>
      </section>

      <section className="pathway section-pad">
        <div className="section-label">04 / Your pathway</div>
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
          <div className="migration-copy">
            <p>
              With extensive expertise in Australian migration and the
              professional support of our Australia-based Registered Migration
              Agents (MARA), we help you identify the most suitable visa and
              permanent residency (PR) pathways.
            </p>
            <p>
              Our team works closely with you to assess your eligibility,
              develop a personalised migration strategy and guide you through
              every stage of your Australian migration journey with confidence.
            </p>
          </div>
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

      {/* <section className="partners" aria-labelledby="partners-title">
        <div className="partners-inner">
          <div className="partners-heading">
            <h2 id="partners-title">Our Partners</h2>
          </div>
          <div
            className="partners-slider"
            onPointerCancel={finishPartnerDrag}
            onPointerDown={startPartnerDrag}
            onPointerMove={movePartnerDrag}
            onPointerUp={finishPartnerDrag}
            role="region"
            aria-label="Our partner institutions"
          >
            <div
              className={`partners-track${isDraggingPartners ? " is-dragging" : ""}`}
              style={{
                transform: `translate3d(calc(-${activePartnerSlide * partnerStep}% + ${partnerDrag.offset}px), 0, 0)`,
              }}
            >
              {partnerItems.map(([shortName, name, tone], itemIndex) => (
                <div className={`partner-logo partner-logo-${tone}`} aria-hidden={activePartnerSlide !== itemIndex} key={`${name}-${itemIndex}`}>
                  <span className="partner-mark">{shortName}</span>
                  <span className="partner-name">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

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
                  Opp. ICICI Bank, Off Chandavarkar road,
                  <br />
                   Borivali West, Mumbai, Maharashtra - 400092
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
          {/* <a className="footer-arrow" href="#top">
            Back to top ↑
          </a> */}
        </div>
        <div className="footer-social" aria-label="Social media">
          <p>Connect Us</p>
          <a
            aria-label="Instagram"
            href="https://www.instagram.com/merit_studyabroadconsultant?avpt=MXhsNWJhbXE0bGw2NA%3D%3D&utm_source=qr&wa_status_inline=true"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" className="social-dot" />
            </svg>
          </a>
          <a
            aria-label="Facebook"
            href="https://www.facebook.com/share/1DUSieEYiK/?mibextid=wwXIfr"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a22 22 0 0 0-2.4-.1c-2.4 0-4 1.5-4 4.1V10H8.2v3H11v8" />
            </svg>
          </a>
          <button
            className="footer-whatsapp"
            aria-label="Copy WhatsApp number 9082494191"
            onClick={copyPhoneNumber}
            type="button"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.4 19.2 7.5 16A7.5 7.5 0 1 1 10.1 18z" />
              <path d="M9.5 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2.1.4-.1.6l-.5.6c.5 1 1.3 1.7 2.3 2.1l.5-.6c.2-.2.4-.2.7-.1l1.3.6c.3.1.4.3.3.6-.2.8-.8 1.2-1.5 1.2-2.6-.1-5.7-2.8-5.8-5.3 0-.4.2-.8.5-1.1z" />
            </svg>
          </button>            <span>{phoneCopied ? "Copied" : ""}</span>

        </div>
        <div className="footer-bottom">
          <span>© 2026 MVES Merit Education &amp; Migration Services LLP</span>
          <span>By Hiprav waghela</span>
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
              A practical guide to studying in {selectedDestination.name}.
              Requirements can vary by institution and applicant profile.
            </p>
            <p className="guide-intake">
              <strong>Major intakes</strong>{" "}
              {countryGuides[selectedDestination.id].intakes}
            </p>
            <div className="guide-accordions">
              {countryGuides[selectedDestination.id].sections.map(
                (section, index) => (
                  <details key={section.title} open={index === 0}>
                    <summary>
                      <span>0{index + 1}</span>
                      <strong>{section.title}</strong>
                      <b>+</b>
                    </summary>
                    <ul>
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </details>
                ),
              )}
            </div>
            <p className="guide-disclaimer">
              Admission requirements, documentation, intake availability,
              scholarships and visa requirements may vary. Contact Merit for a
              personalised assessment.
            </p>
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
