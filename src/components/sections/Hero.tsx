import { CTAButton } from "../CTAButton";
import { ArtCarousel } from "../ArtCarousel";
import { HeroArtGrid } from "../HeroArtGrid";
import { GALLERY_IMAGES, GALLERY_IMAGES_ROW2, HERO_BADGES } from "@/lib/constants";
import { IconCheck } from "../Icons";

function HeroMockup({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="animate-float">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/mockup-hero.png"
          alt="Mega Pack Deluxe — Colección Premium Criativarts"
          width={720}
          height={550}
          className="w-full max-w-[400px] object-contain sm:max-w-[420px] lg:max-w-[580px] xl:max-w-[680px]"
        />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-graphite/30 via-luxury-black to-luxury-black" />
      <div className="absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-luxury-gold/5 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-luxury-gold/3 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-16 lg:px-12 lg:pb-16 lg:pt-20">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* Text */}
          <div className="flex w-full flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-luxury-gold/30 bg-luxury-gold/5 px-4 py-2">
              <svg
                className="h-3.5 w-3.5 shrink-0 text-luxury-gold"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M12 2L2 9l10 13L22 9 12 2z" />
              </svg>
              <span className="text-xs font-medium tracking-wide text-luxury-gold/60">
                Has Recibido una{" "}
                <span className="gold-gradient-text font-semibold">
                  Oferta Exclusiva
                </span>
              </span>
            </div>

            <h1 className="font-display text-5xl font-light leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
              Mega Pack{" "}
              <span className="gold-gradient-text font-medium italic">Deluxe</span>
            </h1>

            <p className="mt-4 font-display text-xl font-light italic text-luxury-silver md:text-2xl">
              Una colección premium exclusiva para quienes adquirieron el Mega Pack.
            </p>

            <div className="gold-line my-8 w-24 lg:mx-0" />

            {/* Mockup — mobile only */}
            <HeroMockup className="mb-8 w-full lg:hidden" />

            <p className="max-w-md text-sm font-light leading-relaxed text-white/70 md:text-base lg:text-lg">
              Tu acceso al Mega Pack 4.0 ya está en camino a tu correo electrónico.
              Pero antes, tenemos una oferta exclusiva para ti: una colección premium
              creada únicamente para clientes del Mega Pack, con diseños inéditos que
              no encontrarás en ningún otro lugar de Internet.
            </p>

            {/* Carousels — mobile only */}
            <div className="relative -mx-6 my-8 w-[calc(100%+3rem)] space-y-4 lg:hidden">
              <ArtCarousel images={GALLERY_IMAGES} direction="left" />
              <ArtCarousel
                images={GALLERY_IMAGES_ROW2}
                direction="right"
                imageBasePath="/images/row2"
              />
            </div>
          </div>

          {/* Mockup — desktop */}
          <div className="hidden w-full flex-1 lg:flex lg:items-center lg:justify-center">
            <HeroMockup />
          </div>
        </div>

        {/* Grid — desktop only, full width */}
        <HeroArtGrid />

        <div className="mt-10 flex flex-col items-center">
          <CTAButton
            size="large"
            className="lg:px-14 lg:py-6 lg:text-lg lg:tracking-[0.22em]"
          >
            Agregar a Mi Pedido
          </CTAButton>

          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 text-left sm:grid-cols-2 lg:justify-items-center lg:gap-x-12 lg:gap-y-4 lg:text-center">
            {HERO_BADGES.map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-2 text-sm text-white/60 lg:justify-center lg:text-base"
              >
                <IconCheck className="h-4 w-4 shrink-0 text-luxury-gold lg:h-5 lg:w-5" />
                {badge}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
