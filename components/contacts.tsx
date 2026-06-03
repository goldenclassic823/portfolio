"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { Mail, Send, MapPin, Clock } from "lucide-react"

const socialLinks = [
  {
    label: "Email",
    href: "mailto:gracechogwu@gmail.com",
    icon: Mail,
    description: "gracechogwu@gmail.com",
  },
  {
    label: "GitHub",
    href: "https://github.com/goldenclassic823",
    icon: GithubIcon,
    description: "@goldenclassic823",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gracechogwu-undefined-87a986279",
    icon: LinkedinIcon,
    description: "Grace Chogwu",
  },
]

const details = [
  { icon: MapPin, text: "Remote / Open to relocate" },
  { icon: Clock, text: "Available for freelance" },
]

export default function Contacts() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [formState, setFormState] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailto = `mailto:gracechogwu@gmail.com?subject=Portfolio Contact from ${formState.name}&body=${encodeURIComponent(formState.message)}\n\nFrom: ${formState.email}`
    window.location.href = mailto
    setSubmitted(true)
    setFormState({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="px-6 py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Contact
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Let&apos;s{" "}
            <span className="gradient-text">connect</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            Have a question, project idea, or just want to say hi? I&apos;d love
            to hear from you.
          </p>
        </div>

        <div className={cn(
          "grid gap-8 md:grid-cols-5",
          visible && "animate-fade-up"
        )}>
          <div className="space-y-6 md:col-span-2">
            <div className="rounded-xl border border-border/50 bg-card p-6">
              <h3 className="mb-4 font-semibold">Contact Info</h3>
              <div className="space-y-3">
                {details.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Icon className="size-4 shrink-0 text-primary" />
                    {text}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {socialLinks.map(({ label, href, icon: Icon, description }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-xl border border-border/50 bg-card p-4 transition-all hover:border-primary/20 hover:shadow-md"
                >
                  <div className="flex size-10 items-center justify-center rounded-full gradient-bg text-white shrink-0 transition-transform group-hover:scale-110">
                    <Icon className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{label}</p>
                    <p className="text-xs text-muted-foreground">{description}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="rounded-xl border border-border/50 bg-card p-6">
              <h3 className="mb-4 font-semibold">Send a Message</h3>
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex size-14 items-center justify-center rounded-full gradient-bg">
                    <Send className="size-6 text-white" />
                  </div>
                  <p className="font-semibold">Message Sent!</p>
                  <p className="text-sm text-muted-foreground">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-ring focus:ring-1 focus:ring-ring"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-ring focus:ring-1 focus:ring-ring"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-ring focus:ring-1 focus:ring-ring"
                      placeholder="Your message..."
                    />
                  </div>
                  <Button type="submit" className="w-full gap-2">
                    <Send className="size-4" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
