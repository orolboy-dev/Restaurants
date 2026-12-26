import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import { CartProvider } from "./context/CartContext";
import Layout from "./components/Layout";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import MenuSection from "./components/MenuSection";
import PopularDishes from "./components/PopularDishes";
import ChefsSection from "./components/ChefsSection";
import ReservationSection from "./components/ReservationSection";
import GallerySection from "./components/GallerySection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";

function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <MenuSection />
    </>
  );
}

function KitchenBookingPage() {
  return (
    <>
      <PopularDishes />
      <ChefsSection />
      <ReservationSection />
    </>
  );
}

function GalleryContactPage() {
  return (
    <>
      <GallerySection />
      <TestimonialsSection />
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
                <Route index element={<HomePage />} />
                <Route path="kitchen" element={<KitchenBookingPage />} />
                <Route path="contact" element={<GalleryContactPage />} />
                <Route path="about" element={<Navigate to="/" replace />} />
                <Route path="menu" element={<Navigate to="/" replace />} />
                <Route path="popular" element={<Navigate to="/kitchen" replace />} />
                <Route path="chefs" element={<Navigate to="/kitchen" replace />} />
                <Route path="reservation" element={<Navigate to="/kitchen" replace />} />
                <Route path="gallery" element={<Navigate to="/contact" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}