import { Link } from "react-router-dom";
import { AppointmentForm } from "../components/appointment-form";
import { useBooking } from "../components/booking-context";
import { Arrow, SectionLabel } from "../components/site-shell";

const bridalMenu = [
    { number: "01", title: "The Bride", bookingService: "Bridal Makeup", copy: "Bridal makeup shaped around your features, outfit and the finish you want to remember." },
    { number: "02", title: "Engagement", bookingService: "Engagement Makeup", copy: "An elevated, camera-ready beauty direction for the first celebration." },
    { number: "03", title: "Mehendi", bookingService: "Mehendi / Haldi Makeup", copy: "Fresh colour, soft texture and a look that moves easily through the day." },
    { number: "04", title: "Haldi", bookingService: "Mehendi / Haldi Makeup", copy: "Light, joyful artistry designed for warmth, colour and comfort." },
    { number: "05", title: "Cocktail", bookingService: "Cocktail Makeup", copy: "More definition, still personal—created around the mood of the evening." },
    { number: "06", title: "Family / Guest Makeup", bookingService: "Family / Guest Makeup", copy: "Refined makeup for the people you want beside you in every frame." },
    { number: "07", title: "Bridal Hair", bookingService: "Bridal Hair", copy: "A secure, sculpted or softly undone style that holds through every ritual." },
    { number: "08", title: "Draping", bookingService: "Draping", copy: "A considered final silhouette with secure, photo-ready finishing." },
    { number: "09", title: "Trial Consultation", bookingService: "Trial Consultation", copy: "A relaxed space to test, refine and arrive at the right bridal direction." },
];

const process = [
    ["01", "Consultation", "We listen to the event, outfit, references and the way you want to feel."],
    ["02", "Look Planning", "Makeup, hair, jewellery, draping and timing come into one clear direction."],
    ["03", "Trial if Required", "A chance to refine the details before the wedding day."],
    ["04", "Wedding Day", "Calm execution, considered timing and a finish that holds beautifully."],
] as const;

const gallery = [
    ["images/indian-bride-feature.webp", "Indian bride in an editorial portrait", "bridal-gallery-tall"],
    ["images/indian-bridal-makeup.webp", "Bridal makeup application in warm light", "bridal-gallery-wide"],
    ["images/indian-bridal-hair.webp", "Bridal hair with jasmine and a red dupatta", "bridal-gallery-tall"],
    ["images/indian-bridal-details.webp", "Mehndi and jewellery details", "bridal-gallery-wide"],
] as const;

export default function BridalPage() {
    const { openBooking } = useBooking();
    return (
        <>
            <section className="bridal-page-hero" aria-labelledby="bridal-title"><div className="bridal-page-hero-image" aria-hidden="true"><img src="images/aurelle-hero-indian-bride.webp" srcSet="images/aurelle-hero-indian-bride-480.webp 480w, images/aurelle-hero-indian-bride-768.webp 768w, images/aurelle-hero-indian-bride.webp 1536w" alt="" fetchPriority="high" sizes="100vw" /><span /></div><div className="bridal-page-hero-inner"><div><SectionLabel number="01">The Bridal Edit</SectionLabel><h1 id="bridal-title">A look for every ritual.<br /><em>A finish for every frame.</em></h1><p>Personal bridal makeup, hair and draping—planned with calm, shaped around you and finished with detail-led artistry.</p><div className="bridal-hero-actions"><Link className="button button-light" to="/bridal#bridal-enquiry">Plan your bridal look <Arrow /></Link><button className="text-link text-link-light" onClick={() => openBooking("Bridal Makeup")}>Book appointment <Arrow direction="right" /></button></div></div></div></section>

            <section className="bridal-introduction section-pad" aria-labelledby="bridal-intro-title"><div><SectionLabel number="02">A personal bridal direction</SectionLabel><h2 id="bridal-intro-title">The details matter.<br /><em>So does how they feel.</em></h2><p>Your bridal look should feel resolved but never imposed. We begin with your face, features, outfits and the rhythm of your wedding, then shape every detail around that.</p></div><figure><img src="images/indian-bridal-details.webp" alt="Jewellery, jasmine and mehndi hands arranged for an Indian bridal look" loading="lazy" decoding="async" /></figure></section>

            <section className="bridal-services section-pad" aria-labelledby="bridal-services-title"><div className="bridal-services-head"><SectionLabel number="03">Bridal services</SectionLabel><h2 id="bridal-services-title">The wedding edit,<br /><em>beautifully considered.</em></h2><p>Choose only what your celebration needs. Each detail can be planned individually or as one complete direction.</p></div><div className="bridal-service-menu">{bridalMenu.map((item) => <article key={item.title} data-reveal><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div><button onClick={() => openBooking(item.bookingService)} aria-label={`Enquire about ${item.title}`}>Enquire <Arrow /></button></article>)}</div></section>

            <section className="bridal-gallery-section" aria-labelledby="bridal-gallery-title"><div className="bridal-gallery-heading section-pad"><SectionLabel number="04">Bridal gallery</SectionLabel><h2 id="bridal-gallery-title">A study in<br /><em>personal detail.</em></h2></div><div className="bridal-gallery-grid">{gallery.map(([src, alt, className]) => <figure className={className} key={src} data-reveal><img src={src} alt={alt} loading="lazy" decoding="async" /></figure>)}</div></section>

            <section className="bridal-process section-pad" aria-labelledby="bridal-process-title"><div className="bridal-process-heading"><SectionLabel number="05">The Bridal Process</SectionLabel><h2 id="bridal-process-title">A calm path to<br /><em>your wedding morning.</em></h2></div><div className="bridal-process-list">{process.map(([number, title, copy]) => <article key={number} data-reveal><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

            <section className="bridal-enquiry section-pad" id="bridal-enquiry" aria-labelledby="bridal-enquiry-title"><div className="bridal-enquiry-intro"><SectionLabel number="06">Bridal enquiry</SectionLabel><h2 id="bridal-enquiry-title">Let&apos;s begin with<br /><em>your celebration.</em></h2><p>Share the essentials and we will have a more meaningful place to begin. This is a demo enquiry form and does not send data.</p></div><div className="bridal-enquiry-form"><AppointmentForm mode="bridal" /></div></section>
        </>
    );
}
