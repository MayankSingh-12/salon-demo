import { Arrow, SectionLabel, useBooking } from "../components/site-shell";

export default function ContactPage() {
    const { openBooking } = useBooking();

    return (
        <section className="contact section-pad" aria-labelledby="contact-title">
            <div className="contact-shell">
                <div className="contact-intro" data-reveal><SectionLabel number="01">Contact</SectionLabel><h1 id="contact-title">Start with a<br /><em>conversation.</em></h1><p>Tell us the occasion and service you are exploring.</p></div>
                <div className="contact-action" data-reveal><span className="micro-label">Your consultation</span><h2>Bridal, hair,<br />or occasion beauty.</h2><p>Share a few details and we will shape the next step around your plans.</p><button className="button button-dark" onClick={() => openBooking()}>Open demo enquiry <Arrow /></button><p className="demo-note">Portfolio demo only. No appointment or message will be sent.</p></div>
            </div>
        </section>
    );
}
