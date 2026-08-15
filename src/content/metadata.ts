export type PageMetadata = { title: string; description: string };

export const pageMetadata: Record<string, PageMetadata> = {
    "/": {
        title: "Aurelle | Beauty, made personal.",
        description: "A fictional premium New Delhi salon concept for personal hair, beauty and bridal artistry.",
    },
    "/services": {
        title: "Services | Aurelle",
        description: "A considered menu of hair, beauty and bridal services from the Aurelle salon concept.",
    },
    "/bridal": {
        title: "Bridal | Aurelle",
        description: "A personal bridal beauty edit: makeup, hair, draping, trials and wedding-day artistry.",
    },
    "/gallery": {
        title: "Our Work | Aurelle",
        description: "Explore Aurelle's editorial portfolio of bridal, hair, colour, occasion and studio imagery.",
    },
    "/about": {
        title: "About Aurelle | The Studio",
        description: "Learn about the calm, consultation-led philosophy behind the Aurelle studio concept.",
    },
    "/visit-us": {
        title: "Visit Us | Aurelle",
        description: "Plan a visit to the Aurelle South Delhi salon concept and book a personal appointment.",
    },
    "/contact": {
        title: "Contact Aurelle",
        description: "Contact the Aurelle salon concept for hair, beauty, bridal and appointment enquiries.",
    },
};
