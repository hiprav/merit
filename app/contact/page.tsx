"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const offices = {
  Australia: [
    [
      "Sydney",
      "Lumiere Commercial, Suite 3, Level 12, 101 Bathurst Street, Sydney NSW 2000",
      "02 80 336 374 | 0466 869 732",
      "info@meritservices.com.au",
    ],
    [
      "Tasmania",
      "Level 1, 131 Liverpool Street, Hobart TAS 7000",
      "03 62 009 531 | 0467 796 245",
      "info@meritservices.com.au",
    ],
    [
      "Melbourne",
      "Suite 202, Little Collins St, VIC 3000",
      "03 99 895 979 | 0447 247 061 | 0493 980 311",
      "hello.melbourne@meritservices.com.au",
    ],
    [
      "Canberra",
      "12/3 Barrier Street, Fyshwick, ACT 2609",
      "02 62 232 033 | 0420 838 823",
      "info.canberra@meritservices.com.au",
    ],
    [
      "Parramatta",
      "Suite 103B, 144 Marsden Street, Parramatta NSW 2150",
      "02 91 882 200 | 0430 489 938",
      "parramatta@meritservices.com.au",
    ],
    [
      "Brisbane",
      "Suite 44/17 Bowen Bridge Rd, Bowen Hills QLD 4006",
      "07 3180 4508 | 0450 517 018",
      "prabin@meritservices.com.au",
    ],
  ],
  Nepal: [
    [
      "Baneshwor",
      "3rd Floor, Dev Kamal Complex, New Baneshwor",
      "+977 144 73657 | 447 3151",
      "info.nepal@meritservices.com.au",
    ],
    ["Birtamode", "Birtamode", "986-3729857", "niraj@meritservices.com.au"],
    [
      "Butwal",
      "Sukrapath, Sukhanagar (Behind Kumari Bank)",
      "0715 43343 | 0715 43435 | 974 942 9629",
      "butwal@meritservices.com.au",
    ],
    ["Itahari", "Itahari 4 Aaitabare", "025590605", "merititahari@gmail.com"],
  ],
  Philippines: [
    [
      "Makati",
      "Penthouse Philippine National Bank Ayala Avenue, Brgy San Lorenzo, Makati City 1223",
      "+63 962 478 6899",
      "info.philippines@meritservices.com.au",
    ],
  ],
  India: [
    [
      "Mumbai",
      "101, Icon Bellevue, Ramdas Sutrale Marg, Opp ICICI Bank, Off Chandavarkar road, Borivali West, Mumbai 400092",
      "+91 90824 94191",
      "dhvani@meritservices.com.au",
    ],
  ],
};

type Country = keyof typeof offices;

const navigation = [
  ["Australia", "australia"],
  ["New Zealand", "new-zealand"],
  ["USA", "usa"],
  ["UK", "uk"],
  ["Canada", "canada"],
  ["South Korea", "south-korea"],
] as const;

export default function ContactPage() {
  const [country, setCountry] = useState<Country>("India");
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="contact-page">
      <header className="contact-header">
        <Link className="brand" href="/" aria-label="Merit Services home">
          <Image
            src="/merit-logo.webp"
            alt="Merit Services"
            width={190}
            height={55}
            priority
          />
        </Link>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navigation.map(([label, id]) => <Link key={id} href={`/#${id}`} onClick={() => setMenuOpen(false)}><span>{label}</span></Link>)}
          <Link className="nav-contact active" href="/contact" onClick={() => setMenuOpen(false)}><span>Contact us</span></Link>
          <Link className="nav-button" href="/#enquiry" onClick={() => setMenuOpen(false)}>Free consultation <span>↗</span></Link>
        </nav>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </header>
      <section className="contact-hero">
        <p className="section-label">Merit global offices</p>

        <p>
          Have a question about studying abroad or migrating to Australia?
          Connect with your nearest Merit office and take the next step towards
          your international goals.
        </p>
      </section>
      <section className="office-directory">
        <div
          className="office-tabs"
          role="tablist"
          aria-label="Office countries"
        >
          {(Object.keys(offices) as Country[]).map((item) => (
            <button
              className={country === item ? "active" : ""}
              key={item}
              type="button"
              role="tab"
              aria-selected={country === item}
              onClick={() => setCountry(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="office-cards">
          {offices[country].map(([name, address, phone, email]) => (
            <article className="office-directory-card" key={name}>
              <h3>{name}</h3>
              <div>
                <span aria-hidden="true">⌖</span>
                <p>{address}</p>
              </div>
              <div>
                <span aria-hidden="true">⌕</span>
                <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
              </div>
              <div>
                <span aria-hidden="true">✉</span>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
              <a
                className="office-map-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address} ${name}`)}`}
                target="_blank"
                rel="noreferrer"
              >
                Open in Maps ↗
              </a>
            </article>
          ))}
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
          <Link className="footer-arrow" href="/">
            Back to home ↑
          </Link>
        </div>
        <div className="footer-social" aria-label="Social media">
          <a aria-label="Instagram" href="https://www.instagram.com/merit_studyabroadconsultant?avpt=MXhsNWJhbXE0bGw2NA%3D%3D&utm_source=qr&wa_status_inline=true" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" className="social-dot" /></svg>
          </a>
          <a aria-label="Facebook" href="https://www.facebook.com/share/1DUSieEYiK/?mibextid=wwXIfr" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a22 22 0 0 0-2.4-.1c-2.4 0-4 1.5-4 4.1V10H8.2v3H11v8" /></svg>
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Merit Education &amp; Migration Services.</span>
          <span>All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}
