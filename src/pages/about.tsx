import { SectionLabel } from "../components/site-shell";

const waysOfWorking = [
    ["01", "Listen first", "We begin with what you are drawn to, what you avoid and the practical rhythm of your life or celebration."],
    ["02", "Edit with intention", "Every decision—from colour placement to the last pin—has a reason to be there."],
    ["03", "Refine the feeling", "The finish matters, but so does whether it feels comfortable, recognisable and entirely yours."],
] as const;

export default function AboutPage() {
    return (
        <>
            <section className="about-page-hero section-pad" aria-labelledby="about-title"><div><SectionLabel number="01">About Aurelle</SectionLabel><h1 id="about-title">Beauty with<br /><em>a point of view.</em></h1><p>Aurelle is a fictional salon concept for women who want personal artistry, a quieter pace and beauty that still feels like them.</p></div></section>
            <section className="about-philosophy section-pad" aria-labelledby="philosophy-title"><div className="about-philosophy-copy"><SectionLabel number="02">Brand philosophy</SectionLabel><h2 id="philosophy-title">Nothing preset.<br /><em>Everything considered.</em></h2><p>We believe luxury is not about adding more. It is about thoughtful attention: a better question before a haircut, the right tonal shift in colour, a bridal look that holds its own in every memory.</p><p>That is why every Aurelle appointment begins with a conversation, then becomes a point of view made just for the person in the chair.</p></div><figure><img src="images/aurelle-dimensional-hair-colour.webp" srcSet="images/aurelle-dimensional-hair-colour-480.webp 480w, images/aurelle-dimensional-hair-colour-768.webp 768w, images/aurelle-dimensional-hair-colour.webp 1536w" alt="Glossy dimensional hair in warm salon light" loading="lazy" decoding="async" sizes="(max-width: 760px) 100vw, 50vw" /></figure></section>
            <section className="about-studio section-pad" aria-labelledby="studio-title"><div className="about-studio-image"><img src="images/aurelle-salon-interior-new-delhi.webp" alt="Warm Aurelle salon interior with softly lit mirrors" loading="lazy" decoding="async" /></div><div><SectionLabel number="03">Studio experience</SectionLabel><h2 id="studio-title">A space to<br /><em>slow the pace.</em></h2><p>The studio is imagined as warm, private and composed. There is room for a real consultation, the small adjustments that make a difference and the calm focus a special occasion deserves.</p><dl><div><dt>Focus</dt><dd>Hair, beauty & bridal</dd></div><div><dt>Setting</dt><dd>South Delhi concept</dd></div><div><dt>Approach</dt><dd>Personal consultation</dd></div></dl></div></section>
            <section className="about-work section-pad" aria-labelledby="work-title"><div className="about-work-head"><SectionLabel number="04">How we work</SectionLabel><h2 id="work-title">Calm, detail-led,<br /><em>completely personal.</em></h2><p>A simple approach that leaves room for the details that make a look feel right.</p></div><div className="about-work-list">{waysOfWorking.map(([number, title, copy]) => <article key={number} data-reveal><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
        </>
    );
}
