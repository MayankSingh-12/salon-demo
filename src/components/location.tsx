import { Link } from "react-router-dom";
import type { SalonLocation } from "../content/site";
import { Arrow } from "./site-shell";

export function LocationCard({ location, action = true }: { location: SalonLocation; action?: boolean }) {
    return (
        <article className="location-card">
            <span className="micro-label">Studio location</span>
            <h3>{location.name}</h3>
            <address>{location.address.map((line) => <span key={line}>{line}</span>)}</address>
            <dl><div><dt>Hours</dt><dd>{location.hours[0].days}<br />{location.hours[0].time}</dd></div><div><dt>Phone</dt><dd><a href={location.phoneHref}>{location.phoneDisplay}</a></dd></div></dl>
            {action && <Link className="text-link" to={`/locations/${location.slug}`}>Location details <Arrow direction="right" /></Link>}
        </article>
    );
}

export function MapPanel({ location, className = "" }: { location: SalonLocation; className?: string }) {
    return (
        <div className={`map-panel ${className}`}>
            <iframe
                className="map-panel-embed"
                title={`Interactive map of the ${location.address.join(", ")} concept studio area`}
                src={location.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-panel-wash" aria-hidden="true" />
            <span className="map-panel-area" aria-hidden="true">South Delhi</span>
            <span className="map-panel-pin" aria-hidden="true"><i><span>A</span></i><b>Aurelle</b></span>
            <span className="map-panel-note">Concept studio area</span>
            <a href={location.directionsUrl} target="_blank" rel="noreferrer">Get directions <Arrow /></a>
        </div>
    );
}
