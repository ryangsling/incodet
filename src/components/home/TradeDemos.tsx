import { ArrowUpRight } from "lucide-react";
import { tradeDemos } from "@/content/tradeDemos";
import { Accent } from "@/components/site/Accent";
import { Reveal } from "@/components/site/primitives";

export function TradeDemos() {
  return (
    <section
      aria-labelledby="trade-demos-title"
      className="bg-bg-soft pt-[72px] pb-[72px] md:pt-[104px] md:pb-[104px]"
    >
      <div className="container-site">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="type-small font-semibold tracking-wider text-muted-foreground uppercase">
            Live demos
          </span>
          <h2 id="trade-demos-title" className="type-h2 mt-2">
            Try our four <Accent>trade demos</Accent>
          </h2>
          <p className="mt-4 type-body text-muted-foreground">
            Test the live booking website and AI voice calling agent for Septic, Plumbing, Roofing,
            and HVAC.
          </p>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {tradeDemos.map((demo, i) => (
            <Reveal as="li" key={demo.id} delay={i * 60}>
              <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-background shadow-soft">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-dark">
                  <img
                    src={demo.image}
                    alt={demo.imageAlt}
                    width={1408}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-center"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-ink shadow-xs">
                    Demo
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="type-small font-semibold tracking-wider text-muted-foreground uppercase">
                    {demo.trade}
                  </p>
                  <h3 className="mt-1 text-[19px] leading-snug font-semibold tracking-tight text-ink">
                    {demo.business}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-muted-foreground">
                    Agent: {demo.agent}
                  </p>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-body">
                    {demo.description}
                  </p>
                  <a
                    href={demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${demo.trade} demo: ${demo.business}, agent ${demo.agent} (opens in a new tab)`}
                    className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[14px] font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    Open {demo.trade} demo
                    <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
