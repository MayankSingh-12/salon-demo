"use client";

import { Arrow, SectionLabel, useBooking } from "../components/site-shell";

export default function BridalPage() {
  const { openBooking } = useBooking();

  return (
    <section className="bridal section-pad" aria-labelledby="bridal-title">
      <div className="bridal-inner">
        <div className="bridal-copy" data-reveal><SectionLabel number="01">The Indian bridal edit</SectionLabel><h1 id="bridal-title">A look for every ritual.<br /><em>A finish for every frame.</em></h1><p>From the softness of a haldi morning to the structure of a reception look, every detail is considered with your outfit, jewellery, weather, timing and photography in mind.</p><button className="button button-dark" onClick={() => openBooking("Bridal makeup")}>Plan your bridal look <Arrow /></button></div>
        <figure className="bridal-image" data-reveal><img src="/images/indian-bride-feature.webp" alt="Indian bride in ivory and deep red with finished bridal makeup, hair and draping" loading="lazy" /><figcaption>Original AI concept image</figcaption></figure>
        <div className="bridal-offerings" data-reveal>{[["The bride", "Bridal makeup \u00B7 HD or airbrush finish \u00B7 Bridal hair \u00B7 Draping \u00B7 Trial"], ["Before the vows", "Engagement \u00B7 Haldi / Mehendi \u00B7 Cocktail"], ["Around the celebration", "Reception \u00B7 Guest makeup \u00B7 Family event styling"]].map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h2>{title}</h2><p>{copy}</p></article>)}</div>
        <div className="bridal-word" aria-hidden="true">Aurelle</div>
      </div>
    </section>
  );
}
