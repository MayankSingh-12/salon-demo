import { GalleryGrid } from "../components/gallery-grid";
import { SectionLabel } from "../components/site-shell";

export default function GalleryPage() {
    return (
        <>
            <section className="gallery-page-hero section-pad" aria-labelledby="gallery-title">
                <div><SectionLabel number="01">Our work</SectionLabel><h1 id="gallery-title">The finishing touch,<br /><em>in every frame.</em></h1><p>A visual edit of bridal, hair, colour, occasion beauty and the Aurelle studio.</p></div>
            </section>
            <section className="gallery-page-content" aria-label="Aurelle gallery"><GalleryGrid /></section>
        </>
    );
}
