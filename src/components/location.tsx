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
    return <div className={`map-panel ${className}`} role="img" aria-label={`Stylised map for ${location.name}`}><span className="map-panel-area">South Delhi</span><span className="map-panel-road map-panel-road-one" /><span className="map-panel-road map-panel-road-two" /><span className="map-panel-road map-panel-road-three" /><span className="map-panel-pin"><i>A</i><b>Aurelle</b></span><a href={location.directionsUrl} target="_blank" rel="noreferrer">Get directions <Arrow /></a></div>;
}
