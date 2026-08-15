import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { galleryItems, type GalleryItem } from "../content/gallery";

const filters = ["All", "Bridal", "Hair", "Colour", "Occasion", "Studio"] as const;
type GalleryFilter = (typeof filters)[number];

export function GalleryGrid({ items = galleryItems }: { items?: GalleryItem[] }) {
    const [filter, setFilter] = useState<GalleryFilter>("All");
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const dialogRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const visibleItems = useMemo(() => filter === "All" ? items : items.filter((item) => item.category === filter), [filter, items]);
    const selectedIndex = visibleItems.findIndex((item) => item.id === selectedId);
    const selected = selectedIndex >= 0 ? visibleItems[selectedIndex] : null;
    const isLightboxOpen = Boolean(selected);

    const closeLightbox = useCallback(() => {
        setSelectedId(null);
        window.setTimeout(() => triggerRef.current?.focus(), 0);
    }, []);

    const openLightbox = useCallback((id: string, trigger: HTMLButtonElement) => {
        triggerRef.current = trigger;
        setSelectedId(id);
        window.setTimeout(() => closeRef.current?.focus(), 0);
    }, []);

    const stepLightbox = useCallback((direction: 1 | -1) => {
        if (selectedIndex < 0 || !visibleItems.length) return;
        const nextIndex = (selectedIndex + direction + visibleItems.length) % visibleItems.length;
        setSelectedId(visibleItems[nextIndex].id);
    }, [selectedIndex, visibleItems]);

    useEffect(() => {
        if (!isLightboxOpen) return;
        document.body.classList.add("modal-open");
        return () => document.body.classList.remove("modal-open");
    }, [isLightboxOpen]);

    useEffect(() => {
        if (!selected) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                closeLightbox();
                return;
            }
            if (event.key === "ArrowRight") {
                event.preventDefault();
                stepLightbox(1);
                return;
            }
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                stepLightbox(-1);
                return;
            }
            if (event.key !== "Tab") return;

            const focusable = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])') ?? []).filter((element) => element.getClientRects().length > 0);
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            }
            if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [closeLightbox, selected, stepLightbox]);

    return (
        <>
            <div className="gallery-filters" aria-label="Filter our work">{filters.map((item) => <button key={item} className={filter === item ? "is-active" : ""} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
            <div className="gallery gallery-interactive" aria-live="polite">
                {visibleItems.map((item, index) => <figure className={item.className} key={item.id} data-reveal><button type="button" onClick={(event) => openLightbox(item.id, event.currentTarget)} aria-label={`Open ${item.title}`}><img src={item.src} alt={item.alt} loading="lazy" decoding="async" sizes="(max-width: 760px) 50vw, 33vw" /><figcaption><span>{String(index + 1).padStart(2, "0")}</span><span>{item.title}</span><span>{item.category}</span></figcaption></button></figure>)}
            </div>
            {selected && <div ref={dialogRef} className="lightbox" role="dialog" aria-modal="true" aria-label={`${selected.title} image viewer`}><button className="lightbox-backdrop" onClick={closeLightbox} aria-label="Close image viewer" /><div className="lightbox-content"><img src={selected.src} alt={selected.alt} /><div><span>{selected.category}</span><h2>{selected.title}</h2></div><button ref={closeRef} className="lightbox-close" onClick={closeLightbox}>Close {"\u00D7"}</button><button className="lightbox-step lightbox-previous" onClick={() => stepLightbox(-1)} aria-label="Previous image">←</button><button className="lightbox-step lightbox-next" onClick={() => stepLightbox(1)} aria-label="Next image">→</button></div></div>}
        </>
    );
}
