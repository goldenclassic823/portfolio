"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useTheme } from "@/components/theme-provider"
import { Menu, X, FileText, Sun, Moon } from "lucide-react"

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar() {
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [headerHeight, setHeaderHeight] = useState(0)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight)
    }
    const onResize = () => {
      if (headerRef.current) setHeaderHeight(headerRef.current.offsetHeight)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      const scrollY = window.scrollY
      document.documentElement.style.overflow = "hidden"
      document.documentElement.style.position = "fixed"
      document.documentElement.style.top = `-${scrollY}px`
      document.documentElement.style.width = "100%"
    } else {
      const top = parseInt(document.documentElement.style.top || "0", 10) * -1
      document.documentElement.style.overflow = ""
      document.documentElement.style.position = ""
      document.documentElement.style.top = ""
      document.documentElement.style.width = ""
      if (top) window.scrollTo(0, top)
    }
    return () => {
      document.documentElement.style.overflow = ""
      document.documentElement.style.position = ""
      document.documentElement.style.top = ""
      document.documentElement.style.width = ""
    }
  }, [mobileOpen])

  function isActive(href: string) {
    return pathname === href
  }

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-background/80 backdrop-blur-xl shadow-lg shadow-black/5"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="relative text-xl font-bold tracking-tight"
          >
            <span className="gradient-text">Grace</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                scroll={true}
                className={cn(
                  "relative px-3 py-2 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute -bottom-px left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full gradient-bg" />
                )}
              </Link>
            ))}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="ml-1"
            >
              {theme === "dark" ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </Button>
            <Link
              href="/resume"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "ml-1 gap-1.5"
              )}
            >
              <FileText className="size-3.5" />
              Resume
            </Link>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          />
          <div
            className="fixed inset-x-0 z-40 flex flex-col gap-2 border-t border-border/40 bg-background/95 px-6 pb-8 pt-4 backdrop-blur-xl overflow-y-auto md:hidden"
            style={{ top: headerHeight, bottom: 0 }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                scroll={true}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/resume"
              scroll={true}
              onClick={() => setMobileOpen(false)}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "mt-2 gap-1.5"
              )}
            >
              <FileText className="size-3.5" />
              Resume
            </Link>
          </div>
        </>
      )}
    </>
  )
}
