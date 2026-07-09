import { AnimatedSection } from "../AnimatedSection";
import { CTAButton } from "../CTAButton";

export function FinalCTA() {
  return (
    <AnimatedSection>
      <section className="section-padding bg-gradient-to-b from-luxury-black via-luxury-graphite/40 to-luxury-black">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-4xl font-light leading-tight md:text-5xl lg:text-6xl">
            Eleva el Nivel de{" "}
            <span className="gold-gradient-text italic">Tus Productos</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-white/60 md:text-lg">
            Agrega ahora la colección más exclusiva de Criativarts y ofrece
            diseños premium que destacan por su calidad, elegancia y alto valor
            percibido.
          </p>

          <div className="mt-10">
            <CTAButton size="large">Sí, Quiero Agregar el Deluxe</CTAButton>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}
