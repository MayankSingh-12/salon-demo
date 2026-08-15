"use client";

import { SectionLabel } from "../components/site-shell";

const process = [
  ["01", "Consult", "We begin with your features, comfort, hair texture, outfit, jewellery and references."],
  ["02", "Design", "Makeup, hair, draping and timing are shaped into one cohesive look."],
  ["03", "Prepare", "Trials, treatment preparation and event-day details are planned where appropriate."],
  ["04", "Style & finish", "Every detail is refined for comfort, secure wear, rituals and photography."],
];

export default function AboutPage() {
  return (
    <>
      <section className="experience" aria-labelledby="experience-title">
        <div className="experience-inner">
          <div className="experience-image"><img src="/images/aurelle-salon-interior-new-delhi.webp" alt="Warm premium Indian women's salon interior with styling mirrors" loading="lazy" /><span className="photo-credit">Original AI concept image</span></div>
          <div className="experience-card" data-reveal><SectionLabel number="01">The studio</SectionLabel><h1 id="experience-title">A calm space for beauty<br /><em>that still feels like you.</em></h1><p>Aurelle is a New Delhi bridal and hair concept shaped around unhurried consultations, considered finishing, and the rhythm of Indian celebrations.</p><dl className="about-notes"><div><dt>Focus</dt><dd>Bridal & hair</dd></div><div><dt>Approach</dt><dd>Personal consultation</dd></div><div><dt>Setting</dt><dd>New Delhi concept</dd></div></dl></div>
        </div>
      </section>

      <section className="process section-pad" aria-labelledby="process-title">
        <div className="process-heading"><SectionLabel number="02">Our approach</SectionLabel><h2 id="process-title" data-reveal>Calm, considered,<br /><em>completely yours.</em></h2><p>One clear process keeps every detail aligned, from the first reference to the final touch.</p></div>
        <div className="process-list">{process.map(([number, title, copy]) => <article key={title} data-reveal><span>{number}</span><div className="process-mark" aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <div className="trust-strip" data-reveal>{[["Personal, not prescribed", "Your features and comfort lead every decision."], ["One complete look", "Makeup, hair, draping and timing work together."], ["Celebration-aware", "Indian rituals, climate, movement and photography are considered."]].map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
    </>
  );
}
