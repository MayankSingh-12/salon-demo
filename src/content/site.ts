export type SalonLocation = {
    id: string;
    slug: string;
    name: string;
    address: string[];
    phoneDisplay: string;
    phoneHref: string;
    whatsappHref: string;
    email: string;
    hours: { days: string; time: string }[];
    directionsUrl: string;
    mapEmbedUrl: string;
};

export const locations: SalonLocation[] = [
    {
        id: "south-delhi",
        slug: "south-delhi",
        name: "Aurelle South Delhi",
        address: ["South Delhi", "New Delhi, India"],
        phoneDisplay: "+91 11 0000 0000",
        phoneHref: "tel:+911100000000",
        whatsappHref: "https://wa.me/?text=Hello%20Aurelle%2C%20I%27d%20like%20to%20enquire%20about%20an%20appointment.",
        email: "hello@aurellebeauty.example",
        hours: [
            { days: "Tuesday — Sunday", time: "10:00 AM — 7:30 PM" },
            { days: "Monday", time: "Closed" },
        ],
        directionsUrl: "https://www.google.com/maps/search/?api=1&query=South+Delhi%2C+New+Delhi",
        mapEmbedUrl: "https://www.google.com/maps?q=South+Delhi%2C+New+Delhi&z=13&output=embed",
    },
];

export const primaryLocation = locations[0];

export const primaryNavigation = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "Bridal", to: "/bridal" },
    { label: "Gallery", to: "/gallery" },
    { label: "About", to: "/about" },
    { label: "Visit Us", to: "/visit-us" },
] as const;

export const footerDisclosure = "Aurelle is a fictional portfolio concept. Visual assets are used for demonstration purposes.";
