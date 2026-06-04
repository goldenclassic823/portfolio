import Link from "next/link"
import SectionReveal from "@/components/section-reveal"
import { Button } from "@/components/ui/button"
import { experiences } from "@/data/experience"
import { ArrowLeft, ArrowRight, Briefcase } from "lucide-react"
import { cn } from "@/lib/utils"

export const metadata = {
  title: "Experience | Grace",
  description: "Professional experience of Grace — Software Engineer specializing in full-stack development.",
}

export default function ExperiencePage() {
  return (
    <div className="pt-16">
      <section className="px-6 py-32">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>

          <div className="mb-14 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Experience
            </p>
            <h1 className="text-4xl font-bold sm:text-5xl">
              Where I&apos;ve{" "}
              <span className="gradient-text">worked</span>
            </h1>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              My professional journey building full-stack applications across
              different teams and industries.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-[19px] top-2 h-[calc(100%-40px)] w-px bg-border md:left-1/2 md:-translate-x-px" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <SectionReveal key={exp.id} delay={index * 100}>
                  <div
                    className={cn(
                      "relative pl-14 md:w-1/2 md:pl-0",
                      index % 2 === 0
                        ? "md:pr-12 md:text-right"
                        : "md:ml-auto md:pl-12"
                    )}
                  >
                    <div
                      className={cn(
                        "absolute left-[11px] top-1 flex size-[17px] items-center justify-center rounded-full border-2 border-primary bg-background md:left-auto",
                        index % 2 === 0 ? "md:right-[-8.5px]" : "md:left-[-8.5px]"
                      )}
                    >
                      <div className="size-1.5 rounded-full gradient-bg" />
                    </div>

                    <div className="group rounded-xl border border-border/50 bg-card p-6 transition-all hover:border-primary/20 hover:shadow-md">
                      <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
                        <Briefcase className="size-3" />
                        <span>{exp.period}</span>
                      </div>
                      <h3 className="font-semibold">{exp.title}</h3>
                      <p className="text-sm text-primary">{exp.company}</p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {exp.description}
                      </p>
                      <ul className={cn(
                        "mt-3 space-y-1",
                        index % 2 === 0 ? "md:text-left" : ""
                      )}>
                        {exp.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs text-muted-foreground"
                          >
                            <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary/60" />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className={cn(
                        "mt-4",
                        index % 2 === 0 ? "md:text-left" : ""
                      )}>
                        <Link href={`/experience/${exp.id}`}>
                          <Button variant="ghost" size="sm" className="gap-1.5 p-0 hover:bg-transparent hover:text-primary">
                            View breakdown
                            <ArrowRight className="size-3.5" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

