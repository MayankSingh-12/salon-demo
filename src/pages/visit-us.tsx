import { AppointmentForm } from "../components/appointment-form";
import { LocationCard, MapPanel } from "../components/location";
import { Arrow, SectionLabel, useBooking } from "../components/site-shell";
import { primaryLocation, type SalonLocation } from "../content/site";

export default function VisitUsPage({ location = primaryLocation }: { location?: SalonLocation }) {
    const { openBooking } = useBooking();
    return (
        <>
            <section className="visit-page-hero" aria-labelledby="visit-page-title"><div className="visit-page-image" aria-hidden="true"><img src="images/aurelle-salon-interior-new-delhi.webp" alt="" fetchPriority="high" /></div><div className="visit-page-hero-copy"><SectionLabel number="01">Visit Aurelle</SectionLabel><h1 id="visit-page-title">A calm space,<br /><em>made for your time.</em></h1><p>Step into a warm, considered studio experience for hair, beauty and bridal appointments.</p><div><a className="button button-light" href={location.directionsUrl} target="_blank" rel="noreferrer">Get directions <Arrow /></a><button className="text-link text-link-light" onClick={() => openBooking()}>Book appointment <Arrow direction="right" /></button></div></div></section>
            <section className="visit-page-details section-pad" aria-labelledby="visit-details-title"><div className="visit-page-details-copy"><SectionLabel number="02">The studio</SectionLabel><h2 id="visit-details-title">A little time<br /><em>to be looked after.</em></h2><p>Designed as a single, focused salon concept in South Delhi. The architecture is ready for future locations without pretending there are branches that do not exist.</p><LocationCard location={location} action={false} /></div><MapPanel location={location} /></section>
            <section className="visit-page-booking section-pad" id="appointment" aria-labelledby="visit-booking-title"><div><SectionLabel number="03">Book your time</SectionLabel><h2 id="visit-booking-title">Your appointment,<br /><em>thoughtfully planned.</em></h2></div><AppointmentForm /></section>
        </>
    );
}
