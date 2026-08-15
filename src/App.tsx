import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { SiteShell } from "./components/site-shell";
import { PageMeta } from "./components/page-meta";
import { locations } from "./content/site";
import { pageMetadata } from "./content/metadata";
import AboutPage from "./pages/about";
import BridalPage from "./pages/bridal";
import ContactPage from "./pages/contact";
import GalleryPage from "./pages/gallery";
import HomePage from "./pages/home";
import ServicesPage from "./pages/services";
import VisitUsPage from "./pages/visit-us";
import "./styles/site-pages.css";

function RouteMetadata() {
    const location = useLocation();
    const metadata = pageMetadata[location.pathname] ?? pageMetadata["/visit-us"];
    return <PageMeta metadata={metadata} />;
}

function LocationPage() {
    const { slug } = useParams();
    const location = locations.find((item) => item.slug === slug);
    return location ? <VisitUsPage location={location} /> : <Navigate to="/visit-us" replace />;
}

export default function App() {
    return (
        <SiteShell>
            <RouteMetadata />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/bridal" element={<BridalPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/visit-us" element={<VisitUsPage />} />
                <Route path="/locations/:slug" element={<LocationPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </SiteShell>
    );
}
