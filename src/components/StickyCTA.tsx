"use client";

import { useEffect, useState } from "react";
import { CTAButton } from "./CTAButton";

export function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 md:bottom-6 md:left-auto md:right-6 md:w-auto ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-full opacity-0 md:translate-y-4"
      }`}
    >
      <div className="border-t border-luxury-gold/20 bg-luxury-black/90 px-4 py-3 backdrop-blur-xl md:rounded-full md:border md:px-2 md:py-2 md:shadow-luxury">
        <CTAButton className="w-full md:w-auto md:px-6 md:py-3 md:text-xs">
          Agregar a Mi Pedido
        </CTAButton>
      </div>
    </div>
  );
}
