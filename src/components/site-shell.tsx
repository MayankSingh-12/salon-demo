import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import { primaryLocation, primaryNavigation, footerDisclosure } from "../content/site";
import { AppointmentForm } from "./appointment-form";
import { BookingContext } from "./booking-context";

export function Logo({ inverse = false }: { inverse?: boolean }) {
    return <Link className={`logo${inverse ? " logo-inverse" : ""}`} to="/" aria-label="Aurelle home"><span className="logo-word">Aurelle</span><span className="logo-sub">Hair {"\u00B7"} Beauty {"\u00B7"} Bridal</span></Link>;
}

export function Arrow({ direction = "diagonal" }: { direction?: "diagonal" | "right" }) {
    return <span aria-hidden="true" className="arrow">{direction === "right" ? "\u2192" : "\u2197"}</span>;
}

export function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
    return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}

function BookingPanel({ open, onClose, initialService, returnFocus }: { open: boolean; onClose: () => void; initialService: string; returnFocus: () => void }) {
    const panelRef = useRef<HTMLDivElement>(null);
    const close = useCallback(() => {
        onClose();
        window.setTimeout(returnFocus, 0);
    }, [onClose, returnFocus]);

    useEffect(() => {
        if (!open) return;
        document.body.classList.add("modal-open");
        const firstFocusable = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("input, select, textarea, button, [href]")?.focus(), 180);
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                close();
            }
            if (event.key !== "Tab") return;
            const focusable = panelRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
            if (!focusable?.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.classList.remove("modal-open");
            document.removeEventListener("keydown", onKeyDown);
            window.clearTimeout(firstFocusable);
        };
    }, [close, open]);

    return (
        <div className={`booking-shell${open ? " is-open" : ""}`} aria-hidden={!open}>
            <button className="booking-scrim" onClick={close} tabIndex={open ? 0 : -1} aria-label="Close booking panel" />
            <div ref={panelRef} className="booking-panel" role="dialog" aria-modal="true" aria-labelledby="booking-title">
                <div className="booking-panel-top"><span className="micro-label">Appointment enquiry</span><button className="icon-button" onClick={close} aria-label="Close booking panel">Close {"\u00D7"}</button></div>
                <h2 id="booking-title">Tell us what you&apos;re planning.</h2>
                <p>Choose a service and a time that works for you. This demo form does not send or store your details.</p>
                <AppointmentForm key={initialService} initialService={initialService} />
            </div>
        </div>
    );
}

export function SiteShell({ children }: { children: ReactNode }) {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [bookingOpen, setBookingOpen] = useState(false);
    const [bookingService, setBookingService] = useState("");
    const [scrolled, setScrolled] = useState(false);
    const returnFocusRef = useRef<HTMLElement | null>(null);
    const mobileMenuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: 0.1 });
        document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
        return () => revealObserver.disconnect();
    }, [location.pathname]);

    useEffect(() => {
        document.body.classList.remove("menu-open");
        if (location.hash) {
            const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
            const anchor = window.setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: motionPreference, block: "start" }), 0);
            return () => window.clearTimeout(anchor);
        }
        window.scrollTo({ top: 0, behavior: "auto" });
    }, [location.hash, location.pathname]);

    useEffect(() => {
        document.body.classList.toggle("menu-open", menuOpen);
        return () => document.body.classList.remove("menu-open");
    }, [menuOpen]);

    useEffect(() => {
        if (!menuOpen) return;
        const focusTimer = window.setTimeout(() => mobileMenuRef.current?.querySelector<HTMLElement>("a[href], button:not([disabled])")?.focus(), 0);
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Tab") return;
            const focusable = mobileMenuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
            if (!focusable?.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => {
            window.clearTimeout(focusTimer);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [menuOpen]);

    const openBooking = useCallback((service = "") => {
        returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setMenuOpen(false);
        setBookingService(service);
        setBookingOpen(true);
    }, []);

    const closeBooking = useCallback(() => setBookingOpen(false), []);
    const isActive = (to: string) => location.pathname === to;

    return (
        <BookingContext.Provider value={{ openBooking }}>
            <a className="skip-link" href="#main-content">Skip to content</a>
            <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
                <div className="header-inner">
                    <Logo />
                    <nav className="desktop-nav" aria-label="Primary navigation">
                        {primaryNavigation.map(({ label, to }) => <Link key={label} to={to} aria-current={isActive(to) ? "page" : undefined}>{label}</Link>)}
                    </nav>
                    <div className="header-actions">
                        <a className="header-whatsapp" href={primaryLocation.whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a>
                        <button className="header-book" onClick={() => openBooking()}>Book appointment <Arrow /></button>
                        <button className="menu-button" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((value) => !value)}><span>{menuOpen ? "Close" : "Menu"}</span><i aria-hidden="true" /></button>
                    </div>
                </div>
            </header>

            <div ref={mobileMenuRef} id="mobile-navigation" className={`mobile-menu${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen} inert={!menuOpen}>
                <nav aria-label="Mobile navigation">
                    {primaryNavigation.map(({ label, to }, index) => <Link key={label} to={to} aria-current={isActive(to) ? "page" : undefined} onClick={() => setMenuOpen(false)}><span>{String(index + 1).padStart(2, "0")}</span>{label}<Arrow /></Link>)}
                </nav>
                <button className="button button-light" onClick={() => openBooking()}>Book appointment <Arrow /></button>
                <p>South Delhi {"\u00B7"} Hair, beauty & bridal</p>
            </div>

            <main id="main-content" tabIndex={-1}>{children}</main>

            <footer className="site-footer">
                <div className="footer-inner">
                    <div className="footer-top"><Logo inverse /><p>Personal hair, beauty and bridal artistry, quietly considered in New Delhi.</p><button className="footer-arrow" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">{"\u2191"}</button></div>
                    <div className="footer-links">
                        <div><span>Explore</span>{primaryNavigation.map(({ label, to }) => <Link key={label} to={to}>{label}</Link>)}</div>
                        <div><span>Services</span><Link to="/services#hair">Hair</Link><Link to="/services#beauty">Beauty</Link><Link to="/bridal">Bridal</Link><button onClick={() => openBooking("Occasion Makeup")}>Book appointment</button></div>
                        <div><span>Connect</span><Link to="/contact">Contact</Link><Link to="/gallery">Portfolio</Link><a href={primaryLocation.whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a><a href={primaryLocation.phoneHref}>Call the studio</a></div>
                    </div>
                    <div className="footer-disclaimer" role="note" aria-label="Demo website notice"><strong>Portfolio concept</strong><p>{footerDisclosure}</p></div>
                    <div className="footer-bottom"><span>{"\u00A9"} 2026 Aurelle concept</span><span>New Delhi editorial salon concept</span><span>Website concept & development by Mayank Singh</span></div>
                </div>
            </footer>

            <nav className="mobile-book-bar" aria-label="Quick contact actions"><a href={primaryLocation.phoneHref}>Call</a><a href={primaryLocation.whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a><button onClick={() => openBooking()}>Book <Arrow /></button></nav>
            <BookingPanel key={`${bookingOpen}-${bookingService}`} open={bookingOpen} onClose={closeBooking} initialService={bookingService} returnFocus={() => returnFocusRef.current?.focus()} />
        </BookingContext.Provider>
    );
}
