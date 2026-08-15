import { useId, useState, type CSSProperties } from "react";

export type Transformation = {
    title: string;
    eyebrow: string;
    description: string;
    before: { src: string; alt: string };
    after: { src: string; alt: string };
};

export function BeforeAfterSlider({ transformation }: { transformation: Transformation }) {
    const [position, setPosition] = useState(52);
    const labelId = useId();
    const sliderStyle = { "--reveal": `${position}%` } as CSSProperties;

    return (
        <div className="comparison" style={sliderStyle}>
            <div className="comparison-frame">
                <img className="comparison-before" src={transformation.before.src} alt={transformation.before.alt} loading="lazy" decoding="async" />
                <div className="comparison-after-wrap" aria-hidden="true">
                    <img className="comparison-after" src={transformation.after.src} alt="" loading="lazy" decoding="async" />
                </div>
                <span className="comparison-tag comparison-tag-before">Before</span>
                <span className="comparison-tag comparison-tag-after">After</span>
                <span className="comparison-line" aria-hidden="true"><i /></span>
                <input
                    className="comparison-range"
                    type="range"
                    min="8"
                    max="92"
                    value={position}
                    onChange={(event) => setPosition(Number(event.target.value))}
                    aria-labelledby={labelId}
                />
            </div>
            <div className="comparison-caption">
                <div>
                    <span className="micro-label">{transformation.eyebrow}</span>
                    <h3 id={labelId}>{transformation.title}</h3>
                </div>
                <p>{transformation.description}</p>
                <output aria-live="polite">Reveal {position}%</output>
            </div>
        </div>
    );
}
