import type { FormEvent, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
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

export function Logo({ inverse = false }: { inverse?: boolean }) {
    return (
        <Link className={`logo${inverse ? " logo-inverse" : ""}`} to="/" aria-label="Aurelle home">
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

    useEffect(() => {
        if (!open) return;
        const focusTimer = window.setTimeout(() => firstField.current?.focus(), 180);
        return () => window.clearTimeout(focusTimer);
    }, [open]);

    const closePanel = () => {
        setSent(false);
        onClose();
    };

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSent(true);
    };

    return (
        <div className={`booking-shell${open ? " is-open" : ""}`} aria-hidden={!open}>
            <button className="booking-scrim" onClick={closePanel} tabIndex={-1} aria-label="Close booking panel" />
            <aside className="booking-panel" role="dialog" aria-modal="true" aria-labelledby="booking-title">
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
                        <h2 id="booking-title">Demo enquiry complete.</h2>
                        <p>Nothing was sent. Connect a real booking system before launch.</p>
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
    ["Contact", "/contact"],
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [bookingOpen, setBookingOpen] = useState(false);
    const [bookingService, setBookingService] = useState("Bridal makeup");
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const revealObserver = new IntersectionObserver(
            (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
            { threshold: 0.1 },
        );

        document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));

        return () => revealObserver.disconnect();
    }, [location.pathname]);

    useEffect(() => {
        setMenuOpen(false);
        window.scrollTo({ top: 0, behavior: "auto" });
    }, [location.pathname]);

    const openBooking = useCallback((service = "Bridal makeup") => {
        setMenuOpen(false);
        setBookingService(service);
        setBookingOpen(true);
    }, []);

    return (
        <BookingContext.Provider value={{ openBooking }}>
            <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
                <div className="header-inner">
                    <Logo />
                    <nav className="desktop-nav" aria-label="Primary navigation">
                        {primaryLinks.map(([label, href]) => <Link key={label} to={href}>{label}</Link>)}
                    </nav>
                    <div className="header-actions">
                        <button className="header-book" onClick={() => openBooking()}>Book a consultation <Arrow /></button>
                        <button className="menu-button" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}><span>{menuOpen ? "Close" : "Menu"}</span><i aria-hidden="true" /></button>
                    </div>
                </div>
            </header>

            <div className={`mobile-menu${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
                <nav aria-label="Mobile navigation">
                    {primaryLinks.map(([label, href], index) => (
                        <Link key={label} to={href} onClick={() => setMenuOpen(false)}><span>{String(index + 1).padStart(2, "0")}</span>{label}<Arrow /></Link>
                    ))}
                </nav>
                <button className="button button-light" onClick={() => openBooking()}>Book a consultation <Arrow /></button>
            </div>

            <main id="main-content">{children}</main>

            <footer className="site-footer">
                <div className="footer-inner">
                    <div className="footer-top">
                        <Logo inverse />
                        <p>A fictional women-only Indian hair and bridal beauty concept, thoughtfully imagined in New Delhi.</p>
                        <button className="footer-arrow" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">{"\u2191"}</button>
                    </div>
                    <div className="footer-links">
                        <div>
                            <span>Explore</span>
                            <Link to="/">Home</Link>
                            <Link to="/services">Services</Link>
                            <Link to="/bridal">Bridal</Link>
                            <Link to="/about">About</Link>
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
                            <Link to="/contact">Contact</Link>
                            <button onClick={() => openBooking()}>Demo booking</button>
                        </div>
                    </div>
                    <div className="footer-disclaimer" role="note" aria-label="Demo website notice">
                        <strong>Demo concept</strong>
                        <p>Aurelle is a fictional portfolio website. Enquiries and bookings shown here are illustrative only.</p>
                    </div>
                    <div className="footer-bottom"><span>{"\u00A9"} 2026 Aurelle concept</span><span>New Delhi editorial salon concept</span><span>Designed with restraint</span></div>
                </div>
            </footer>

            <BookingPanel key={`${bookingService}-${bookingOpen ? "open" : "closed"}`} open={bookingOpen} onClose={() => setBookingOpen(false)} initialService={bookingService} />
        </BookingContext.Provider>
    );
}
