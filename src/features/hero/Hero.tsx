import { Container } from "@/components/layout/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PROFILE_DATA } from "@/data/profile";
import { AvailabilityBadge } from "@/features/hero/AvailabilityBadge";
import { HeroCTA } from "@/features/hero/HeroCTA";

export function Hero() {
  const { hero } = PROFILE_DATA;

  return (
    <section id="home" className="py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-7">
            <AvailabilityBadge label={hero.availabilityBadge} />

            <p className="mb-3 font-mono text-xs font-medium tracking-widest uppercase text-[var(--accent-primary)]">
              {hero.eyebrow}
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {hero.headline}
            </h1>

            <p className="mt-4 text-xl font-semibold tracking-tight text-[var(--accent-primary)] sm:text-2xl">
              {hero.nameLine}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {hero.subtext}
            </p>

            <HeroCTA
              primaryLabel={hero.primaryCta}
              secondaryLabel={hero.secondaryCta}
              stackLine={hero.stackLine}
            />
          </MotionReveal>

          <MotionReveal delay={0.1} className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="portrait-float relative h-64 w-64 sm:h-80 sm:w-80">
              <div
                className="absolute -inset-4 rounded-full bg-[var(--accent-soft)] blur-2xl"
                aria-hidden="true"
              />
              <div
                className="portrait-orbit pointer-events-none absolute -inset-2.5 rounded-full"
                aria-hidden="true"
              />
              <div className="relative h-full w-full overflow-hidden rounded-full shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <img
                  src={hero.portrait}
                  alt={hero.portraitAlt}
                  className="h-full w-full object-cover object-[center_18%] transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
