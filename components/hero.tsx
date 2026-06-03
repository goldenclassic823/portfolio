"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { ArrowRight, Mail, ChevronDown } from "lucide-react"

const roles = [
  "Software Engineer",
  "Full-Stack Developer",
  "Problem Solver",
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 size-72 rounded-full bg-indigo-500/10 blur-3xl animate-mesh-shift" />
        <div className="absolute top-1/3 right-1/4 size-96 rounded-full bg-purple-500/10 blur-3xl animate-mesh-shift" style={{ animationDelay: "-4s" }} />
        <div className="absolute bottom-1/4 left-1/3 size-64 rounded-full bg-pink-500/10 blur-3xl animate-mesh-shift" style={{ animationDelay: "-8s" }} />
      </div>

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-[20%] size-4 rounded-full border-2 border-indigo-400/30 animate-float" />
        <div className="absolute right-[15%] top-[30%] size-3 rounded-full bg-purple-400/20 animate-float-delayed" />
        <div className="absolute left-[20%] bottom-[30%] size-5 rounded-full border-2 border-pink-400/20 animate-float-slow" />
        <div className="absolute right-[25%] bottom-[25%] size-3 rounded-full bg-indigo-400/20 animate-float-delayed" />
        <div className="absolute left-[45%] top-[60%] size-2 rounded-full bg-indigo-400/30 animate-float" />
        <div className="absolute right-[35%] top-[15%] size-4 rounded-full border-2 border-purple-400/20 animate-float-slow" />
      </div>

      <div className="flex flex-col items-center text-center animate-fade-in">
        <div className="mb-6 transition-transform duration-500 hover:scale-105">
          <Avatar className="size-28 ring-2 ring-primary/20 ring-offset-4 ring-offset-background transition-shadow hover:ring-primary/40">
            <AvatarFallback className="gradient-bg text-3xl font-bold text-white">
              G
            </AvatarFallback>
          </Avatar>
        </div>

        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Software Engineer
        </p>

        <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Hi, I&apos;m{" "}
          <span className="gradient-text">Grace</span>
        </h1>

        <p className="mb-2 h-8 text-lg text-muted-foreground">
          <span className="font-medium text-foreground">{roles[roleIndex]}</span>
          <span className="ml-1 animate-pulse">|</span>
        </p>

        <p className="mb-10 max-w-lg text-muted-foreground">
          Building full-stack applications with modern technologies.
          Focused on clean code, great UX, and scalable architecture.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link href="#projects">
            <Button size="lg" className="gap-2 shadow-lg shadow-primary/20">
              View Projects
              <ArrowRight className="size-4" />
            </Button>
          </Link>
          <Link href="#contact">
            <Button variant="outline" size="lg">
              Get in Touch
            </Button>
          </Link>
        </div>

        <div className="mt-12 flex items-center gap-4">
          <a
            href="https://github.com/goldenclassic823"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border p-2.5 text-muted-foreground transition-all hover:border-primary/30 hover:text-primary hover:bg-primary/5"
            aria-label="GitHub"
          >
            <GithubIcon className="size-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/gracechogwu-undefined-87a986279"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border p-2.5 text-muted-foreground transition-all hover:border-primary/30 hover:text-primary hover:bg-primary/5"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="size-5" />
          </a>
          <a
            href="mailto:gracechogwu@gmail.com"
            className="rounded-full border border-border p-2.5 text-muted-foreground transition-all hover:border-primary/30 hover:text-primary hover:bg-primary/5"
            aria-label="Email"
          >
            <Mail className="size-5" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 animate-bounce">
        <ChevronDown className="size-5 text-muted-foreground/50" />
      </div>
    </section>
  )
}
