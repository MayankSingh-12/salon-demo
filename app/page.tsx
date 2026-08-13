"use client";

import type { FormEvent, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

const services = [
  {
    number: "01",
    title: "Bridal makeup",
    eyebrow: "Skin · Eyes · Finish",
    copy: "Indian bridal makeup shaped around your features, outfit, jewellery and celebration — radiant in person and camera-ready.",
    details: ["Bridal makeup", "Pre-wedding looks", "Party makeup"],
    image: "/images/indian-bridal-makeup.webp",
    alt: "Indian makeup artist applying refined eye makeup to an Indian bride",
  },
  {
    number: "02",
    title: "Bridal hairstyles",
    eyebrow: "Buns · Braids · Flowers",
    copy: "From traditional bridal buns to soft braids and contemporary styles, finished securely for every ceremony.",
    details: ["Bridal buns", "Braids & florals", "Veil & dupatta setting"],
    image: "/images/indian-bridal-hair.webp",
    alt: "Indian bridal bun with jasmine flowers while a stylist sets the dupatta",
  },
  {
    number: "03",
    title: "Women’s haircuts",
    eyebrow: "Cut · Shape · Finish",
    copy: "Consultation-led women’s cuts shaped for your face, texture and everyday routine.",
    details: ["Layered cuts", "Bobs & trims", "Wash & finish"],
    image: "/images/womens-haircut.webp",
    alt: "Indian woman receiving a precise layered haircut in a women’s salon",
  },
  {
    number: "04",
    title: "Women’s hairstyling",
    eyebrow: "Blow-dry · Curls · Updos",
    copy: "Polished styling for weddings, parties and everyday confidence, tailored to your hair and occasion.",
    details: ["Blow-dries", "Curls & waves", "Occasion updos"],
    image: "/images/womens-hair-colour.webp",
    alt: "Polished dimensional waves on an Indian woman’s long dark hair",
  },
];

const gallery = [
  {
    id: "bridal-makeup",
    src: "/images/indian-bridal-makeup.webp",
    alt: "Indian bridal makeup application in a warm bridal suite",
    label: "Bridal makeup",
    className: "gallery-portrait",
  },
  {
    id: "haircut",
    src: "/images/womens-haircut.webp",
    alt: "Layered haircut for an Indian woman",
    label: "Women’s haircut",
    className: "gallery-landscape",
  },
  {
    id: "bridal-hair",
    src: "/images/indian-bridal-hair.webp",
    alt: "Indian bridal bun with jasmine gajra and red dupatta",
    label: "Bridal hairstyle",
    className: "gallery-portrait",
  },
  {
    id: "bridal-details",
    src: "/images/indian-bridal-details.webp",
    alt: "Mehndi hands arranging kundan jewellery with jasmine and bridal accessories",
    label: "Bridal details",
    className: "gallery-landscape",
  },
  {
    id: "bride-feature",
    src: "/images/indian-bride-feature.webp",
    alt: "Indian bride in ivory and deep red with finished makeup and hair",
    label: "Complete bridal look",
    className: "gallery-portrait",
  },
  {
    id: "hair-finish",
    src: "/images/womens-hair-colour.webp",
    alt: "Glossy dimensional waves on long dark Indian hair",
    label: "Women’s hairstyling",
    className: "gallery-portrait",
  },
  {
    id: "makeup-tools",
    src: "https://images.pexels.com/photos/8558434/pexels-photo-8558434.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Makeup brushes and cosmetic details arranged on dark slate",
    label: "Makeup preparation",
    className: "gallery-portrait",
  },
  {
    id: "salon-tools",
    src: "https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Professional women’s haircut tools arranged at a workstation",
    label: "Hair craft",
    className: "gallery-landscape",
  },
  {
    id: "bridal-hair-detail",
    src: "/images/indian-bridal-hair.webp",
    alt: "Close detail of jasmine flowers around an Indian bridal bun",
    label: "Gajra detail",
    className: "gallery-portrait gallery-detail-hair",
  },
  {
    id: "bridal-makeup-detail",
    src: "/images/indian-bridal-makeup.webp",
    alt: "Close detail of refined Indian bridal eye makeup and kundan jewellery",
    label: "Makeup detail",
    className: "gallery-portrait gallery-detail-makeup",
  },
  {
    id: "beauty-flatlay",
    src: "https://images.pexels.com/photos/7256160/pexels-photo-7256160.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Neutral-toned makeup brushes, compact and sponges",
    label: "Beauty palette",
    className: "gallery-landscape",
  },
];

function Logo({ inverse = false, inactive = false }: { inverse?: boolean; inactive?: boolean }) {
  return (
    <a className={`logo${inverse ? " logo-inverse" : ""}`} href="#top" aria-label="Aurelle, back to top" aria-hidden={inactive || undefined} inert={inactive || undefined}>
      <span className="logo-word">Aurelle</span>
      <span className="logo-sub">Bridal & women’s hair</span>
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
          <span className="micro-label">Bridal & hair enquiry</span>
          <button className="icon-button" onClick={closePanel} aria-label="Close booking panel">Close ×</button>
        </div>
        {!sent ? (
          <>
            <h2 id="booking-title">Plan your look.</h2>
            <p>Tell us about your bridal makeup, hairstyle or haircut. This demo form does not send personal data.</p>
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
                </select>
              </label>
              <label>
                <span>What would you love to explore?</span>
                <textarea name="note" rows={3} placeholder="Bridal makeup, a bun, a haircut…" />
              </label>
              <button className="button button-dark button-full" type="submit">
                Send enquiry <Arrow />
              </button>
            </form>
          </>
        ) : (
          <div className="booking-success" aria-live="polite">
            <span className="success-mark">A</span>
            <h2 ref={successHeading} id="booking-title" tabIndex={-1}>Your look starts here.</h2>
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
  const [bookingService, setBookingService] = useState("Bridal makeup");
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

  const openBooking = (service = "Bridal makeup") => {
    setMenuOpen(false);
    setBookingService(service);
    setBookingOpen(true);
  };
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: "Aurelle (Fictional Indian Bridal & Women’s Hair Studio)",
    description: "A fictional women-only New Delhi beauty concept for Indian bridal makeup, bridal hairstyles, women’s haircuts and occasion styling.",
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
        <p>Fictional women-only bridal & hair concept · New Delhi</p>
      </div>

      <main id="main-content" inert={menuOpen || bookingOpen || undefined}>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="hero-kicker"><span /> New Delhi · Indian bridal beauty · Women’s hair</div>
              <h1 id="hero-title">For every bride,<br /><em>beautifully you.</em></h1>
              <p>Indian bridal makeup, bridal hairstyles and women’s haircuts — designed around your features, outfit and occasion.</p>
              <div className="hero-actions">
                <button className="button button-light" onClick={() => openBooking()}>Plan your look <Arrow /></button>
                <a className="text-link text-link-light" href="#services">Explore services <Arrow direction="right" /></a>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <img src="/images/indian-bride-feature.webp" alt="" fetchPriority="high" />
              <div className="hero-visual-wash" />
            </div>
            <div className="hero-side-note"><span>Scroll to discover</span><i /></div>
            <div className="hero-index"><span>Edition</span><strong>01</strong></div>
          </div>
        </section>

        <section className="manifesto section-pad" id="about">
          <div className="manifesto-layout">
            <SectionLabel number="01">Why Aurelle</SectionLabel>
            <h2 data-reveal>Every bridal look<br />begins with <em>you.</em></h2>
            <div className="manifesto-aside" data-reveal>
              <p>Aurelle imagines a women-only studio for Indian brides, bringing makeup, hair and finishing into one considered look.</p>
              <a className="text-link" href="#experience">Inside the experience <Arrow direction="right" /></a>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services" aria-labelledby="services-title">
          <div className="services-heading">
            <SectionLabel number="02">Bridal & hair services</SectionLabel>
            <h2 id="services-title" data-reveal>For brides.<br />For every <em>occasion.</em></h2>
          </div>
          <div className="service-editor">
            <div className="service-visual" data-reveal>
              {services.map((service, index) => (
                <figure className={index === activeService ? "is-active" : ""} key={service.title} aria-hidden={index !== activeService} inert={index === activeService ? undefined : true}>
                  <img src={service.image} alt={index === activeService ? service.alt : ""} loading={index === 0 ? "eager" : "lazy"} />
                  <figcaption>Original AI concept image</figcaption>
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
              <p className="service-footnote">Women-only services focused on Indian bridal beauty, haircuts and hairstyling.</p>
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
              <SectionLabel number="03">The Aurelle consultation</SectionLabel>
              <h2 id="experience-title">One vision.<br />Every detail <em>considered.</em></h2>
              <p>We begin with your features, outfit, jewellery, hair texture and ceremony schedule — then shape one cohesive look that feels unmistakably yours.</p>
              <button className="text-link" onClick={() => openBooking()}>Start your consultation <Arrow direction="right" /></button>
            </div>
          </div>
        </section>

        <section className="process section-pad" aria-label="Bridal and hair consultation process">
          <SectionLabel number="04">How it feels</SectionLabel>
          <div className="process-list">
            {[
              ["01", "Consult", "We understand your outfit, jewellery, references, hair and comfort."],
              ["02", "Design", "Makeup and hair are planned as one complete Indian bridal look."],
              ["03", "Finish", "The final styling is secured, camera-ready and still feels like you."],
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
            <SectionLabel number="05">Indian bridal inspiration</SectionLabel>
            <h2 id="work-title" data-reveal>Looks for every<br /><em>celebration.</em></h2>
            <p>A curated demo gallery of Indian bridal makeup, hairstyles and women’s hair artistry. Images are for project presentation only.</p>
          </div>
          <div className="gallery" aria-label="Indian bridal makeup and women’s hairstyle gallery">
            {gallery.map((item, index) => (
              <figure className={item.className} key={item.id} data-reveal>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption><span>{String(index + 1).padStart(2, "0")}</span><span>{item.label}</span></figcaption>
              </figure>
            ))}
          </div>
          <p className="gallery-credit">Original AI concept imagery with supporting licensed details via <a href="https://www.pexels.com/" target="_blank" rel="noreferrer">Pexels</a>.</p>
        </section>

        <section className="bridal section-pad" id="bridal" aria-labelledby="bridal-title">
          <div className="bridal-inner">
            <div className="bridal-copy" data-reveal>
              <SectionLabel number="06">The Indian bridal edit</SectionLabel>
              <h2 id="bridal-title">For every ritual,<br />and every frame <em>after.</em></h2>
              <p>Indian bridal makeup and hairstyles planned around your lehenga or sari, jewellery, dupatta and ceremony — from engagement to wedding day.</p>
              <button className="button button-dark" onClick={() => openBooking("Bridal makeup")}>Plan your bridal look <Arrow /></button>
            </div>
            <figure className="bridal-image" data-reveal>
              <img src="/images/indian-bride-feature.webp" alt="Indian bride in ivory and deep red with finished bridal makeup, hair and draping" loading="lazy" />
              <figcaption>Original AI concept image</figcaption>
            </figure>
            <div className="bridal-word" aria-hidden="true">Bridal</div>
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
              ["Bridal makeup", "“The finish felt radiant in person and still looked beautifully natural in every photograph.”"],
              ["Bridal hairstyle", "“The bun stayed secure through every ritual while the flowers and dupatta still felt effortless.”"],
              ["Women’s haircut", "“The layers worked with my natural texture and felt easy to style at home.”"],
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
          <p className="micro-label">Your bridal consultation</p>
          <h2 id="booking-cta-title">Let’s create your<br /><em>complete look.</em></h2>
          <button className="round-button" onClick={() => openBooking()}><span>Plan your<br />look</span><Arrow /></button>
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
              <div className="contact-options">
                <button className="text-link" onClick={() => openBooking()}>Use demo enquiry <Arrow direction="right" /></button>
                <div className="whatsapp-demo" id="whatsapp-demo" role="note" aria-labelledby="whatsapp-demo-title">
                  <span className="whatsapp-demo-label" id="whatsapp-demo-title">WhatsApp · demo only</span>
                  <span className="whatsapp-demo-number" aria-label="Demo WhatsApp number, 9 9 9 9 9 9 9 9 9">999999999</span>
                  <span className="whatsapp-demo-status">Placeholder only · Not connected · No message will be sent</span>
                </div>
              </div>
            </div>
          </div>
          <div className="visit-note">
            <span>Demo note</span>
            <p>This is a non-commercial project demo. The WhatsApp number 999999999 is a non-working placeholder; no real salon, appointments or services are offered.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer" inert={menuOpen || bookingOpen || undefined}>
        <div className="footer-inner">
          <div className="footer-top">
            <Logo inverse />
            <p>Indian bridal beauty, thoughtfully imagined.</p>
            <button className="footer-arrow" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} aria-label="Back to top">↑</button>
          </div>
          <div className="footer-links">
            <div><span>Explore</span><a href="#services">Services</a><a href="#about">About</a><a href="#work">Gallery</a></div>
            <div><span>Experience</span><a href="#experience">The ritual</a><button onClick={() => openBooking()}>Book appointment</button><a href="#visit">Visit</a></div>
            <div><span>Imagery</span><span className="footer-ai-credit">Original AI concepts</span><a href="https://www.pexels.com/" target="_blank" rel="noreferrer">Pexels ↗</a><a href="https://unsplash.com/" target="_blank" rel="noreferrer">Unsplash ↗</a></div>
          </div>
          <div className="footer-disclaimer" role="note" aria-label="Demo website notice">
            <strong>Demo project · Non-commercial</strong>
            <p>Demo website for project showcase only — not for commercial use. Aurelle is a fictional women-only Indian bridal and hair concept; no real services or bookings are offered.</p>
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
        <a href="#whatsapp-demo" aria-label="View the demo WhatsApp number; WhatsApp is not connected">WhatsApp</a>
        <button onClick={() => openBooking()}>Plan <Arrow /></button>
      </nav>

      <BookingPanel key={`${bookingService}-${bookingOpen ? "open" : "closed"}`} open={bookingOpen} onClose={closeBooking} initialService={bookingService} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
