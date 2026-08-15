"use client";

import { Arrow, SectionLabel, useBooking } from "../components/site-shell";
import Link from "next/link";

const salonServices = [
  {
    number: "01",
    title: "Haircuts & styling",
    copy: "Consultation-led cuts, polished blow-dries and event-ready styling that work with your natural texture.",
    bookingService: "Women's haircuts",
  },
  {
    number: "02",
    title: "Hair colour",
    copy: "Dimension, gloss and tonal shifts considered around your natural base and preferred upkeep.",
    bookingService: "Hair colour",
  },
  {
    number: "03",
    title: "Hair rituals",
    copy: "Repairing, smoothing and restorative care designed to bring strength and softness back to the hair.",
    bookingService: "Hair rituals",
  },
  {
    number: "04",
    title: "Occasion beauty",
    copy: "Makeup and styling for engagements, festive evenings and celebrations beyond the wedding day.",
    bookingService: "Occasion beauty",
  },
];

export default function ServicesPage() {
  const { openBooking } = useBooking();

  return (
    <>
      <section className="services-hero" aria-labelledby="services-title">
        <div className="services-hero-visual" aria-hidden="true"><img src="/images/aurelle-dimensional-hair-colour.webp" alt="" fetchPriority="high" /><div className="services-hero-wash" /></div>
        <div className="services-hero-inner">
          <div className="services-hero-copy">
            <SectionLabel number="01">Salon services</SectionLabel>
            <h1 id="services-title">Beautiful hair,<br /><em>made personal.</em></h1>
            <p>Cuts, colour, care and occasion styling for every version of you.</p>
            <button className="button button-light" onClick={() => openBooking("Women's haircuts")}>Book a hair consultation <Arrow /></button>
          </div>
        </div>
      </section>

      <section className="services section-pad" aria-labelledby="services-list-title">
        <div className="services-heading"><SectionLabel number="02">The salon menu</SectionLabel><h2 id="services-list-title" data-reveal>Care that moves<br /><em>with your life.</em></h2><p>Choose a service to start a personalised demo enquiry.</p></div>
        <div className="service-grid">
          {salonServices.map((service) => <article className="service-card" key={service.title} data-reveal><span>{service.number}</span><h3>{service.title}</h3><p>{service.copy}</p><button className="text-link" aria-label={`Enquire about ${service.title}`} onClick={() => openBooking(service.bookingService)}>Enquire <Arrow direction="right" /></button></article>)}
        </div>
        <Link className="service-bridal-link text-link" href="/bridal">Planning a wedding? Explore the bridal edit <Arrow direction="right" /></Link>
      </section>
    </>
  );
}
