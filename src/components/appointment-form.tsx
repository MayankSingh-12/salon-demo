import { useEffect, useRef, useState, type FormEvent } from "react";
import { bookingServices, bridalServices } from "../content/services";
import { primaryLocation } from "../content/site";

type FormMode = "appointment" | "bridal";

type AppointmentFormProps = {
    initialService?: string;
    mode?: FormMode;
    onComplete?: () => void;
    compact?: boolean;
};

const functions = ["Engagement", "Mehendi", "Haldi", "Wedding", "Cocktail", "Reception"];

export function AppointmentForm({ initialService = "", mode = "appointment", onComplete, compact = false }: AppointmentFormProps) {
    const [sent, setSent] = useState(false);
    const [service, setService] = useState(initialService);
    const successRef = useRef<HTMLDivElement>(null);
    const isBridal = mode === "bridal";

    useEffect(() => {
        if (sent) successRef.current?.focus();
    }, [sent]);

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSent(true);
        onComplete?.();
    };

    if (sent) {
        return <div ref={successRef} className="form-success" role="status" tabIndex={-1}><span className="success-mark">A</span><h3>{isBridal ? "Your bridal enquiry is noted." : "Your appointment enquiry is noted."}</h3><p>This is a portfolio demo, so nothing has been sent or stored.</p></div>;
    }

    return (
        <form className={`appointment-form${compact ? " appointment-form-compact" : ""}`} onSubmit={submit}>
            <label><span>Name</span><input name="name" autoComplete="name" required placeholder="Your name" /></label>
            <label><span>Mobile / WhatsApp</span><input name="mobile" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+() -]{7,}" title="Enter at least 7 digits, with an optional country code." required placeholder="Your mobile number" /></label>
            {isBridal ? (
                <>
                    <label><span>Wedding date</span><input name="wedding-date" type="date" required /></label>
                    <label><span>Venue / city</span><input name="venue" required placeholder="Venue or city" /></label>
                    <fieldset className="form-fieldset form-fieldset-wide"><legend>Functions</legend><div className="form-check-grid">{functions.map((item) => <label key={item}><input type="checkbox" name="functions" value={item} /><span>{item}</span></label>)}</div></fieldset>
                    <fieldset className="form-fieldset form-fieldset-wide"><legend>Services interested in</legend><div className="form-check-grid">{bridalServices.slice(0, 7).map((item) => <label key={item}><input type="checkbox" name="bridal-services" value={item} /><span>{item}</span></label>)}</div></fieldset>
                </>
            ) : (
                <>
                    <label><span>Select service</span><select name="service" value={service} onChange={(event) => setService(event.target.value)} required><option value="" disabled>Select a service</option>{bookingServices.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
                    <label><span>Preferred date</span><input name="preferred-date" type="date" /></label>
                    <label><span>Preferred time</span><select name="preferred-time" defaultValue=""><option value="">Choose a time</option><option>Morning · 10:00 AM — 12:30 PM</option><option>Afternoon · 1:00 PM — 4:00 PM</option><option>Evening · 4:30 PM — 7:00 PM</option></select></label>
                    <label><span>Preferred location</span><select name="location" defaultValue={primaryLocation.id}><option value={primaryLocation.id}>{primaryLocation.name}</option></select></label>
                </>
            )}
            <label className="form-field-wide"><span>Email <i>(optional)</i></span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
            <label className="form-field-wide"><span>Notes <i>(optional)</i></span><textarea name="notes" rows={4} placeholder={isBridal ? "Tell us about your outfits, references or anything else that matters to you." : "Tell us what you are planning or any preferences you have."} /></label>
            <div className="form-field-wide form-submit"><button className="button button-dark button-full" type="submit">{isBridal ? "Send bridal enquiry" : "Complete appointment enquiry"} <span className="arrow" aria-hidden="true">↗</span></button><p>Portfolio demo only. No appointment or message will be sent.</p></div>
        </form>
    );
}
