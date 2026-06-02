"use client"

import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Avatar className="mb-6 size-24">
        <AvatarFallback className="text-2xl">G</AvatarFallback>
      </Avatar>
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
        Hi, I'm Grace
      </h1>
      <p className="mt-4 max-w-md text-lg text-muted-foreground">
        Software Engineer building full-stack applications with modern
        technologies.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="#projects" className={cn(buttonVariants({ variant: "default" }), "px-6 py-3 text-sm")}>
          View Projects
        </Link>
        <Link href="#contact" className={cn(buttonVariants({ variant: "outline" }), "px-6 py-3 text-sm")}>
          Contact Me
        </Link>
        <a
          href="/resume.pdf"
          target="_blank"
          className={cn(buttonVariants({ variant: "outline" }), "px-6 py-3 text-sm")}
        >
          Resume
        </a>
      </div>
    </section>
  )
}
