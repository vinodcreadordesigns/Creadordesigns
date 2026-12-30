import { useEffect, useRef, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import useLenis from "./hooks/useLenis";
import Preloader from "./components/Preloader";
import RouteLoader from "./components/RouteLoader";
import Navbar from "./components/Navbar";
import AiAssistant from "./components/AiAssistant";
import ContactPopup from "./components/ContactPopup";
import CookiesPopup from "./components/CookiesPopup";

import Home from "./pages/Home";
import AboutPage from "./pages/About";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import ProjectsPage from "./pages/Projects";
import PricingPage from "./pages/Pricing";
import BuildPlanPage from "./pages/BuildPlanPage";
import ContactPage from "./pages/Contact";
import GalleryPage from "./pages/Gallery";
import ServicesPage from "./pages/Services";
import ProposalPage from "./pages/ProposalPage";
import LogoBranding from "./pages/serviceDetails/LogoBranding";
import PackagingDesign from "./pages/serviceDetails/PackagingDesign";
import WebsiteDevelopment from "./pages/serviceDetails/WebsiteDevelopment";
import DigitalMarketing from "./pages/serviceDetails/DigitalMarketing";
import CompanyProfile from "./pages/serviceDetails/CompanyProfile";
import MarketingMaterials from "./pages/serviceDetails/MarketingMaterials";
import Footer from "./sections/Footer";

export default function App() {
  useLenis();
  const location = useLocation();

  const [loading, setLoading] = useState(true); // initial preloader
  const [contactOpen, setContactOpen] = useState(false);
  const [cookiesOpen, setCookiesOpen] = useState(false);

  // RouteLoader sirf tab mount hoga jab user pehli baar kisi dusre page par jaye.
  // Isse site khulte hi Preloader ke baad RouteLoader dobara nahi chalega.
  const firstPath = useRef(location.pathname);
  const [navigated, setNavigated] = useState(false);
  useEffect(() => {
    if (location.pathname !== firstPath.current) setNavigated(true);
  }, [location.pathname]);

  const openContact = () => setContactOpen(true);

  const maybeShowCookies = () => {
    const cookieChoice = localStorage.getItem("cd_cookie_choice");
    if (!cookieChoice) setTimeout(() => setCookiesOpen(true), 300);
  };

  // Preloader ka curtain poora hatne ke baad chalega
  const onPreloaderDone = () => {
    setLoading(false);
    const seenContact = sessionStorage.getItem("cd_contact_seen");
    if (!seenContact) {
      setTimeout(() => {
        setContactOpen(true);
        sessionStorage.setItem("cd_contact_seen", "1");
      }, 400);
    } else {
      maybeShowCookies();
    }
  };

  const closeContact = () => {
    setContactOpen(false);
    maybeShowCookies();
  };

  const handleCookie = (choice) => {
    localStorage.setItem("cd_cookie_choice", choice);
    setCookiesOpen(false);
  };

  return (
    <>
      {/* Preloader site ke upar cover hai. AnimatePresence ki zarurat nahi,
          kyunki exit ab Preloader ke andar CSS se hota hai */}
      {loading && <Preloader onDone={onPreloaderDone} />}

      {/* RouteLoader: preloader ke time aur pehli load par nahi dikhega */}
      {!loading && navigated && <RouteLoader />}

      {/* Site HAMESHA render: curtain uthte hi seedha ready site dikhegi */}
      <Navbar onContact={openContact} />

      <main id="main">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home onContact={openContact} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/Gallery" element={<GalleryPage />} />
          <Route path="/pricing" element={<PricingPage onContact={openContact} />} />
          <Route path="/build-plan" element={<BuildPlanPage onContact={openContact} />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Services */}
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/proposal" element={<ProposalPage />} />
          <Route path="/services/logo-branding" element={<LogoBranding />} />
          <Route path="/services/packaging-design" element={<PackagingDesign />} />
          <Route path="/services/website-development" element={<WebsiteDevelopment />} />
          <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
          <Route path="/services/company-profile" element={<CompanyProfile />} />
          <Route path="/services/marketing-materials" element={<MarketingMaterials />} />
        </Routes>
      </main>

      <Footer />

      <AiAssistant />
      <ContactPopup open={contactOpen} onClose={closeContact} />
      <CookiesPopup
        open={cookiesOpen}
        onAccept={() => handleCookie("accepted")}
        onDecline={() => handleCookie("declined")}
      />
    </>
  );
}