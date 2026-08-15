export type GalleryCategory = "Bridal" | "Hair" | "Colour" | "Occasion" | "Studio";

export type GalleryItem = {
    id: string;
    src: string;
    alt: string;
    title: string;
    category: GalleryCategory;
    className: string;
};

export const galleryItems: GalleryItem[] = [
    { id: "bride", src: "images/indian-bride-feature.webp", alt: "Indian bride in ivory and deep red with finished makeup and hair", title: "The bridal portrait", category: "Bridal", className: "gallery-portrait" },
    { id: "makeup", src: "images/indian-bridal-makeup.webp", alt: "Indian bridal makeup application in warm natural light", title: "Bridal artistry", category: "Bridal", className: "gallery-landscape" },
    { id: "hair", src: "images/indian-bridal-hair.webp", alt: "Indian bridal bun with jasmine gajra and red dupatta", title: "Hair & draping", category: "Bridal", className: "gallery-portrait" },
    { id: "details", src: "images/indian-bridal-details.webp", alt: "Mehndi hands with jewellery and jasmine", title: "Finishing details", category: "Bridal", className: "gallery-landscape" },
    { id: "cut", src: "images/womens-haircut.webp", alt: "Layered haircut for an Indian woman", title: "Precision cut", category: "Hair", className: "gallery-portrait" },
    { id: "colour", src: "images/aurelle-dimensional-hair-colour.webp", alt: "Dimensional hair colour service in a premium salon", title: "Dimensional colour", category: "Colour", className: "gallery-landscape" },
    { id: "finish", src: "images/womens-hair-colour.webp", alt: "Glossy waves on long dark hair", title: "Polished finish", category: "Hair", className: "gallery-portrait" },
    { id: "spa", src: "images/aurelle-womens-hair-spa.webp", alt: "Hair spa treatment in a calm premium salon", title: "Hair ritual", category: "Hair", className: "gallery-portrait" },
    { id: "occasion", src: "images/aurelle-indian-occasion-makeup.webp", alt: "Elegant occasion makeup for an Indian celebration", title: "Occasion beauty", category: "Occasion", className: "gallery-portrait" },
    { id: "studio", src: "images/aurelle-salon-interior-new-delhi.webp", alt: "Premium salon interior with arched mirrors", title: "The studio", category: "Studio", className: "gallery-wide" },
];
