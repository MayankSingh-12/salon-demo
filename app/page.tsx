"use client";

import type { FormEvent, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

const services = [
  {
    number: "01",
    title: "Hair architecture",
    eyebrow: "Cut · Style · Texture",
    copy: "Shape built around your face, movement and real routine — never a cut borrowed from somebody else.",
    details: ["Consultation-led cuts", "Styling & texture", "Hair rituals"],
    image: "https://images.pexels.com/photos/18186525/pexels-photo-18186525.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Stylist making a precise haircut with scissors and comb",
    credit: "Godwin Torres / Pexels",
    source: "https://www.pexels.com/photo/hair-cutting-in-salon-in-close-up-view-18186525/",
  },
  {
    number: "02",
    title: "Dimensional colour",
    eyebrow: "Tone · Light · Depth",
    copy: "Colour designed in conversation with skin tone, hair history and the way light follows you through the day.",
    details: ["Global colour", "Highlights & balayage", "Root & gloss work"],
    image: "https://images.pexels.com/photos/8467970/pexels-photo-8467970.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Hair swatches and salon care products arranged for a colour consultation",
    credit: "Nataliya Vaitkevich / Pexels",
    source: "https://www.pexels.com/photo/hair-products-laying-on-a-hair-8467970/",
  },
  {
    number: "03",
    title: "Skin rituals",
    eyebrow: "Restore · Refine · Glow",
    copy: "Unhurried, skin-conscious care with a considered consultation before every ritual.",
    details: ["Face rituals", "Body care", "Essential grooming"],
    image: "https://images.pexels.com/photos/19666193/pexels-photo-19666193.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Hands pouring skincare oil during a warm-toned ritual",
    credit: "Jonathan Borba / Pexels",
    source: "https://www.pexels.com/photo/putting-skincare-oil-on-hands-19666193/",
  },
  {
    number: "04",
    title: "Bridal artistry",
    eyebrow: "Beauty · Hair · Draping",
    copy: "A complete look that reads beautifully in person, in motion and in every frame that lasts.",
    details: ["Bridal makeup", "Occasion hair", "Draping & finishing"],
    image: "https://images.pexels.com/photos/16440255/pexels-photo-16440255.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Rear view of a bridal bun finished with a delicate floral comb",
    credit: "Filipp Romanovski / Pexels",
    source: "https://www.pexels.com/photo/thin-flowers-in-woman-hair-16440255/",
  },
];

const gallery = [
  {
    src: "https://images.pexels.com/photos/8558434/pexels-photo-8558434.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Makeup brushes and cosmetic details arranged on dark slate",
    className: "gallery-portrait",
  },
  {
    src: "https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Professional salon tools arranged at a workstation",
    className: "gallery-landscape",
  },
  {
    src: "https://images.pexels.com/photos/7019459/pexels-photo-7019459.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Hands applying essential oil during a skincare ritual",
    className: "gallery-portrait",
  },
  {
    src: "https://images.pexels.com/photos/16440255/pexels-photo-16440255.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Bridal hair detail with a pearl and floral comb",
    className: "gallery-portrait",
  },
  {
    src: "https://images.pexels.com/photos/7256160/pexels-photo-7256160.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Neutral-toned makeup brushes, compact and sponges",
    className: "gallery-landscape",
  },
];

function Logo({ inverse = false, inactive = false }: { inverse?: boolean; inactive?: boolean }) {
  return (
    <a className={`logo${inverse ? " logo-inverse" : ""}`} href="#top" aria-label="Aurelle, back to top" aria-hidden={inactive || undefined} inert={inactive || undefined}>
      <span className="logo-word">Aurelle</span>
      <span className="logo-sub">Salon concept</span>
    </a>
  );
}

function Arrow({ direction = "diagonal" }: { direction?: "diagonal" | "right" }) {
  return <span aria-hidden="true" className="arrow">{direction === "right" ? "→" : "↗"}</span>;
}

function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

function BookingPanel({ open, onClose, initialService }: { open: boolean; onClose: () => void; initialService: string }) {
  const [sent, setSent] = useState(false);
  const [selectedService, setSelectedService] = useState(initialService);
  const firstField = useRef<HTMLInputElement>(null);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const panel = useRef<HTMLElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.classList.add("modal-open");
    const focusTimer = window.setTimeout(() => firstField.current?.focus(), 180);
    const handleKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSent(false);
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = Array.from(
        panel.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ) ?? [],
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyboard);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyboard);
      previousFocus.current?.focus();
    };
  }, [initialService, open, onClose]);

  const closePanel = () => {
    setSent(false);
    onClose();
  };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    window.requestAnimationFrame(() => successHeading.current?.focus());
  }

  return (
    <div className={`booking-shell${open ? " is-open" : ""}`} aria-hidden={!open} inert={open ? undefined : true}>
      <button className="booking-scrim" onClick={closePanel} tabIndex={-1} aria-label="Close booking panel" />
      <aside ref={panel} className="booking-panel" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <div className="booking-panel-top">
          <span className="micro-label">Private appointment</span>
          <button className="icon-button" onClick={closePanel} aria-label="Close booking panel">Close ×</button>
        </div>
        {!sent ? (
          <>
            <h2 id="booking-title">Begin with a conversation.</h2>
            <p>Tell us what you have in mind. This concept form demonstrates the booking experience and does not send personal data.</p>
            <form className="booking-form" onSubmit={submit}>
              <label>
                <span>Your name</span>
                <input ref={firstField} name="name" autoComplete="name" required placeholder="Enter your name" />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
              </label>
              <label>
                <span>I’m interested in</span>
                <select name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>
                  {services.map((service) => <option key={service.title}>{service.title}</option>)}
                  <option>Hands & feet</option>
                  <option>Modern grooming</option>
                </select>
              </label>
              <label>
                <span>What would you love to explore?</span>
                <textarea name="note" rows={3} placeholder="A cut, a colour shift, an event…" />
              </label>
              <button className="button button-dark button-full" type="submit">
                Send enquiry <Arrow />
              </button>
            </form>
          </>
        ) : (
          <div className="booking-success" aria-live="polite">
            <span className="success-mark">A</span>
            <h2 ref={successHeading} id="booking-title" tabIndex={-1}>A beautiful beginning.</h2>
            <p>This demo enquiry was completed locally. Connect the form to your preferred booking system before launch.</p>
            <button className="text-link" onClick={closePanel}>Return to the experience <Arrow direction="right" /></button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default function Home() {
  const [activeService, setActiveService] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState("Hair architecture");
  const [scrolled, setScrolled] = useState(false);
  const menuPanel = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.13 },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
    return () => {
      window.removeEventListener("scroll", onScroll);
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const breakpoint = window.matchMedia("(max-width: 1100px)");
    const closeAtDesktop = (event: MediaQueryListEvent) => {
      if (!event.matches) setMenuOpen(false);
    };
    breakpoint.addEventListener("change", closeAtDesktop);
    return () => breakpoint.removeEventListener("change", closeAtDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const menuTrigger = menuButton.current;
    document.body.classList.add("menu-open");
    const focusTimer = window.setTimeout(() => menuPanel.current?.querySelector<HTMLElement>("a[href]")?.focus(), 100);
    const handleKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(
        menuPanel.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyboard);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", handleKeyboard);
      menuTrigger?.focus();
    };
  }, [menuOpen]);

  const openBooking = (service = "Hair architecture") => {
    setMenuOpen(false);
    setBookingService(service);
    setBookingOpen(true);
  };
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: "Aurelle (Fictional Salon Concept)",
    description: "A fictional luxury salon concept for hair, colour, skin rituals, grooming and bridal artistry.",
    areaServed: "New Delhi",
  };

  return (
    <>
      <a className="skip-link" href="#main-content" tabIndex={menuOpen || bookingOpen ? -1 : undefined}>Skip to content</a>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`} inert={bookingOpen || undefined}>
        <div className="header-inner">
          <Logo inactive={menuOpen} />
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#work">Gallery</a>
            <a href="#bridal">Bridal</a>
            <a href="#visit">Contact</a>
          </nav>
          <div className="header-actions">
            <button className="header-book" onClick={() => openBooking()} aria-hidden={menuOpen || undefined} inert={menuOpen || undefined}>Book now <Arrow /></button>
            <button ref={menuButton} className="menu-button" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((value) => !value)}>
              <span>{menuOpen ? "Close" : "Menu"}</span>
              <i aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div ref={menuPanel} id="mobile-menu" className={`mobile-menu${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen} inert={menuOpen ? undefined : true}>
        <nav aria-label="Mobile navigation">
          {["Services", "About", "Gallery", "Bridal", "Contact"].map((label, index) => {
            const href = ["#services", "#about", "#work", "#bridal", "#visit"][index];
            return <a key={label} href={href} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{label}<Arrow /></a>;
          })}
        </nav>
        <button className="button button-light" onClick={() => openBooking()}>Book an appointment <Arrow /></button>
        <p>Fictional New Delhi salon concept</p>
      </div>

      <main id="main-content" inert={menuOpen || bookingOpen || undefined}>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="hero-kicker"><span /> New Delhi · Hair · Skin · Bridal</div>
              <h1 id="hero-title">Beauty,<br /><em>authored.</em></h1>
              <p>Hair, skin and artistry considered as one complete expression — yours.</p>
              <div className="hero-actions">
                <button className="button button-light" onClick={() => openBooking()}>Book appointment <Arrow /></button>
                <a className="text-link text-link-light" href="#services">Explore the edit <Arrow direction="right" /></a>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <img src={services[0].image} alt="" fetchPriority="high" />
              <div className="hero-visual-wash" />
            </div>
            <div className="hero-side-note"><span>Scroll to discover</span><i /></div>
            <div className="hero-index"><span>Edition</span><strong>01</strong></div>
          </div>
        </section>

        <section className="manifesto section-pad" id="about">
          <div className="manifesto-layout">
            <SectionLabel number="01">Our point of view</SectionLabel>
            <h2 data-reveal>Ritual becomes craft.<br />Craft becomes <em>confidence.</em></h2>
            <div className="manifesto-aside" data-reveal>
              <p>Aurelle imagines a salon where consultation is not a formality and every detail belongs to the same visual story.</p>
              <a className="text-link" href="#experience">Inside the experience <Arrow direction="right" /></a>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services" aria-labelledby="services-title">
          <div className="services-heading">
            <SectionLabel number="02">The service edit</SectionLabel>
            <h2 id="services-title" data-reveal>Designed around<br />the way you <em>move.</em></h2>
          </div>
          <div className="service-editor">
            <div className="service-visual" data-reveal>
              {services.map((service, index) => (
                <figure className={index === activeService ? "is-active" : ""} key={service.title} aria-hidden={index !== activeService} inert={index === activeService ? undefined : true}>
                  <img src={service.image} alt={index === activeService ? service.alt : ""} loading={index === 0 ? "eager" : "lazy"} />
                  <figcaption><a href={service.source} target="_blank" rel="noreferrer">Photo: {service.credit}</a></figcaption>
                </figure>
              ))}
              <span className="service-count">0{activeService + 1} / 04</span>
            </div>
            <div className="service-list">
              {services.map((service, index) => (
                <button
                  key={service.title}
                  className={index === activeService ? "is-active" : ""}
                  onMouseEnter={() => setActiveService(index)}
                  onFocus={() => setActiveService(index)}
                  onClick={() => setActiveService(index)}
                  aria-pressed={index === activeService}
                >
                  <span className="service-number">{service.number}</span>
                  <span className="service-name"><small>{service.eyebrow}</small>{service.title}</span>
                  <span className="service-plus" aria-hidden="true">{index === activeService ? "—" : "+"}</span>
                  <span className="service-detail">
                    <span>{service.copy}</span>
                    <span className="service-tags">{service.details.join(" · ")}</span>
                  </span>
                </button>
              ))}
              <p className="service-footnote">Also imagined for hands & feet, nails, makeup and modern barbering.</p>
            </div>
          </div>
        </section>

        <section className="experience" id="experience" aria-labelledby="experience-title">
          <div className="experience-inner">
            <div className="experience-image">
              <img src="https://images.unsplash.com/photo-1781450090585-1a511b7066d9?auto=format&fit=crop&fm=jpg&q=82&w=2400" alt="Minimal salon interior with arched mirrors and styling chairs" loading="lazy" />
              <a className="photo-credit" href="https://unsplash.com/photos/a-modern-hair-salon-interior-with-stylish-chairs-and-mirrors-_Fy7Kq0w6OI" target="_blank" rel="noreferrer">Photo: Barney Goodman / Unsplash</a>
            </div>
            <div className="experience-card" data-reveal>
              <SectionLabel number="03">The Aurelle ritual</SectionLabel>
              <h2 id="experience-title">Quiet luxury.<br />Visible <em>craft.</em></h2>
              <p>We begin by listening. Then we look at shape, tone, texture, occasion and upkeep — because the most luxurious result is the one that still feels like you.</p>
              <button className="text-link" onClick={() => openBooking()}>Start your consultation <Arrow direction="right" /></button>
            </div>
          </div>
        </section>

        <section className="process section-pad" aria-label="The salon process">
          <SectionLabel number="04">How it feels</SectionLabel>
          <div className="process-list">
            {[
              ["01", "Consult", "We listen before we recommend — your routine, references and non-negotiables."],
              ["02", "Craft", "Technique is chosen for the result, never the trend alone."],
              ["03", "Complete", "Finishing and aftercare make the look live beautifully beyond the chair."],
            ].map(([number, title, copy]) => (
              <article key={title} data-reveal>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="work-heading section-pad">
            <SectionLabel number="05">The work</SectionLabel>
            <h2 id="work-title" data-reveal>Made to be<br /><em>remembered.</em></h2>
            <p>Selected licensed imagery sets the tone for this fictional portfolio. Replace with the salon’s own transformations before launch.</p>
          </div>
          <div className="gallery" aria-label="Salon inspiration gallery">
            {gallery.map((item, index) => (
              <figure className={item.className} key={item.src} data-reveal>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption><span>0{index + 1}</span><span>Aurelle study</span></figcaption>
              </figure>
            ))}
          </div>
          <p className="gallery-credit">Gallery photography via <a href="https://www.pexels.com/" target="_blank" rel="noreferrer">Pexels</a>.</p>
        </section>

        <section className="bridal section-pad" id="bridal" aria-labelledby="bridal-title">
          <div className="bridal-inner">
            <div className="bridal-copy" data-reveal>
              <SectionLabel number="06">The occasion edit</SectionLabel>
              <h2 id="bridal-title">For the day,<br />and every frame <em>after.</em></h2>
              <p>Bridal beauty, occasion hair and considered finishing envisioned as a single, coherent look.</p>
              <button className="button button-dark" onClick={() => openBooking("Bridal artistry")}>Plan your look <Arrow /></button>
            </div>
            <figure className="bridal-image" data-reveal>
              <img src="https://images.unsplash.com/photo-1758402372538-4cb30936db0c?auto=format&fit=crop&q=85&w=1800" alt="Rear view of a bride with a veil and jeweled hair detail" loading="lazy" />
              <figcaption><a href="https://unsplash.com/photos/brides-back-with-veil-and-decorative-hairpiece-rpx3ZhboglA" target="_blank" rel="noreferrer">Photo: Michal Mikulec / Unsplash</a></figcaption>
            </figure>
            <div className="bridal-word" aria-hidden="true">Occasion</div>
          </div>
        </section>

        <section className="testimonials section-pad" aria-labelledby="testimonials-title">
          <div className="testimonials-heading">
            <SectionLabel number="07">Guest notes</SectionLabel>
            <h2 id="testimonials-title" data-reveal>The feeling<br />we intend to <em>leave.</em></h2>
            <p>Illustrative experience copy for this fictional concept. Replace with verified client reviews before launch.</p>
          </div>
          <div className="testimonial-list">
            {[
              ["Hair architecture", "“I felt listened to before a single recommendation was made — and the result still felt completely like me.”"],
              ["Dimensional colour", "“The colour changed beautifully through the light, but never looked like it was trying too hard.”"],
              ["Bridal artistry", "“Calm, considered and camera-ready without losing the person everyone already knew.”"],
            ].map(([service, quote], index) => (
              <figure key={service} data-reveal>
                <span>0{index + 1}</span>
                <blockquote>{quote}</blockquote>
                <figcaption>{service} · Illustrative guest note</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="booking-cta" aria-labelledby="booking-cta-title">
          <div className="booking-cta-orbit" aria-hidden="true"><span>Consultation · Artistry · Ritual · </span></div>
          <p className="micro-label">Your next chapter</p>
          <h2 id="booking-cta-title">Let’s make it<br /><em>distinctly yours.</em></h2>
          <button className="round-button" onClick={() => openBooking()}><span>Book your<br />appointment</span><Arrow /></button>
        </section>

        <section className="visit section-pad" id="visit" aria-labelledby="visit-title">
          <div className="visit-heading">
            <SectionLabel number="08">Visit the concept</SectionLabel>
            <h2 id="visit-title">New Delhi,<br /><em>imagined.</em></h2>
          </div>
          <div className="visit-details">
            <div>
              <span className="micro-label">Location</span>
              <p>New Delhi<br />Exact address to be verified</p>
            </div>
            <div>
              <span className="micro-label">Hours</span>
              <p>Opening hours intentionally<br />left for the real salon</p>
            </div>
            <div>
              <span className="micro-label">Contact</span>
              <button className="text-link" onClick={() => openBooking()}>Use demo enquiry <Arrow direction="right" /></button>
            </div>
          </div>
          <div className="visit-note">
            <span>Launch note</span>
            <p>No address, phone number, WhatsApp, pricing or opening hours have been invented. Add verified business details before publication.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer" inert={menuOpen || bookingOpen || undefined}>
        <div className="footer-inner">
          <div className="footer-top">
            <Logo inverse />
            <p>The art of becoming.</p>
            <button className="footer-arrow" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} aria-label="Back to top">↑</button>
          </div>
          <div className="footer-links">
            <div><span>Explore</span><a href="#services">Services</a><a href="#about">About</a><a href="#work">Gallery</a></div>
            <div><span>Experience</span><a href="#experience">The ritual</a><button onClick={() => openBooking()}>Book appointment</button><a href="#visit">Visit</a></div>
            <div><span>Credits</span><a href="https://www.pexels.com/" target="_blank" rel="noreferrer">Pexels ↗</a><a href="https://unsplash.com/" target="_blank" rel="noreferrer">Unsplash ↗</a></div>
          </div>
          <div className="footer-disclaimer" role="note" aria-label="Demo website notice">
            <strong>Demo project · Non-commercial</strong>
            <p>Demo website for project showcase only — not for commercial use. Aurelle is a fictional salon concept; no real services or bookings are offered.</p>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Aurelle concept</span>
            <span>Portfolio demonstration · No real appointments</span>
            <span>Designed with restraint</span>
          </div>
        </div>
      </footer>

      <nav className="mobile-book-bar" aria-label="Quick actions" inert={menuOpen || bookingOpen || undefined}>
        <a href="#services">Services</a>
        <a href="#visit">Visit</a>
        <button onClick={() => openBooking()}>Book <Arrow /></button>
      </nav>

      <BookingPanel key={`${bookingService}-${bookingOpen ? "open" : "closed"}`} open={bookingOpen} onClose={closeBooking} initialService={bookingService} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
