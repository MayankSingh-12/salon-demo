"use client";

import type { CSSProperties, FormEvent, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

const signatureServices = [
  {
    number: "01",
    title: "Bridal makeup",
    eyebrow: "Radiant · Refined · Camera-ready",
    copy: "Long-wear Indian bridal artistry balanced for real life, every ritual and every photograph.",
    details: ["Bridal makeup", "HD makeup", "Airbrush makeup"],
    image: "/images/indian-bridal-makeup.webp",
    alt: "Indian makeup artist applying refined bridal makeup",
  },
  {
    number: "02",
    title: "Bridal hair & draping",
    eyebrow: "Buns · Braids · Gajra",
    copy: "Secure, elegant styling planned around jewellery, flowers, sarees and dupattas.",
    details: ["Bridal hairstyles", "Saree draping", "Dupatta setting"],
    image: "/images/indian-bridal-hair.webp",
    alt: "Indian bridal bun with jasmine gajra and dupatta setting",
  },
  {
    number: "03",
    title: "Women’s haircuts",
    eyebrow: "Shape · Texture · Movement",
    copy: "Consultation-led cuts designed for your features, natural texture and everyday routine.",
    details: ["Layered cuts", "Bobs", "Trims & finish"],
    image: "/images/womens-haircut.webp",
    alt: "Indian woman receiving a precise layered haircut",
  },
  {
    number: "04",
    title: "Hair colour",
    eyebrow: "Tone · Dimension · Shine",
    copy: "Considered colour chosen for your natural base, skin tone and preferred upkeep.",
    details: ["Global colour", "Highlights", "Balayage"],
    image: "/images/womens-hair-colour.webp",
    alt: "Dimensional colour and polished waves on long Indian hair",
  },
  {
    number: "05",
    title: "Hair rituals",
    eyebrow: "Repair · Smooth · Restore",
    copy: "Restorative care created to bring softness, strength and lasting polish back to the hair.",
    details: ["Hair spa", "Keratin", "Smoothening"],
    image: "/images/aurelle-womens-hair-spa.webp",
    alt: "Restorative hair spa ritual at a premium women’s salon",
  },
  {
    number: "06",
    title: "Occasion beauty",
    eyebrow: "Engagement · Festive · Evening",
    copy: "Refined makeup and styling for every celebration around the wedding and beyond.",
    details: ["Engagement", "Reception", "Party makeup"],
    image: "/images/aurelle-indian-occasion-makeup.webp",
    alt: "Refined occasion makeup on an Indian woman",
  },
];

const serviceCategories = [
  {
    title: "Bridal beauty",
    eyebrow: "The complete bridal ritual",
    copy: "Makeup, hair and draping for every chapter of the wedding.",
    items: ["Bridal makeup", "HD & airbrush makeup", "Bridal hairstyling", "Engagement & reception", "Haldi / Mehendi looks", "Trial, saree & dupatta draping"],
  },
  {
    title: "Occasion makeup",
    eyebrow: "For every celebration",
    copy: "Polished beauty for evenings, festivities and family events.",
    items: ["Party makeup", "Festive makeup", "Guest makeup", "Cocktail makeup", "Family event makeup"],
  },
  {
    title: "Haircuts & styling",
    eyebrow: "Shape, movement, finish",
    copy: "Everyday shape and event-ready styling, tailored to women.",
    items: ["Haircut", "Blow dry", "Hair wash & finish", "Curls & waves", "Occasion updo"],
  },
  {
    title: "Hair colour",
    eyebrow: "Tone with intention",
    copy: "Dimensional colour planned around condition and upkeep.",
    items: ["Global colour", "Highlights / balayage", "Root touch-up", "Gloss & toning"],
  },
  {
    title: "Hair treatments",
    eyebrow: "Repair and restore",
    copy: "Smoothing, strengthening and restorative rituals.",
    items: ["Hair spa", "Smoothening", "Straightening", "Keratin treatment", "Repair treatments"],
  },
  {
    title: "Skin & finishing",
    eyebrow: "Event-ready rituals",
    copy: "Supporting beauty care for a polished finishing touch.",
    items: ["Cleanup & facial", "De-tan", "Threading & waxing", "Manicure", "Pedicure"],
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
  { id: "studio", src: "/images/aurelle-salon-interior-new-delhi.webp", alt: "Premium Indian women’s salon interior with arched mirrors", label: "The studio", category: "Studio", className: "gallery-wide" },
];

function Logo({ inverse = false, inactive = false }: { inverse?: boolean; inactive?: boolean }) {
  return (
    <a className={`logo${inverse ? " logo-inverse" : ""}`} href="#top" aria-label="Aurelle, back to top" aria-hidden={inactive || undefined} inert={inactive || undefined}>
      <span className="logo-word">Aurelle</span>
      <span className="logo-sub">Bridal · Hair · Beauty</span>
    </a>
  );
}

function Arrow({ direction = "diagonal" }: { direction?: "diagonal" | "right" }) {
  return <span aria-hidden="true" className="arrow">{direction === "right" ? "→" : "↗"}</span>;
}

function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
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
      if (event.key === "Escape") { setSent(false); onClose(); return; }
      if (event.key !== "Tab") return;
      const focusable = Array.from(panel.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])") ?? []);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", handleKeyboard);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyboard);
      previousFocus.current?.focus();
    };
  }, [open, onClose]);

  const closePanel = () => { setSent(false); onClose(); };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    window.requestAnimationFrame(() => successHeading.current?.focus());
  };

  return (
    <div className={`booking-shell${open ? " is-open" : ""}`} aria-hidden={!open} inert={open ? undefined : true}>
      <button className="booking-scrim" onClick={closePanel} tabIndex={-1} aria-label="Close booking panel" />
      <aside ref={panel} className="booking-panel" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <div className="booking-panel-top">
          <span className="micro-label">Demo appointment enquiry</span>
          <button className="icon-button" onClick={closePanel} aria-label="Close booking panel">Close ×</button>
        </div>
        {!sent ? (
          <>
            <h2 id="booking-title">Tell us what you’re planning.</h2>
            <p>Choose a service and share the occasion. Nothing entered here will be sent or stored.</p>
            <form className="booking-form" onSubmit={submit}>
              <label><span>Your name</span><input ref={firstField} name="name" autoComplete="name" required placeholder="Enter your name" /></label>
              <label><span>Email</span><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
              <label><span>I’m interested in</span><select name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>{signatureServices.map((service) => <option key={service.title}>{service.title}</option>)}</select></label>
              <label><span>Occasion</span><input name="occasion" placeholder="Wedding, reception, festive evening…" /></label>
              <label className="booking-note-field"><span>Anything we should know?</span><textarea name="note" rows={3} placeholder="Share the look, date or service you are exploring…" /></label>
              <button className="button button-dark button-full" type="submit">Complete demo enquiry <Arrow /></button>
              <p className="form-disclaimer">Project demo only. No appointment will be created.</p>
            </form>
          </>
        ) : (
          <div className="booking-success" aria-live="polite">
            <span className="success-mark">A</span>
            <h2 ref={successHeading} id="booking-title" tabIndex={-1}>Demo enquiry complete.</h2>
            <p>Nothing was sent. Connect a verified booking service before any commercial launch.</p>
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
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [scrolled, setScrolled] = useState(false);
  const menuPanel = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: 0.1 });
    document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
    return () => { window.removeEventListener("scroll", onScroll); revealObserver.disconnect(); };
  }, []);

  useEffect(() => {
    const breakpoint = window.matchMedia("(max-width: 1100px)");
    const closeAtDesktop = (event: MediaQueryListEvent) => { if (!event.matches) setMenuOpen(false); };
    breakpoint.addEventListener("change", closeAtDesktop);
    return () => breakpoint.removeEventListener("change", closeAtDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const menuTrigger = menuButton.current;
    document.body.classList.add("menu-open");
    const focusTimer = window.setTimeout(() => menuPanel.current?.querySelector<HTMLElement>("a[href]")?.focus(), 100);
    const handleKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); return; }
      if (event.key !== "Tab") return;
      const focusable = Array.from(menuPanel.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
      if (!focusable.length) return;
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", handleKeyboard);
    return () => { window.clearTimeout(focusTimer); document.body.classList.remove("menu-open"); window.removeEventListener("keydown", handleKeyboard); menuTrigger?.focus(); };
  }, [menuOpen]);

  const openBooking = (service = "Bridal makeup") => { setMenuOpen(false); setBookingService(service); setBookingOpen(true); };
  const closeBooking = useCallback(() => setBookingOpen(false), []);
  const filteredGallery = galleryFilter === "All" ? gallery : gallery.filter((item) => item.category === galleryFilter);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: "Aurelle (Fictional Indian Women’s Beauty Studio)",
    description: "A fictional New Delhi concept for women’s hair, Indian bridal makeup and occasion beauty.",
    areaServed: "New Delhi",
  };

  return (
    <>
      <a className="skip-link" href="#main-content" tabIndex={menuOpen || bookingOpen ? -1 : undefined}>Skip to content</a>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`} inert={bookingOpen || undefined}>
        <div className="header-inner">
          <Logo inactive={menuOpen} />
          <nav className="desktop-nav" aria-label="Primary navigation"><a href="#top">Home</a><a href="#services">Services</a><a href="#bridal">Bridal</a><a href="#work">Gallery</a><a href="#about">About</a><a href="#visit">Contact</a></nav>
          <div className="header-actions">
            <button className="header-book" onClick={() => openBooking()} aria-hidden={menuOpen || undefined} inert={menuOpen || undefined}>Book a consultation <Arrow /></button>
            <button ref={menuButton} className="menu-button" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((value) => !value)}><span>{menuOpen ? "Close" : "Menu"}</span><i aria-hidden="true" /></button>
          </div>
        </div>
      </header>

      <div ref={menuPanel} id="mobile-menu" className={`mobile-menu${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen} inert={menuOpen ? undefined : true}>
        <nav aria-label="Mobile navigation">{[["Home", "#top"], ["Services", "#services"], ["Bridal", "#bridal"], ["Gallery", "#work"], ["About", "#about"], ["Contact", "#visit"]].map(([label, href], index) => <a key={label} href={href} onClick={() => setMenuOpen(false)}><span>{String(index + 1).padStart(2, "0")}</span>{label}<Arrow /></a>)}</nav>
        <button className="button button-light" onClick={() => openBooking()}>Book a consultation <Arrow /></button>
        <p>Fictional women-only beauty concept · New Delhi</p>
      </div>

      <main id="main-content" inert={menuOpen || bookingOpen || undefined}>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="hero-kicker"><span /> New Delhi · Women-only hair & bridal beauty</div>
              <h1 id="hero-title">For every bride,<br /><em>beautifully you.</em></h1>
              <p>Indian bridal makeup, considered hair and occasion beauty—designed around your features, your rituals and the way you want to feel.</p>
              <div className="hero-actions"><button className="button button-light" onClick={() => openBooking()}>Book a consultation <Arrow /></button><a className="text-link text-link-light" href="#services">Explore services <Arrow direction="right" /></a></div>
              <small>A fictional women-only beauty concept created for modern Indian celebrations.</small>
            </div>
            <div className="hero-visual" style={{ "--hero-image": "url('/images/indian-bride-feature.webp')" } as CSSProperties} aria-hidden="true"><img src="/images/indian-bride-feature.webp" alt="" fetchPriority="high" /><div className="hero-visual-wash" /></div>
            <div className="hero-side-note"><span>Scroll to discover</span><i /></div>
            <div className="hero-index"><span>Concept</span><strong>01</strong></div>
          </div>
        </section>

        <section className="manifesto section-pad" id="about">
          <div className="manifesto-layout">
            <SectionLabel number="01">The Aurelle point of view</SectionLabel>
            <h2 data-reveal>Beauty that feels like you,<br /><em>considered in every detail.</em></h2>
            <div className="manifesto-aside" data-reveal><p>From a new haircut to a wedding-day ritual, Aurelle brings makeup, hair and finishing together as one thoughtful women-only experience.</p><a className="text-link" href="#experience">Discover the studio <Arrow direction="right" /></a></div>
            <div className="value-ribbon" data-reveal><span>Personal by design</span><span>Polished, never overdone</span><span>Made for every ritual</span></div>
          </div>
        </section>

        <section className="services section-pad" id="services" aria-labelledby="services-title">
          <div className="services-heading"><SectionLabel number="02">Signature services</SectionLabel><h2 id="services-title" data-reveal>Bridal artistry.<br />Beautiful hair. <em>One experience.</em></h2><p>Begin with a signature service, then explore the complete women’s salon menu below.</p></div>
          <div className="service-editor">
            <div className="service-visual" data-reveal>
              {signatureServices.map((service, index) => (
                <figure
                  id={`service-panel-${index}`}
                  role="tabpanel"
                  className={index === activeService ? "is-active" : ""}
                  key={service.title}
                  aria-hidden={index !== activeService}
                  inert={index === activeService ? undefined : true}
                >
                  <img src={service.image} alt={index === activeService ? service.alt : ""} loading={index === 0 ? "eager" : "lazy"} />
                  <figcaption>Original AI concept image</figcaption>
                </figure>
              ))}
              <span className="service-count">{String(activeService + 1).padStart(2, "0")} / 06</span>
            </div>
            <div className="service-list" role="tablist" aria-label="Signature services">
              {signatureServices.map((service, index) => <button key={service.title} role="tab" aria-selected={index === activeService} aria-controls={`service-panel-${index}`} className={index === activeService ? "is-active" : ""} onMouseEnter={() => setActiveService(index)} onFocus={() => setActiveService(index)} onClick={() => setActiveService(index)}><span className="service-number">{service.number}</span><span className="service-name"><small>{service.eyebrow}</small>{service.title}</span><span className="service-plus" aria-hidden="true">{index === activeService ? "—" : "+"}</span><span className="service-detail"><span>{service.copy}</span><span className="service-tags">{service.details.join(" · ")}</span><span className="service-enquire">Select service →</span></span></button>)}
            </div>
          </div>
        </section>

        <section className="experience" id="experience" aria-labelledby="experience-title">
          <div className="experience-inner">
            <div className="experience-image"><img src="/images/aurelle-salon-interior-new-delhi.webp" alt="Warm premium Indian women’s salon interior with styling mirrors" loading="lazy" /><span className="photo-credit">Original AI concept image</span></div>
            <div className="experience-card" data-reveal><SectionLabel number="03">About Aurelle</SectionLabel><h2 id="experience-title">An intimate beauty ritual,<br /><em>imagined for modern India.</em></h2><p>Aurelle is a fictional New Delhi salon concept created around women, weddings and the details that make a look feel personal.</p><p>Makeup, hair, colour and finishing are considered together, pairing a calm consultation with an editorial eye and a culturally aware approach.</p><div className="experience-attributes"><span>Women-only by concept</span><span>Bridal and hair led</span><span>Made for Indian celebrations</span></div><a className="text-link" href="#process">See our approach <Arrow direction="right" /></a></div>
          </div>
        </section>

        <section className="process section-pad" id="process" aria-labelledby="process-title">
          <div className="process-heading"><SectionLabel number="04">Our approach</SectionLabel><h2 id="process-title" data-reveal>Calm, considered,<br /><em>completely yours.</em></h2><p>One clear process keeps every detail aligned, from the first reference to the final touch.</p></div>
          <div className="process-list">{[["01", "Consult", "We begin with your features, comfort, hair texture, outfit, jewellery and references."], ["02", "Design", "Makeup, hair, draping and timing are shaped into one cohesive look."], ["03", "Prepare", "Trials, treatment preparation and event-day details are planned where appropriate."], ["04", "Style & finish", "Every detail is refined for comfort, secure wear, rituals and photography."]].map(([number, title, copy]) => <article key={title} data-reveal><span>{number}</span><div className="process-mark" aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></article>)}</div>
          <div className="trust-strip" data-reveal>{[["Personal, not prescribed", "Your features and comfort lead every decision."], ["One complete look", "Makeup, hair, draping and timing work together."], ["Celebration-aware", "Indian rituals, climate, movement and photography are considered."]].map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </section>

        <section className="service-menu section-pad" aria-labelledby="menu-title">
          <div className="menu-heading"><SectionLabel number="05">The service menu</SectionLabel><h2 id="menu-title" data-reveal>Everything your look<br /><em>may need.</em></h2><p>A structured women-only menu spanning bridal preparation, beautiful hair and refined finishing services.</p></div>
          <div className="menu-grid">{serviceCategories.map((category, index) => <article key={category.title} data-reveal><header><span>{String(index + 1).padStart(2, "0")}</span><small>{category.eyebrow}</small><h3>{category.title}</h3><p>{category.copy}</p></header><ul>{category.items.map((item) => <li key={item}>{item}</li>)}</ul><button className="text-link" onClick={() => openBooking(category.title)}>Enquire <Arrow direction="right" /></button></article>)}</div>
        </section>

        <section className="bridal section-pad" id="bridal" aria-labelledby="bridal-title">
          <div className="bridal-inner">
            <div className="bridal-copy" data-reveal><SectionLabel number="06">The Indian bridal edit</SectionLabel><h2 id="bridal-title">A look for every ritual.<br /><em>A finish for every frame.</em></h2><p>From the softness of a haldi morning to the structure of a reception look, every detail is considered with your outfit, jewellery, weather, timing and photography in mind.</p><button className="button button-dark" onClick={() => openBooking("Bridal makeup")}>Plan your bridal look <Arrow /></button></div>
            <figure className="bridal-image" data-reveal><img src="/images/indian-bride-feature.webp" alt="Indian bride in ivory and deep red with finished bridal makeup, hair and draping" loading="lazy" /><figcaption>Original AI concept image</figcaption></figure>
            <div className="bridal-offerings" data-reveal>{[["The bride", "Bridal makeup · HD or airbrush finish · Bridal hair · Draping · Trial"], ["Before the vows", "Engagement · Haldi / Mehendi · Cocktail"], ["Around the celebration", "Reception · Guest makeup · Family event styling"]].map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
            <div className="bridal-word" aria-hidden="true">Aurelle</div>
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="work-heading section-pad"><SectionLabel number="07">Selected looks</SectionLabel><h2 id="work-title" data-reveal>Beauty,<br /><em>in the details.</em></h2><p>A concept portfolio of Indian bridal artistry, women’s hair, occasion beauty and salon atmosphere.</p></div>
          <div className="gallery-filters" aria-label="Filter portfolio">{["All", "Bridal", "Hair", "Occasion", "Studio"].map((filter) => <button key={filter} className={galleryFilter === filter ? "is-active" : ""} aria-pressed={galleryFilter === filter} onClick={() => setGalleryFilter(filter)}>{filter}</button>)}</div>
          <div className="gallery" aria-live="polite">{filteredGallery.map((item, index) => <figure className={item.className} key={item.id} data-reveal><img src={item.src} alt={item.alt} loading="lazy" /><figcaption><span>{String(index + 1).padStart(2, "0")}</span><span>{item.label}</span><span>{item.category}</span></figcaption></figure>)}</div>
          <p className="gallery-credit">Original AI concept imagery created for project presentation only.</p>
        </section>

        <section className="testimonials section-pad" aria-labelledby="testimonials-title">
          <div className="testimonials-heading"><SectionLabel number="08">Illustrative guest notes</SectionLabel><h2 id="testimonials-title" data-reveal>How the experience<br /><em>is meant to feel.</em></h2><p>Placeholder copy for this fictional demo—not verified customer reviews.</p></div>
          <div className="testimonial-list">{[["Bridal makeup", "“The look felt polished, comfortable and still completely like me—from the first ritual to the final photographs.”"], ["Bridal hair", "“My hairstyle held beautifully through a long celebration without feeling stiff or overdone.”"], ["Women’s haircut", "“The consultation made the cut feel personal, and the shape was easy to live with afterwards.”"]].map(([service, quote], index) => <figure key={service} data-reveal><span>{String(index + 1).padStart(2, "0")}</span><blockquote>{quote}</blockquote><figcaption>{service} · Illustrative demo note</figcaption></figure>)}</div>
        </section>

        <section className="booking-cta" aria-labelledby="booking-cta-title"><div className="booking-cta-orbit" aria-hidden="true"><span>Consultation · Artistry · Ritual · </span></div><p className="micro-label">Your consultation</p><h2 id="booking-cta-title">Let’s shape the look<br /><em>you’ll remember.</em></h2><p>Tell us the occasion and service you are exploring. This portfolio demo does not transmit or store information.</p><div className="cta-actions"><button className="round-button" onClick={() => openBooking()}><span>Open demo<br />booking</span><Arrow /></button><a className="text-link text-link-light" href="#whatsapp-demo">View WhatsApp demo <Arrow direction="right" /></a></div></section>

        <section className="visit section-pad" id="visit" aria-labelledby="visit-title">
          <div className="visit-heading"><SectionLabel number="09">Visit the concept</SectionLabel><h2 id="visit-title">New Delhi,<br /><em>imagined for you.</em></h2><p>A fictional contact presentation for this non-commercial portfolio project.</p></div>
          <div className="visit-details"><div><span className="micro-label">Location</span><p>New Delhi, India<br /><small>Concept location only · No visitor address</small></p></div><div><span className="micro-label">Hours</span><p>Monday–Sunday · 10:00–20:00<br /><small>Illustrative hours · Salon not operational</small></p></div><div><span className="micro-label">Email</span><p>hello@aurelle.example<br /><small>Placeholder only · Not monitored</small></p></div><div><span className="micro-label">Contact</span><div className="contact-options"><button className="text-link" onClick={() => openBooking()}>Open demo enquiry <Arrow direction="right" /></button><div className="whatsapp-demo" id="whatsapp-demo" role="note" aria-labelledby="whatsapp-demo-title"><span className="whatsapp-demo-label" id="whatsapp-demo-title">WhatsApp · Demo only</span><span className="whatsapp-demo-number" aria-label="Demo WhatsApp number, 9 9 9 9 9 9 9 9 9">999999999</span><span className="whatsapp-demo-status">Placeholder only · Not connected · No message will be sent</span></div></div></div></div>
          <div className="visit-note"><span>Demo website · Non-commercial</span><p>Aurelle is a fictional project concept. No salon visits, calls, messages, services or appointments are available.</p></div>
        </section>
      </main>

      <footer className="site-footer" inert={menuOpen || bookingOpen || undefined}>
        <div className="footer-inner"><div className="footer-top"><Logo inverse /><p>A fictional women-only Indian hair and bridal beauty concept, thoughtfully imagined in New Delhi.</p><button className="footer-arrow" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} aria-label="Back to top">↑</button></div><div className="footer-links"><div><span>Explore</span><a href="#top">Home</a><a href="#services">Services</a><a href="#bridal">Bridal</a><a href="#work">Gallery</a></div><div><span>Services</span><button onClick={() => openBooking("Bridal makeup")}>Bridal makeup</button><button onClick={() => openBooking("Bridal hair & draping")}>Bridal hair</button><button onClick={() => openBooking("Women’s haircuts")}>Haircuts</button><button onClick={() => openBooking("Hair colour")}>Hair colour</button></div><div><span>Visit</span><a href="#about">About</a><a href="#visit">New Delhi concept</a><button onClick={() => openBooking()}>Demo booking</button></div><div><span>Imagery</span><span className="footer-ai-credit">Original AI concepts</span><span className="footer-ai-credit">Project presentation only</span></div></div><div className="footer-disclaimer" role="note" aria-label="Demo website notice"><strong>Demo website · Non-commercial</strong><p>Created only as a portfolio and project showcase. Aurelle is fictional; no real salon, services, bookings, calls or WhatsApp messages are offered.</p></div><div className="footer-bottom"><span>© 2026 Aurelle concept</span><span>Project showcase only · No real appointments</span><span>Designed with restraint</span></div></div>
      </footer>

      <nav className="mobile-book-bar" aria-label="Quick actions" inert={menuOpen || bookingOpen || undefined}><a href="#services">Services</a><a href="#whatsapp-demo" aria-label="View the demo WhatsApp number; WhatsApp is not connected">WhatsApp demo</a><button onClick={() => openBooking()}>Book <Arrow /></button></nav>
      <BookingPanel key={`${bookingService}-${bookingOpen ? "open" : "closed"}`} open={bookingOpen} onClose={closeBooking} initialService={bookingService} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
