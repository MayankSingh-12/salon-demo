import { useEffect, useMemo, useRef, useState } from "react";
import { galleryItems, type GalleryItem } from "../content/gallery";

const filters = ["All", "Bridal", "Hair", "Colour", "Occasion", "Studio"] as const;
type GalleryFilter = (typeof filters)[number];

export function GalleryGrid({ items = galleryItems }: { items?: GalleryItem[] }) {
    const [filter, setFilter] = useState<GalleryFilter>("All");
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const visibleItems = useMemo(() => filter === "All" ? items : items.filter((item) => item.category === filter), [filter, items]);
    const selectedIndex = items.findIndex((item) => item.id === selectedId);
    const selected = selectedIndex >= 0 ? items[selectedIndex] : null;

    useEffect(() => {
        if (!selected) return;
        document.body.classList.add("modal-open");
        const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0);
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setSelectedId(null);
            if (event.key === "ArrowRight") setSelectedId(items[(selectedIndex + 1) % items.length].id);
            if (event.key === "ArrowLeft") setSelectedId(items[(selectedIndex - 1 + items.length) % items.length].id);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => { document.body.classList.remove("modal-open"); document.removeEventListener("keydown", onKeyDown); window.clearTimeout(focusTimer); };
    }, [items, selected, selectedIndex]);

    return (
        <>
            <div className="gallery-filters" aria-label="Filter our work">{filters.map((item) => <button key={item} className={filter === item ? "is-active" : ""} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
            <div className="gallery gallery-interactive" aria-live="polite">
                {visibleItems.map((item, index) => <figure className={item.className} key={item.id} data-reveal><button type="button" onClick={() => setSelectedId(item.id)} aria-label={`Open ${item.title}`}><img src={item.src} alt={item.alt} loading="lazy" decoding="async" sizes="(max-width: 760px) 50vw, 33vw" /><figcaption><span>{String(index + 1).padStart(2, "0")}</span><span>{item.title}</span><span>{item.category}</span></figcaption></button></figure>)}
            </div>
            {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${selected.title} image viewer`}><button className="lightbox-backdrop" onClick={() => setSelectedId(null)} aria-label="Close image viewer" /><div className="lightbox-content"><img src={selected.src} alt={selected.alt} /><div><span>{selected.category}</span><h2>{selected.title}</h2></div><button ref={closeRef} className="lightbox-close" onClick={() => setSelectedId(null)}>Close {"\u00D7"}</button><button className="lightbox-step lightbox-previous" onClick={() => setSelectedId(items[(selectedIndex - 1 + items.length) % items.length].id)} aria-label="Previous image">←</button><button className="lightbox-step lightbox-next" onClick={() => setSelectedId(items[(selectedIndex + 1) % items.length].id)} aria-label="Next image">→</button></div></div>}
        </>
    );
}
