import { Outlet, useLocation } from "react-router";
import { Header } from "./Header.tsx";
import { Footer } from "./Footer.tsx";
import { WhatsAppButton } from "./WhatsAppButton.tsx";
import { useLanguage } from "../context/LanguageContext.tsx";
import { useState, useEffect, Suspense } from "react";
import { LoadingFallback } from "./LoadingFallback.tsx";

export function Layout() {
  const { language } = useLanguage();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  // Check if current page is Home (has hero section)
  const isHeroPage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate padding based on page type
  // For hero page, no padding (content starts from top)
  // For other pages, padding for header
  const mainPaddingTop = isHeroPage ? "0px" : "80px";
  
  return (
    <div dir={language === "ar" ? "rtl" : "ltr"} className="min-h-screen flex flex-col bg-gray-50">
      <Header isScrolled={isScrolled} isHeroPage={isHeroPage} />
      <main
        className={`flex-1 transition-all duration-300 ${isHeroPage ? "" : "bg-gray-50"}`}
        style={{ paddingTop: mainPaddingTop }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}