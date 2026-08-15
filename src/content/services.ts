export type Service = {
    id: string;
    title: string;
    summary: string;
    bookingLabel: string;
    startingFrom?: string;
};

export type ServiceGroup = {
    title: string;
    eyebrow: string;
    services: Service[];
};

export const hairServiceGroups: ServiceGroup[] = [
    {
        title: "Haircut & Styling",
        eyebrow: "Cut & style",
        services: [
            { id: "precision-haircut", title: "Precision Haircut", summary: "A shape designed around your texture, face and lifestyle.", bookingLabel: "Precision Haircut" },
            { id: "signature-styling", title: "Signature Styling", summary: "Polished styling with ease, movement and staying power.", bookingLabel: "Haircut & Styling" },
        ],
    },
    {
        title: "Colour & Dimension",
        eyebrow: "Colour",
        services: [
            { id: "hair-colour", title: "Hair Colour", summary: "A tonal direction tailored to your base and maintenance preference.", bookingLabel: "Hair Colour" },
            { id: "highlights", title: "Highlights", summary: "Placed brightness for lift, movement and a natural grow-out.", bookingLabel: "Highlights" },
            { id: "balayage", title: "Balayage", summary: "Hand-painted dimension that feels softly lit, never striped.", bookingLabel: "Balayage" },
            { id: "root-touch-up", title: "Root Touch-Up", summary: "Thoughtful root maintenance between complete colour appointments.", bookingLabel: "Root Touch-Up" },
            { id: "gloss-toner", title: "Gloss / Toner", summary: "Tone refinement and shine restoration for fresh-looking colour.", bookingLabel: "Gloss / Toner" },
        ],
    },
    {
        title: "Care & Repair",
        eyebrow: "Rituals",
        services: [
            { id: "hair-spa", title: "Hair Spa", summary: "A restorative ritual for softness, balance and a visibly healthier finish.", bookingLabel: "Hair Spa" },
            { id: "repair-treatments", title: "Repair Treatments", summary: "Targeted care to strengthen stressed lengths and restore resilience.", bookingLabel: "Repair Treatments" },
            { id: "scalp-care", title: "Scalp Care", summary: "A tailored reset for scalp comfort and healthier growth conditions.", bookingLabel: "Scalp Care" },
            { id: "keratin-smoothening", title: "Keratin / Smoothening", summary: "Smoothing services discussed after an honest hair-health consultation.", bookingLabel: "Keratin / Smoothening" },
        ],
    },
];

export const beautyServiceGroups: ServiceGroup[] = [
    {
        title: "Makeup",
        eyebrow: "Beauty edit",
        services: [
            { id: "party-makeup", title: "Party Makeup", summary: "Fresh, polished makeup for an evening that calls for a little more.", bookingLabel: "Party Makeup" },
            { id: "engagement-makeup", title: "Engagement Makeup", summary: "A camera-aware look designed around your celebration and styling.", bookingLabel: "Engagement Makeup" },
            { id: "occasion-makeup", title: "Occasion Makeup", summary: "Personal, wearable artistry for every important invitation.", bookingLabel: "Occasion Makeup" },
        ],
    },
    {
        title: "Beauty Rituals",
        eyebrow: "Care",
        services: [
            { id: "facial", title: "Facial", summary: "A treatment-led moment of skin care and restoration.", bookingLabel: "Facial" },
            { id: "manicure", title: "Manicure", summary: "Quietly precise hand and nail care.", bookingLabel: "Manicure" },
            { id: "pedicure", title: "Pedicure", summary: "A restorative foot ritual with refined finishing.", bookingLabel: "Pedicure" },
        ],
    },
];

export const bridalServices = [
    "Bridal Makeup",
    "Bridal Hair",
    "Draping",
    "Trial Consultation",
    "Engagement Makeup",
    "Mehendi / Haldi Makeup",
    "Cocktail Makeup",
    "Family / Guest Makeup",
];

export const bookingServices = [...hairServiceGroups, ...beautyServiceGroups]
    .flatMap((group) => group.services.map((service) => service.bookingLabel))
    .concat(bridalServices)
    .filter((value, index, array) => array.indexOf(value) === index);
