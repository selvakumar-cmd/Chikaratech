import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppConcierge from "./components/WhatsAppConcierge";
import HomePage from "./pages/HomePage";
import CoursePage from "./pages/CoursePage";
import TrainerPage from "./pages/TrainerPage";
import ServicesPage from "./pages/ServicesPage";
import WhyJapanPage from "./pages/WhyJapanPage";
import ContactPage from "./pages/ContactPage";
import LocalSchoolPage from "./pages/LocalSchoolPage";

export function AppShell() {
  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#061024] text-[#FAF4E8]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/course" element={<CoursePage />} />
            <Route path="/trainer" element={<TrainerPage />} />
            <Route path="/why-japan" element={<WhyJapanPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route
              path="/japanese-school-medavakkam"
              element={<LocalSchoolPage areaSlug="medavakkam" />}
            />
            <Route
              path="/japanese-school-guindy"
              element={<LocalSchoolPage areaSlug="guindy" />}
            />
            <Route
              path="/japanese-school-pallikaranai"
              element={<LocalSchoolPage areaSlug="pallikaranai" />}
            />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppConcierge />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell />
    </BrowserRouter>
  );
}
