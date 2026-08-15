import { Route, Routes } from "react-router-dom";
import { SiteShell } from "./components/site-shell";
import AboutPage from "./pages/about";
import BridalPage from "./pages/bridal";
import ContactPage from "./pages/contact";
import HomePage from "./pages/home";
import ServicesPage from "./pages/services";

export default function App() {
    return (
        <SiteShell>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/bridal" element={<BridalPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
            </Routes>
        </SiteShell>
    );
}
