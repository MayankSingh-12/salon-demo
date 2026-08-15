"use client";

import type { FormEvent, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const bookingServices = [
  "Bridal makeup",
  "Bridal hair & draping",
  "Women's haircuts",
  "Hair colour",
  "Hair rituals",
  "Occasion beauty",
];

type BookingContextValue = {
  openBooking: (service?: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used inside SiteShell");
  return context;
}

export function Logo({ inverse = false, inactive = false }: { inverse?: boolean; inactive?: boolean }) {
  return (
    <Link
      className={`logo${inverse ? " logo-inverse" : ""}`}
      href="/"
      aria-label="Aurelle home"
      aria-hidden={inactive || undefined}
      inert={inactive || undefined}
    >
      <span className="logo-word">Aurelle</span>
      <span className="logo-sub">Bridal {"\u00B7"} Hair {"\u00B7"} Beauty</span>
    </Link>
  );
}

export function Arrow({ direction = "diagonal" }: { direction?: "diagonal" | "right" }) {
  return <span aria-hidden="true" className="arrow">{direction === "right" ? "\u2192" : "\u2197"}</span>;
}

export function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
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
  }, [open, onClose]);

  const closePanel = () => {
    setSent(false);
    onClose();
  };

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
          <button className="icon-button" onClick={closePanel} aria-label="Close booking panel">Close {"\u00D7"}</button>
        </div>
        {!sent ? (
          <>
            <h2 id="booking-title">Tell us what you&apos;re planning.</h2>
            <p>Choose a service and share the occasion. Nothing entered here will be sent or stored.</p>
            <form className="booking-form" onSubmit={submit}>
              <label><span>Your name</span><input ref={firstField} name="name" autoComplete="name" required placeholder="Enter your name" /></label>
              <label><span>Email</span><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
              <label><span>I&apos;m interested in</span><select name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>{bookingServices.map((service) => <option key={service}>{service}</option>)}</select></label>
              <label><span>Occasion</span><input name="occasion" placeholder="Wedding, reception, festive evening..." /></label>
              <label className="booking-note-field"><span>Anything we should know?</span><textarea name="note" rows={3} placeholder="Share the look, date or service you are exploring..." /></label>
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

const primaryLinks = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Bridal", "/bridal"],
  ["About", "/about"],
  ["Gallery", "/#work"],
  ["Contact", "/contact"],
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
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
      { threshold: 0.1 },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));

    return () => {
      window.removeEventListener("scroll", onScroll);
      revealObserver.disconnect();
    };
  }, [pathname]);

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

      const focusable = Array.from(menuPanel.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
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

  const openBooking = useCallback((service = "Bridal makeup") => {
    setMenuOpen(false);
    setBookingService(service);
    setBookingOpen(true);
  }, []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <BookingContext.Provider value={{ openBooking }}>
      <a className="skip-link" href="#main-content" tabIndex={menuOpen || bookingOpen ? -1 : undefined}>Skip to content</a>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`} inert={bookingOpen || undefined}>
        <div className="header-inner">
          <Logo inactive={menuOpen} />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {primaryLinks.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
          </nav>
          <div className="header-actions">
            <button className="header-book" onClick={() => openBooking()} aria-hidden={menuOpen || undefined} inert={menuOpen || undefined}>Book a consultation <Arrow /></button>
            <button ref={menuButton} className="menu-button" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((value) => !value)}><span>{menuOpen ? "Close" : "Menu"}</span><i aria-hidden="true" /></button>
          </div>
        </div>
      </header>

      <div ref={menuPanel} id="mobile-menu" className={`mobile-menu${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen} inert={menuOpen ? undefined : true}>
        <nav aria-label="Mobile navigation">
          {primaryLinks.map(([label, href], index) => (
            <Link key={label} href={href} onClick={() => setMenuOpen(false)}><span>{String(index + 1).padStart(2, "0")}</span>{label}<Arrow /></Link>
          ))}
        </nav>
        <button className="button button-light" onClick={() => openBooking()}>Book a consultation <Arrow /></button>
        <p>Fictional women-only beauty concept {"\u00B7"} New Delhi</p>
      </div>

      <main id="main-content" inert={menuOpen || bookingOpen || undefined}>{children}</main>

      <footer className="site-footer" inert={menuOpen || bookingOpen || undefined}>
        <div className="footer-inner">
          <div className="footer-top">
            <Logo inverse />
            <p>A fictional women-only Indian hair and bridal beauty concept, thoughtfully imagined in New Delhi.</p>
            <button className="footer-arrow" onClick={scrollToTop} aria-label="Back to top">{"\u2191"}</button>
          </div>
          <div className="footer-links">
            <div>
              <span>Explore</span>
              <Link href="/">Home</Link>
              <Link href="/services">Services</Link>
              <Link href="/bridal">Bridal</Link>
              <Link href="/#work">Gallery</Link>
            </div>
            <div>
              <span>Services</span>
              <button onClick={() => openBooking("Bridal makeup")}>Bridal makeup</button>
              <button onClick={() => openBooking("Bridal hair & draping")}>Bridal hair</button>
              <button onClick={() => openBooking("Women's haircuts")}>Haircuts</button>
              <button onClick={() => openBooking("Hair colour")}>Hair colour</button>
            </div>
            <div>
              <span>Connect</span>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <button onClick={() => openBooking()}>Demo booking</button>
            </div>
            <div>
              <span>Imagery</span>
              <span className="footer-ai-credit">Aurelle portfolio concept</span>
              <span className="footer-ai-credit">Project presentation only</span>
            </div>
          </div>
          <div className="footer-disclaimer" role="note" aria-label="Demo website notice">
            <strong>Demo concept</strong>
            <p>Aurelle is a fictional portfolio website. Enquiries and bookings shown here are illustrative only.</p>
          </div>
          <div className="footer-bottom"><span>{"\u00A9"} 2026 Aurelle concept</span><span>New Delhi editorial salon concept</span><span>Designed with restraint</span></div>
        </div>
      </footer>

      <nav className="mobile-book-bar" aria-label="Quick actions" inert={menuOpen || bookingOpen || undefined}>
        <Link href="/services">Services</Link>
        <Link href="/contact">Contact</Link>
        <button onClick={() => openBooking()}>Book <Arrow /></button>
      </nav>
      <BookingPanel key={`${bookingService}-${bookingOpen ? "open" : "closed"}`} open={bookingOpen} onClose={closeBooking} initialService={bookingService} />
    </BookingContext.Provider>
  );
}
