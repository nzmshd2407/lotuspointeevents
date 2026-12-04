import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import PageTransition from "./PageTransition";
import Index from "@/pages/Index";
import VenuePage from "@/pages/VenuePage";
import PricingPage from "@/pages/PricingPage";
import AmenitiesPage from "@/pages/AmenitiesPage";
import GalleryPage from "@/pages/GalleryPage";
import EventsPage from "@/pages/EventsPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import TourPage from "@/pages/TourPage";
import QuotePage from "@/pages/QuotePage";
import ThankYouPage from "@/pages/ThankYouPage";
import PolicyPage from "@/pages/PolicyPage";
import NotFound from "@/pages/NotFound";

const wrap = (Component: React.ComponentType) => (
  <PageTransition><Component /></PageTransition>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={wrap(Index)} />
        <Route path="/venue" element={wrap(VenuePage)} />
        <Route path="/pricing" element={wrap(PricingPage)} />
        <Route path="/amenities" element={wrap(AmenitiesPage)} />
        <Route path="/gallery" element={wrap(GalleryPage)} />
        <Route path="/events" element={wrap(EventsPage)} />
        <Route path="/about" element={wrap(AboutPage)} />
        <Route path="/contact" element={wrap(ContactPage)} />
        <Route path="/tour" element={wrap(TourPage)} />
        <Route path="/quote" element={wrap(QuotePage)} />
        <Route path="/thank-you" element={wrap(ThankYouPage)} />
        <Route path="/:slug" element={wrap(PolicyPage)} />
        <Route path="*" element={wrap(NotFound)} />
      </Routes>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;
