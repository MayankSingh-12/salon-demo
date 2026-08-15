"use client";

import Link from "next/link";
import { useState } from "react";
import { Arrow, SectionLabel, useBooking } from "./components/site-shell";

const keyServices = [
  {
    number: "01",
    title: "Bridal makeup & hair",
    copy: "Soft glam to statement bridal looks.",
    service: "Bridal makeup",
  },
  {
    number: "02",
    title: "Women's haircut",
    copy: "Precision shapes with easy movement.",
    service: "Women's haircuts",
  },
  {
    number: "03",
    title: "Hair colour",
    copy: "Dimensional tones with clean shine.",
    service: "Hair colour",
  },
  {
    number: "04",
    title: "Occasion beauty",
    copy: "Elegant event makeup and styling.",
    service: "Occasion beauty",
  },
];

const bridalSteps = [
  {
    number: "01",
    title: "Consult",
    copy: "Mood, outfit, jewellery and finish direction.",
  },
  {
    number: "02",
    title: "Trial",
    copy: "Refine makeup tones, hair shape and drape.",
  },
  {
    number: "03",
    title: "Wedding day",
    copy: "Calm execution with a polished final finish.",
  },
];

const trustPoints = [
  {
    title: "Women-only comfort",
    copy: "Private, calm, and detail-led experience.",
  },
  {
    title: "Bridal finesse",
    copy: "Indian bridal looks tailored to each face and frame.",
  },
  {
    title: "Refined execution",
    copy: "Every finish designed to hold through photos and rituals.",
  },
];

const gallery = [
  { id: "bride", src: "/images/indian-bride-feature.webp", alt: "Indian bride in ivory and deep red with finished makeup and hair", label: "The bridal portrait", category: "Bridal", className: "gallery-portrait" },
  { id: "makeup", src: "/images/indian-bridal-makeup.webp", alt: "Indian bridal makeup application in warm natural light", label: "Bridal artistry", category: "Bridal", className: "gallery-landscape" },
  { id: "hair", src: "/images/indian-bridal-hair.webp", alt: "Indian bridal bun with jasmine gajra and red dupatta", label: "Gajra & draping", category: "Bridal", className: "gallery-portrait" },
  { id: "details", src: "/images/indian-bridal-details.webp", alt: "Mehndi hands arranging kundan jewellery and jasmine", label: "Finishing details", category: "Bridal", className: "gallery-landscape" },
  { id: "cut", src: "/images/womens-haircut.webp", alt: "Layered haircut for an Indian woman", label: "Precision cut", category: "Hair", className: "gallery-portrait" },
  { id: "colour", src: "/images/aurelle-dimensional-hair-colour.webp", alt: "Dimensional hair colour service in a premium salon", label: "Dimensional colour", category: "Hair", className: "gallery-landscape" },
  { id: "finish", src: "/images/womens-hair-colour.webp", alt: "Glossy waves on long dark Indian hair", label: "Polished finish", category: "Hair", className: "gallery-portrait" },
  { id: "spa", src: "/images/aurelle-womens-hair-spa.webp", alt: "Hair spa treatment in a calm premium salon", label: "Hair ritual", category: "Hair", className: "gallery-portrait" },
  { id: "occasion", src: "/images/aurelle-indian-occasion-makeup.webp", alt: "Elegant occasion makeup for an Indian celebration", label: "Occasion beauty", category: "Occasion", className: "gallery-portrait" },
  { id: "studio", src: "/images/aurelle-salon-interior-new-delhi.webp", alt: "Premium Indian women's salon interior with arched mirrors", label: "The studio", category: "Studio", className: "gallery-wide" },
];

export default function Home() {
  const [galleryFilter, setGalleryFilter] = useState("All");
  const { openBooking } = useBooking();
  const filteredGallery = galleryFilter === "All" ? gallery : gallery.filter((item) => item.category === galleryFilter);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: "Aurelle (Fictional Indian Women's Beauty Studio)",
    description: "Fictional women-only salon concept in New Delhi for Indian bridal makeup, bridal hair and women's hair services.",
    areaServed: "New Delhi",
    serviceType: ["Indian bridal makeup", "Bridal hair", "Women's haircut", "Hair colour", "Occasion makeup"],
  };

  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-visual" aria-hidden="true"><img src="/images/aurelle-hero-indian-bride.webp" alt="" fetchPriority="high" /><div className="hero-visual-wash" /></div>
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-kicker"><span /> New Delhi {"\u00B7"} Bridal & hair</div>
            <h1 id="hero-title">For every bride,<br /><em>beautifully you.</em></h1>
            <p>Indian bridal beauty and women&apos;s hair, with a soft editorial finish.</p>
            <div className="hero-actions">
              <button className="button button-light" onClick={() => openBooking("Bridal makeup")}>Book bridal consultation <Arrow /></button>
              <Link className="text-link text-link-light" href="#services-overview">Explore services <Arrow direction="right" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services-overview" aria-labelledby="services-overview-title">
        <div className="services-heading">
          <SectionLabel number="01">Services overview</SectionLabel>
          <h2 id="services-overview-title" data-reveal>Bridal and hair services,<br /><em>curated simply.</em></h2>
          <p>Everything you need, with no excess.</p>
        </div>
        <div className="service-grid">
          {keyServices.map((service) => (
            <article className="service-card" key={service.title} data-reveal>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <button className="text-link" onClick={() => openBooking(service.service)} aria-label={`Enquire about ${service.title}`}>
                Enquire <Arrow direction="right" />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="home-trust section-pad" aria-labelledby="home-trust-title">
        <div className="process-heading">
          <SectionLabel number="02">Why Aurelle</SectionLabel>
          <h2 id="home-trust-title" data-reveal>Quiet luxury,<br /><em>beautifully done.</em></h2>
          <p>Three things we never compromise on.</p>
        </div>
        <div className="trust-strip">
          {trustPoints.map((point) => (
            <article key={point.title} data-reveal>
              <h3>{point.title}</h3>
              <p>{point.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="work" id="work" aria-labelledby="work-title">
        <div className="work-heading section-pad"><SectionLabel number="03">Selected looks</SectionLabel><h2 id="work-title" data-reveal>Beauty,<br /><em>in the details.</em></h2><p>A curated visual edit from the Aurelle concept.</p></div>
        <div className="gallery-filters" aria-label="Filter portfolio">{["All", "Bridal", "Hair", "Occasion", "Studio"].map((filter) => <button key={filter} className={galleryFilter === filter ? "is-active" : ""} aria-pressed={galleryFilter === filter} onClick={() => setGalleryFilter(filter)}>{filter}</button>)}</div>
        <div className="gallery" aria-live="polite">{filteredGallery.map((item, index) => <figure className={item.className} key={item.id} data-reveal><img src={item.src} alt={item.alt} loading="lazy" /><figcaption><span>{String(index + 1).padStart(2, "0")}</span><span>{item.label}</span><span>{item.category}</span></figcaption></figure>)}</div>
      </section>

      <section className="home-contact section-pad" id="contact-block" aria-labelledby="contact-block-title">
        <div className="home-contact-grid">
          <div className="home-contact-info" data-reveal>
            <SectionLabel number="04">Contact</SectionLabel>
            <h2 id="contact-block-title">Bridal and hair,<br /><em>designed for you.</em></h2>
            <dl>
              <div><dt>Location</dt><dd>South Delhi, New Delhi</dd></div>
              <div><dt>Hours</dt><dd>Tue - Sun: 10:00 AM - 7:30 PM</dd></div>
              <div><dt>Services</dt><dd>Bridal makeup, bridal hair, haircut, colour, occasion beauty</dd></div>
            </dl>
          </div>
          <div className="home-contact-cta" data-reveal>
            <span className="micro-label">Your next step</span>
            <h3>Book your consultation.</h3>
            <p>Tell us what you are planning and where you need support.</p>
            <button className="button button-dark" onClick={() => openBooking()}>Open enquiry form <Arrow /></button>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
