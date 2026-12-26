import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import Layout from "./components/Layout";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ChefsSection from "./components/ChefsSection";
import ReservationSection from "./components/ReservationSection";
import PopularDishes from "./components/PopularDishes";
import MenuSection from "./components/MenuSection";
import GallerySection from "./components/GallerySection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";

function HomeView() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ChefsSection />
      <TestimonialsSection />
    </>
  );
}

function KitchenView() {
  return (
    <>
      <ReservationSection />
      <PopularDishes />
      <MenuSection />
    </>
  );
}

function ContactView() {
  return (
    <>
      <GallerySection />
      <ContactSection />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomeView />} />
                <Route path="/kitchen" element={<KitchenView />} />
                <Route path="/contact" element={<ContactView />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}