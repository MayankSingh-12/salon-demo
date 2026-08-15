import { useId, useState, type CSSProperties } from "react";

export type Transformation = {
    title: string;
    eyebrow: string;
    description: string;
    before: { src: string; srcSet?: string; alt: string; label?: string; position?: string };
    after: { src: string; srcSet?: string; alt: string; label?: string; position?: string };
};

export function BeforeAfterSlider({ transformation }: { transformation: Transformation }) {
    const [position, setPosition] = useState(50);
    const labelId = useId();
    const descriptionId = useId();
    const sliderStyle = {
        "--reveal": `${position}%`,
        "--comparison-before-position": transformation.before.position ?? "center",
        "--comparison-after-position": transformation.after.position ?? "center",
    } as CSSProperties;

    return (
        <div className="comparison" style={sliderStyle}>
            <div className="comparison-frame" role="group" aria-labelledby={labelId}>
                <img className="comparison-after" src={transformation.after.src} srcSet={transformation.after.srcSet} alt="" aria-hidden="true" loading="lazy" decoding="async" sizes="(max-width: 760px) 100vw, 80rem" />
                <div className="comparison-before-wrap" aria-hidden="true">
                    <img className="comparison-before" src={transformation.before.src} srcSet={transformation.before.srcSet} alt="" loading="lazy" decoding="async" sizes="(max-width: 760px) 100vw, 80rem" />
                </div>
                <span className="comparison-tag comparison-tag-before" aria-hidden="true">{transformation.before.label ?? "Before"}</span>
                <span className="comparison-tag comparison-tag-after" aria-hidden="true">{transformation.after.label ?? "After"}</span>
                <span className="comparison-line" aria-hidden="true"><i /></span>
                <input
                    className="comparison-range"
                    type="range"
                    min="8"
                    max="92"
                    value={position}
                    onChange={(event) => setPosition(Number(event.target.value))}
                    aria-label={`Drag to compare before and after salon images for ${transformation.title}`}
                    aria-describedby={descriptionId}
                    aria-valuetext={`${position}% of the before image revealed`}
                />
            </div>
            <div className="comparison-caption">
                <div>
                    <span className="micro-label">{transformation.eyebrow}</span>
                    <h3 id={labelId}>{transformation.title}</h3>
                </div>
                <p>{transformation.description}</p>
                <span id={descriptionId} className="sr-only">Before image: {transformation.before.alt}. After image: {transformation.after.alt}.</span>
            </div>
        </div>
    );
}
