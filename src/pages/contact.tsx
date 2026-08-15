import { AppointmentForm } from "../components/appointment-form";
import { MapPanel } from "../components/location";
import { Arrow, SectionLabel } from "../components/site-shell";
import { primaryLocation } from "../content/site";

export default function ContactPage() {
    return (
        <>
            <section className="contact-page-hero section-pad" aria-labelledby="contact-title"><div><SectionLabel number="01">Contact Aurelle</SectionLabel><h1 id="contact-title">Start with a<br /><em>conversation.</em></h1><p>Whether it is a haircut, a complete colour direction or a wedding morning, tell us what you are planning.</p></div></section>
            <section className="contact-channels section-pad" aria-labelledby="contact-channels-title"><div className="contact-channels-heading"><SectionLabel number="02">Find your way in</SectionLabel><h2 id="contact-channels-title">A few simple ways<br /><em>to reach us.</em></h2></div><div className="contact-channel-list"><a href={primaryLocation.phoneHref}><span>Call</span><strong>{primaryLocation.phoneDisplay}</strong><Arrow /></a><a href={primaryLocation.whatsappHref} target="_blank" rel="noreferrer"><span>WhatsApp</span><strong>Start a conversation</strong><Arrow /></a><a href={`mailto:${primaryLocation.email}`}><span>Email</span><strong>{primaryLocation.email}</strong><Arrow /></a><a href={primaryLocation.directionsUrl} target="_blank" rel="noreferrer"><span>Address</span><strong>{primaryLocation.address.join(", ")}</strong><Arrow /></a></div></section>
            <section className="contact-visit section-pad" aria-labelledby="contact-visit-title"><div className="contact-visit-info"><SectionLabel number="03">Visit the studio</SectionLabel><h2 id="contact-visit-title">A quiet moment,<br /><em>set aside for you.</em></h2><dl><div><dt>Opening hours</dt><dd>{primaryLocation.hours.map((item) => <span key={item.days}>{item.days}<b>{item.time}</b></span>)}</dd></div><div><dt>Location</dt><dd>{primaryLocation.address.map((line) => <span key={line}>{line}</span>)}</dd></div></dl></div><MapPanel location={primaryLocation} /></section>
            <section className="contact-appointment section-pad" id="appointment" aria-labelledby="contact-form-title"><div className="contact-form-intro"><SectionLabel number="04">Appointment form</SectionLabel><h2 id="contact-form-title">Tell us what<br /><em>you have in mind.</em></h2><p>Choose a service, preferred time and any details that will help make the conversation more personal.</p></div><div className="contact-form-wrap"><AppointmentForm /></div></section>
        </>
    );
}
