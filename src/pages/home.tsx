import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { BeforeAfterSlider, type Transformation } from "../components/before-after";
import { useBooking } from "../components/booking-context";
import { MapPanel } from "../components/location";
import { Arrow, SectionLabel } from "../components/site-shell";
import { primaryLocation } from "../content/site";
import "../styles/home.css";

const discovery = [
    { title: "Hair", copy: "Cuts, colour and rituals that work with your texture, rhythm and personal style.", cta: "Discover Hair", to: "/services#hair", image: "images/womens-haircut.webp", srcSet: "images/womens-haircut-480.webp 480w, images/womens-haircut-768.webp 768w, images/womens-haircut.webp 1448w", alt: "Layered haircut with soft movement on dark hair" },
    { title: "Beauty", copy: "Skin preparation, makeup and considered finishing for every kind of occasion.", cta: "Explore Beauty", to: "/services#beauty", image: "images/aurelle-indian-occasion-makeup.webp", alt: "Elegant occasion makeup with a refined natural finish" },
    { title: "Bridal", copy: "A complete, calm and highly personal beauty direction for every wedding moment.", cta: "Explore Bridal", to: "/bridal", image: "images/indian-bride-feature.webp", alt: "Indian bride in an editorial portrait with finished makeup and hair" },
];

const signatureServices = [
    { number: "01", title: "Precision Haircut", copy: "Shape, balance and movement designed around you.", service: "Precision Haircut" },
    { number: "02", title: "Dimensional Colour", copy: "Multi-tonal colour with depth, light and natural shine.", service: "Hair Colour" },
    { number: "03", title: "Hair Ritual", copy: "Restorative care chosen for your hair and scalp needs.", service: "Hair Spa" },
    { number: "04", title: "Occasion Makeup", copy: "Refined artistry that still feels unmistakably like you.", service: "Occasion Makeup" },
    { number: "05", title: "Bridal Makeup", copy: "Personalised beauty direction with a camera-ready finish.", service: "Bridal Makeup" },
    { number: "06", title: "Bridal Hair & Draping", copy: "A considered silhouette, secure styling and final details.", service: "Bridal Hair" },
];

const experiencePoints = [
    { number: "01", title: "Consultation First", copy: "We begin with your references, routine, preferences and the way you want to feel." },
    { number: "02", title: "Detail-Led Artistry", copy: "From colour placement to the final pin, every choice has a purpose." },
    { number: "03", title: "Personalised, Never Preset", copy: "No copied formulas. Every service is adapted to the person in the chair." },
];

const transformations: Transformation[] = [
    {
        title: "Dimensional brunette",
        eyebrow: "Dimensional colour",
        description: "A richer base, quiet warmth through the lengths and a polished tonal finish.",
        before: { src: "images/womens-haircut.webp", srcSet: "images/womens-haircut-480.webp 480w, images/womens-haircut-768.webp 768w, images/womens-haircut.webp 1448w", alt: "Long dark hair at the start of a dimensional colour appointment", label: "Before", position: "center 42%" },
        after: { src: "images/aurelle-dimensional-hair-colour.webp", srcSet: "images/aurelle-dimensional-hair-colour-480.webp 480w, images/aurelle-dimensional-hair-colour-768.webp 768w, images/aurelle-dimensional-hair-colour.webp 1536w", alt: "Long dark hair with a warmer dimensional colour direction", label: "After" },
    },
    {
        title: "Soft-lit balayage",
        eyebrow: "Balayage",
        description: "Hand-painted brightness set through the mid-lengths for a gentle, lived-in grow-out.",
        before: { src: "images/womens-haircut.webp", srcSet: "images/womens-haircut-480.webp 480w, images/womens-haircut-768.webp 768w, images/womens-haircut.webp 1448w", alt: "Long dark hair before a soft balayage direction", label: "Before", position: "center 42%" },
        after: { src: "images/aurelle-dimensional-hair-colour.webp", srcSet: "images/aurelle-dimensional-hair-colour-480.webp 480w, images/aurelle-dimensional-hair-colour-768.webp 768w, images/aurelle-dimensional-hair-colour.webp 1536w", alt: "Long dark hair with softly lit warm dimension", label: "After" },
    },
    {
        title: "Shape with movement",
        eyebrow: "Haircut",
        description: "A considered line and soft internal layers, shaped for easy movement after the chair.",
        before: { src: "images/womens-haircut.webp", srcSet: "images/womens-haircut-480.webp 480w, images/womens-haircut-768.webp 768w, images/womens-haircut.webp 1448w", alt: "Long dark hair before a shaping appointment", label: "Before", position: "center 42%" },
        after: { src: "images/womens-hair-colour.webp", alt: "Finished long hair with soft movement and shine", label: "After" },
    },
    {
        title: "Gloss and repair",
        eyebrow: "Hair repair",
        description: "A restorative ritual designed to leave hair feeling softer, smoother and better supported.",
        before: { src: "images/aurelle-womens-hair-spa.webp", alt: "Hair receiving a restorative wash-basin treatment", label: "Before" },
        after: { src: "images/womens-hair-colour.webp", alt: "Glossy, softly styled hair in the salon chair", label: "After" },
    },
];

const work = [
    { src: "images/indian-bridal-makeup.webp", alt: "Warm Indian bridal makeup application", title: "Bridal artistry", type: "Bridal", className: "home-work-tall" },
    { src: "images/aurelle-dimensional-hair-colour.webp", alt: "Dimensional brunette hair colour", title: "Quiet dimension", type: "Colour", className: "home-work-wide" },
    { src: "images/indian-bridal-hair.webp", alt: "Indian bridal hair finished with jasmine", title: "Hair & gajra", type: "Bridal", className: "home-work-tall" },
    { src: "images/aurelle-indian-occasion-makeup.webp", alt: "Refined occasion makeup", title: "Evening finish", type: "Occasion", className: "home-work-square" },
    { src: "images/aurelle-salon-interior-new-delhi.webp", alt: "Warm premium salon interior", title: "Inside Aurelle", type: "Studio", className: "home-work-wide" },
    { src: "images/aurelle-womens-hair-spa.webp", alt: "Calming hair ritual at an Aurelle styling station", title: "Hair ritual", type: "Treatment", className: "home-work-tall" },
];

const reels = [
    { title: "The colour reveal", type: "Hair transformation", image: "images/aurelle-dimensional-hair-colour.webp", position: "center" },
    { title: "A bridal morning", type: "Bridal transformation", image: "images/indian-bride-feature.webp", position: "center top" },
    { title: "Soft occasion glam", type: "Makeup", image: "images/aurelle-indian-occasion-makeup.webp", position: "center" },
    { title: "A quiet studio day", type: "Salon ambience", image: "images/aurelle-salon-interior-new-delhi.webp", position: "center" },
];

function ReelPreview({ reel, index }: { reel: (typeof reels)[number]; index: number }) {
    const [playing, setPlaying] = useState(false);

    return (
        <article className={`reel-card${playing ? " is-playing" : ""}`} data-reveal>
            <img src={reel.image} alt={`${reel.title} demo social-content preview`} loading="lazy" decoding="async" sizes="(max-width: 430px) 100vw, (max-width: 760px) 50vw, 25vw" style={{ objectPosition: reel.position }} />
            <span className="reel-index">0{index + 1}</span>
            <button className="reel-play" type="button" onClick={() => setPlaying((value) => !value)} aria-pressed={playing} aria-label={`${playing ? "Pause" : "Play"} ${reel.title} demo preview`}>
                {playing ? "Pause" : "Play"}
            </button>
            <div>
                <span>{reel.type}</span>
                <h3>{reel.title}</h3>
                <p className="reel-status" aria-live="polite">{playing ? "Looping demo preview" : "Social content demo"}</p>
            </div>
        </article>
    );
}

export default function HomePage() {
    const { openBooking } = useBooking();
    const [transformationIndex, setTransformationIndex] = useState(0);
    const transformationTabsRef = useRef<Array<HTMLButtonElement | null>>([]);

    const selectTransformation = (index: number, focus = false) => {
        setTransformationIndex(index);
        if (focus) window.requestAnimationFrame(() => transformationTabsRef.current[index]?.focus());
    };

    const handleTransformationKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
        const lastIndex = transformations.length - 1;
        let nextIndex: number | null = null;

        if (event.key === "ArrowRight") nextIndex = index === lastIndex ? 0 : index + 1;
        if (event.key === "ArrowLeft") nextIndex = index === 0 ? lastIndex : index - 1;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = lastIndex;
        if (nextIndex === null) return;

        event.preventDefault();
        selectTransformation(nextIndex, true);
    };

    return (
        <>
            <section className="hero" id="top" aria-labelledby="hero-title">
                <div className="hero-visual" aria-hidden="true"><img src="images/aurelle-dimensional-hair-colour.webp" srcSet="images/aurelle-dimensional-hair-colour-480.webp 480w, images/aurelle-dimensional-hair-colour-768.webp 768w, images/aurelle-dimensional-hair-colour.webp 1536w" alt="" fetchPriority="high" sizes="100vw" /><div className="hero-visual-wash" /></div>
                <div className="hero-inner">
                    <div className="hero-copy">
                        <div className="hero-kicker"><span /> New Delhi {"\u00B7"} Hair {"\u00B7"} Beauty {"\u00B7"} Bridal</div>
                        <h1 id="hero-title">Beauty,<br /><em>made personal.</em></h1>
                        <p>Thoughtful hair, refined beauty and bridal artistry, shaped around the way you want to feel.</p>
                        <div className="hero-actions">
                            <Link className="button button-light" to="/services">Explore services <Arrow /></Link>
                            <button className="text-link text-link-light" onClick={() => openBooking()}>Book appointment <Arrow direction="right" /></button>
                            <a className="hero-whatsapp" href={primaryLocation.whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="home-discovery section-pad" aria-labelledby="discovery-title">
                <div className="home-section-intro">
                    <SectionLabel number="01">Discover Aurelle</SectionLabel>
                    <h2 id="discovery-title" data-reveal>Three expressions.<br /><em>One point of view.</em></h2>
                    <p>Begin with what brings you here. Every Aurelle service is thoughtful, unhurried and distinctly personal.</p>
                </div>
                <div className="discovery-list">
                    {discovery.map((item, index) => (
                        <article className="discovery-card" key={item.title} data-reveal>
                            <Link to={item.to} aria-label={`${item.cta}: ${item.title}`}>
                                <div className="discovery-image"><img src={item.image} srcSet={item.srcSet} alt={item.alt} loading={index === 0 ? "eager" : "lazy"} decoding="async" sizes="(max-width: 760px) 100vw, 33vw" /></div>
                                <div className="discovery-copy"><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.copy}</p><span className="text-link">{item.cta} <Arrow direction="right" /></span></div>
                            </Link>
                        </article>
                    ))}
                </div>
            </section>

            <section className="home-signatures section-pad" aria-labelledby="signatures-title">
                <div className="signature-layout">
                    <div className="signature-heading">
                        <SectionLabel number="02">Signature services</SectionLabel>
                        <h2 id="signatures-title" data-reveal>Considered essentials,<br /><em>beautifully executed.</em></h2>
                        <p>A concise edit of the services Aurelle is built around.</p>
                        <Link className="text-link" to="/services">View the full service menu <Arrow direction="right" /></Link>
                    </div>
                    <div className="signature-menu">
                        {signatureServices.map((service) => (
                            <article key={service.title} data-reveal>
                                <span>{service.number}</span>
                                <div><h3>{service.title}</h3><p>{service.copy}</p></div>
                                <button onClick={() => openBooking(service.service)} aria-label={`Book ${service.title}`}>Book <Arrow /></button>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="home-experience section-pad" aria-labelledby="experience-title">
                <div className="home-experience-layout">
                    <figure className="home-experience-image" data-reveal>
                        <img src="images/aurelle-salon-interior-new-delhi.webp" srcSet="images/aurelle-salon-interior-new-delhi-480.webp 480w, images/aurelle-salon-interior-new-delhi-768.webp 768w, images/aurelle-salon-interior-new-delhi.webp 1536w" alt="Warm Aurelle salon interior with arched mirrors and calm styling stations" loading="lazy" decoding="async" sizes="(max-width: 900px) 100vw, 52vw" />
                        <figcaption>South Delhi studio concept</figcaption>
                    </figure>
                    <div className="home-experience-copy">
                        <SectionLabel number="03">The Aurelle Experience</SectionLabel>
                        <h2 id="experience-title" data-reveal>Quiet confidence,<br /><em>from the first conversation.</em></h2>
                        <p>Luxury here is not excess. It is time, attention and artistry that feels completely considered.</p>
                        <div className="experience-points">
                            {experiencePoints.map((point) => <article key={point.title} data-reveal><span>{point.number}</span><div><h3>{point.title}</h3><p>{point.copy}</p></div></article>)}
                        </div>
                    </div>
                </div>
            </section>

            <section className="home-transformations section-pad" aria-labelledby="transformations-title">
                <div className="transformations-heading">
                    <SectionLabel number="04">Transformations</SectionLabel>
                    <h2 id="transformations-title" data-reveal>The change is visible.<br /><em>The feeling is personal.</em></h2>
                    <p>Drag the divider to compare two separate salon frames.</p>
                </div>
                <p className="transformation-disclosure">Representative demo using separate salon images—not a record of an individual client result.</p>
                <div className="transformation-tabs" role="tablist" aria-label="Choose a transformation">
                    {transformations.map((item, index) => {
                        const isActive = transformationIndex === index;
                        return <button key={item.eyebrow} ref={(element) => { transformationTabsRef.current[index] = element; }} id={`transformation-tab-${index}`} type="button" role="tab" aria-selected={isActive} aria-controls={`transformation-panel-${index}`} tabIndex={isActive ? 0 : -1} className={isActive ? "is-active" : undefined} onClick={() => selectTransformation(index)} onKeyDown={(event) => handleTransformationKeyDown(index, event)}>{item.eyebrow}</button>;
                    })}
                </div>
                <div className="transformation-panels">
                    {transformations.map((item, index) => <div key={item.eyebrow} id={`transformation-panel-${index}`} role="tabpanel" aria-labelledby={`transformation-tab-${index}`} hidden={transformationIndex !== index}>{transformationIndex === index && <BeforeAfterSlider key={item.eyebrow} transformation={item} />}</div>)}
                </div>
            </section>

            <section className="home-bridal-edit section-pad" aria-labelledby="bridal-edit-title">
                <div className="bridal-edit-layout">
                    <div className="bridal-edit-copy">
                        <SectionLabel number="05">The Bridal Edit</SectionLabel>
                        <h2 id="bridal-edit-title" data-reveal>Made for the moment.<br /><em>Remembered as you.</em></h2>
                        <p>From the first look conversation to the final drape, Aurelle brings makeup, hair and the smallest details into one beautifully resolved direction.</p>
                        <ul aria-label="Bridal services"><li>Bridal Makeup</li><li>Bridal Hair</li><li>Draping</li><li>Trials</li></ul>
                        <Link className="button button-dark" to="/bridal">Explore Bridal <Arrow /></Link>
                    </div>
                    <figure className="bridal-edit-image" data-reveal><img src="images/indian-bride-feature.webp" srcSet="images/indian-bride-feature-480.webp 480w, images/indian-bride-feature-768.webp 768w, images/indian-bride-feature.webp 1024w" alt="Indian bride in ivory and deep red in a refined editorial portrait" loading="lazy" decoding="async" sizes="(max-width: 900px) 100vw, 55vw" /></figure>
                </div>
            </section>

            <section className="home-work" aria-labelledby="home-work-title">
                <div className="home-work-heading section-pad">
                    <SectionLabel number="06">Our work</SectionLabel>
                    <h2 id="home-work-title" data-reveal>An edit of<br /><em>recent artistry.</em></h2>
                    <Link className="text-link" to="/gallery">View our full gallery <Arrow direction="right" /></Link>
                </div>
                <div className="home-work-grid">
                    {work.map((item) => <figure className={item.className} key={item.title} data-reveal><img src={item.src} alt={item.alt} loading="lazy" decoding="async" /><figcaption><span>{item.title}</span><span>{item.type}</span></figcaption></figure>)}
                </div>
            </section>

            <section className="home-reels section-pad" id="social-edit" aria-labelledby="reels-title">
                <div className="reels-heading">
                    <SectionLabel number="07">Follow The Edit</SectionLabel>
                    <h2 id="reels-title" data-reveal>In motion,<br /><em>behind the finish.</em></h2>
                    <p>Short-form demo content designed to become the studio&apos;s living editorial diary—without pretending to be a live social feed.</p>
                </div>
                <div className="reel-list">
                    {reels.map((reel, index) => <ReelPreview key={reel.title} reel={reel} index={index} />)}
                </div>
                <Link className="button button-dark" to="/gallery">View the complete portfolio <Arrow /></Link>
            </section>

            <section className="home-visit section-pad" aria-labelledby="visit-title">
                <div className="home-visit-layout">
                    <div className="visit-content">
                        <SectionLabel number="08">Visit Aurelle</SectionLabel>
                        <h2 id="visit-title" data-reveal>A calm space,<br /><em>made for your time.</em></h2>
                        <dl>
                            <div><dt>Salon address</dt><dd>{primaryLocation.address.join(", ")}<br /><small>Fictional studio area for this portfolio demo.</small></dd></div>
                            <div><dt>Opening hours</dt><dd>Tuesday — Sunday<br />10:00 AM — 7:30 PM</dd></div>
                            <div><dt>Phone</dt><dd><a href={primaryLocation.phoneHref}>{primaryLocation.phoneDisplay}</a></dd></div>
                            <div><dt>WhatsApp</dt><dd><a href={primaryLocation.whatsappHref} target="_blank" rel="noreferrer">Start a conversation</a></dd></div>
                        </dl>
                        <div className="visit-actions"><a className="button button-dark" href={primaryLocation.directionsUrl} target="_blank" rel="noreferrer">Get directions <Arrow /></a><button className="text-link" onClick={() => openBooking()}>Book appointment <Arrow direction="right" /></button></div>
                    </div>
                    <MapPanel location={primaryLocation} className="home-map-panel" />
                </div>
            </section>

            <section className="home-final-cta section-pad" aria-labelledby="final-cta-title">
                <div>
                    <span className="micro-label">Your appointment, thoughtfully planned</span>
                    <h2 id="final-cta-title">Come as you are.<br /><em>Leave feeling entirely yourself.</em></h2>
                    <div className="final-cta-actions"><button className="button button-light" onClick={() => openBooking()}>Book appointment <Arrow /></button><a className="text-link text-link-light" href={primaryLocation.whatsappHref} target="_blank" rel="noreferrer">Enquire on WhatsApp <Arrow direction="right" /></a></div>
                </div>
            </section>
        </>
    );
}
