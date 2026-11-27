import Image from "next/image";
import { Blocks, Link2, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { accentStyles } from "@/lib/accents";

const pillars = [
  {
    title: "Build",
    description:
      "Professional websites, branding, and technology that give your business a strong digital foundation.",
    icon: Blocks,
    accent: "coral" as const,
  },
  {
    title: "Grow",
    description:
      "SEO and digital marketing that improve visibility and help you reach more customers.",
    icon: TrendingUp,
    accent: "teal" as const,
  },
  {
    title: "Connect",
    description:
      "Engaging content and digital experiences that build meaningful relationships with your audience.",
    icon: Link2,
    accent: "orange" as const,
  },
];

export function Intro() {
  return (
    <section className="section-pad relative overflow-hidden bg-paper">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <AnimatedSection>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-5 font-display text-h2 font-semibold text-forest">
              We make digital work for <span className="italic text-coral-ink">your</span> business.
            </h2>
            <div className="relative mt-7 aspect-[5/2] overflow-hidden rounded-card border border-ink/12 bg-paper-deep shadow-card">
              <Image
                src="/hero/about-hero.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-forest-deep/5 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
                <span className="text-label font-semibold uppercase tracking-[0.1em] text-paper/90">
                  Namilani Digital
                </span>
                <span className="text-label font-semibold uppercase tracking-[0.1em] text-paper/80">
                  Build. Grow. Connect.
                </span>
              </div>
            </div>
            <div className="mt-6">
              <Button href="/about" variant="outline" size="md" arrow>
                Discover Namilani Digital
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <p className="max-w-xl font-display text-h3 font-medium italic text-forest">
              Having a digital presence is just the beginning.
            </p>

            <div className="mt-6 space-y-4 text-lead text-foreground-muted">
              <p>
                Your website needs to communicate your value, your brand needs to stand out, and
                your marketing needs to reach the right people.
              </p>
              <p>
                At Namilani Digital, we bring these elements together to help businesses build
                credibility, improve visibility, and create meaningful connections with their
                customers.
              </p>
              <p>
                Whether you&apos;re launching a new business or taking an established brand to the
                next level, we&apos;re here to help you make the most of the digital world.
              </p>
            </div>

            <div className="mt-10 grid gap-0 border-t border-ink/12 sm:grid-cols-3">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                const styles = accentStyles[pillar.accent];
                return (
                  <div
                    key={pillar.title}
                    className="border-b border-ink/12 py-5 sm:border-b-0 sm:border-r sm:px-5 sm:py-6 sm:last:border-r-0 sm:first:pl-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Icon className={`size-4 ${styles.text}`} strokeWidth={1.8} aria-hidden="true" />
                      <span className="text-label font-medium tracking-[0.12em] text-foreground-muted/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-3 font-display text-lg font-semibold tracking-[-0.01em] text-forest">
                      {pillar.title}
                    </p>
                    <p className="mt-1.5 text-body-sm text-foreground-muted">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
