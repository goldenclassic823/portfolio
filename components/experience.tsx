"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { experiences } from "@/data/experience"
import { Briefcase } from "lucide-react"

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="experience" className="bg-muted/50 px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Experience
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Where I&apos;ve{" "}
            <span className="gradient-text">worked</span>
          </h2>
        </div>

        <div className={cn("relative", visible && "animate-fade-up")}>
          <div className="absolute left-[19px] top-2 h-[calc(100%-40px)] w-px bg-border md:left-1/2 md:-translate-x-px" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={`${exp.company}-${exp.title}`}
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
