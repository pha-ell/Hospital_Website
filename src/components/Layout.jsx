import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Keyboard actions stay instant; pointer actions can use gentle feedback.
    function useKeyboard(event) {
      if (event.key === "Tab" || event.key === "Enter" || event.key === " ") {
        document.documentElement.dataset.input = "keyboard";
      }
    }
    function usePointer() {
      document.documentElement.dataset.input = "pointer";
    }
    document.addEventListener("keydown", useKeyboard, true);
    document.addEventListener("pointerdown", usePointer, true);
    return () => {
      document.removeEventListener("keydown", useKeyboard, true);
      document.removeEventListener("pointerdown", usePointer, true);
      delete document.documentElement.dataset.input;
    };
  }, []);
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    // This observer only reveals sections; it never measures or sizes layout.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 },
    );
    document.querySelectorAll("[data-reveal]").forEach((section) => {
      section.classList.add("reveal-pending");
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
