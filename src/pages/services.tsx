import { Link } from "react-router-dom";
import { beautyServiceGroups, hairServiceGroups, type ServiceGroup } from "../content/services";
import { useBooking } from "../components/booking-context";
import { Arrow, SectionLabel } from "../components/site-shell";

function ServiceGroupMenu({ group }: { group: ServiceGroup }) {
    const { openBooking } = useBooking();
    return <section className="service-group" aria-labelledby={`group-${group.title.replaceAll(" ", "-").toLowerCase()}`}><div className="service-group-heading"><span>{group.eyebrow}</span><h3 id={`group-${group.title.replaceAll(" ", "-").toLowerCase()}`}>{group.title}</h3></div><div className="service-menu-list">{group.services.map((service) => <article key={service.id} data-reveal><div><h4>{service.title}</h4><p>{service.summary}</p></div>{service.startingFrom && <span className="service-price">Starting from {service.startingFrom}</span>}<button className="text-link" onClick={() => openBooking(service.bookingLabel)} aria-label={`Book ${service.title}`}>Enquire <Arrow direction="right" /></button></article>)}</div></section>;
}

export default function ServicesPage() {
    const { openBooking } = useBooking();
    return (
        <>
            <section className="services-hero" aria-labelledby="services-title">
                <div className="services-hero-visual" aria-hidden="true"><img src="images/aurelle-dimensional-hair-colour.webp" srcSet="images/aurelle-dimensional-hair-colour-480.webp 480w, images/aurelle-dimensional-hair-colour-768.webp 768w, images/aurelle-dimensional-hair-colour.webp 1536w" alt="" fetchPriority="high" sizes="100vw" /><div className="services-hero-wash" /></div>
                <div className="services-hero-inner"><div className="services-hero-copy"><SectionLabel number="01">Hair, beauty & bridal</SectionLabel><h1 id="services-title">Services that begin<br /><em>with you.</em></h1><p>Personal hair, beauty and bridal artistry—guided by thoughtful conversation rather than a preset menu.</p><div className="services-hero-actions"><Link className="button button-light" to="/services#hair">Explore hair <Arrow /></Link><button className="text-link text-link-light" onClick={() => openBooking()}>Book appointment <Arrow direction="right" /></button></div></div></div>
            </section>

            <section className="services-intro section-pad" aria-labelledby="menu-title"><div><SectionLabel number="02">The service menu</SectionLabel><h2 id="menu-title">A considered menu.<br /><em>A personal result.</em></h2><p>Tailored services, shaped around your hair, skin and timing.</p><nav className="service-jump-links" aria-label="Service categories"><Link to="/services#hair">Hair</Link><Link to="/services#beauty">Beauty</Link><Link to="/bridal">Bridal</Link></nav></div></section>

            <section className="services-menu-section section-pad" id="hair" aria-labelledby="hair-menu-title"><div className="services-menu-head"><SectionLabel number="03">Hair</SectionLabel><h2 id="hair-menu-title">Cut, colour and care<br /><em>with intention.</em></h2><p>Cut, colour and care, tailored to your hair and lifestyle.</p></div><div className="service-groups">{hairServiceGroups.map((group) => <ServiceGroupMenu key={group.title} group={group} />)}</div></section>

            <section className="services-menu-section services-beauty section-pad" id="beauty" aria-labelledby="beauty-menu-title"><div className="services-menu-head"><SectionLabel number="04">Beauty</SectionLabel><h2 id="beauty-menu-title">The beauty edit,<br /><em>made to feel like you.</em></h2><p>Makeup and beauty rituals for celebrations and everyday moments.</p></div><div className="service-groups">{beautyServiceGroups.map((group) => <ServiceGroupMenu key={group.title} group={group} />)}</div></section>

            <section className="services-bridal-teaser section-pad" aria-labelledby="services-bridal-title"><div className="services-bridal-image"><img src="images/indian-bridal-hair.webp" alt="Indian bridal hair finished with jasmine and a red dupatta" loading="lazy" decoding="async" /></div><div className="services-bridal-copy"><SectionLabel number="05">Bridal</SectionLabel><h2 id="services-bridal-title">One wedding.<br /><em>One complete direction.</em></h2><p>Makeup, hair, draping and trials—planned with calm precision.</p><Link className="button button-light" to="/bridal">Explore the bridal edit <Arrow /></Link></div></section>

            <section className="services-final section-pad"><div><span className="micro-label">Not sure where to begin?</span><h2>Start with a conversation.</h2><p>Tell us what you are considering and we will help shape the right appointment.</p><button className="button button-dark" onClick={() => openBooking()}>Book appointment <Arrow /></button></div></section>
        </>
    );
}
