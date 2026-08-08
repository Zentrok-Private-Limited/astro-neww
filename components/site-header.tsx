"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone, Sun, Sparkles } from "lucide-react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { company } from "@/lib/company"
import { mainNav } from "@/lib/navigation"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-500/20 bg-background/80 backdrop-blur-md transition-all">
      {/* Sacred Top Announcement Bar */}
      <div className="relative overflow-hidden border-b border-amber-500/20 bg-gradient-to-r from-amber-950/90 via-black/90 to-amber-950/90 px-4 py-2 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
        <div className="relative flex items-center justify-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-amber-200/90 sm:text-xs">
          <Sparkles className="size-3 shrink-0 text-amber-400 drop-shadow-[0_0_4px_rgba(251,191,36,0.8)]" />
          <span>Live ceremonies, temple offerings &amp; Vedic guidance — wherever you are</span>
          <Sparkles className="size-3 shrink-0 text-amber-400 drop-shadow-[0_0_4px_rgba(251,191,36,0.8)]" />
        </div>
      </div>

      {/* Main Header Container */}
      <div className="mx-auto flex max-w-8xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        
        {/* Brand / Logo */}
        <Link href="/" className="group flex min-w-0 items-center gap-3.5">
          <div className="relative flex size-11 shrink-0 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.15)] transition-all duration-300 group-hover:scale-105 group-hover:border-amber-400/60 group-hover:bg-amber-500/20 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]">
            <Sun className="size-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-amber-400/20" />
          </div>

          <div className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-xl font-semibold tracking-wide text-foreground transition-colors group-hover:text-amber-500 sm:text-2xl">
              {company.name}
            </span>
            <span className="mt-0.5 block text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-amber-600/90 dark:text-amber-400/90">
              Pooja, Astrology &amp; Guidance
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-amber-500/20 bg-card/60 p-1.5 backdrop-blur-md shadow-sm lg:flex" aria-label="Main navigation">
          {mainNav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-all duration-300",
                  active
                    ? "bg-amber-500/15 text-amber-600 shadow-sm border border-amber-500/30 dark:text-amber-300"
                    : "text-muted-foreground hover:bg-amber-500/10 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Phone Link */}
          <Link
            href="tel:+919876543210"
            className="hidden items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-600 transition-all duration-300 hover:border-amber-400/60 hover:bg-amber-500/15 dark:text-amber-300 xl:flex"
          >
            <Phone className="size-3.5 text-amber-500" aria-hidden="true" />
            <span>Talk to us</span>
          </Link>

          {/* Primary CTA */}
          <Button
            asChild
            size="sm"
            className="hidden rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 px-6 py-5 text-xs font-semibold uppercase tracking-wider text-amber-950 shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(245,158,11,0.45)] sm:inline-flex"
          >
            <Link href="/booking">Book a pooja</Link>
          </Button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/5 text-amber-600 transition-all duration-300 hover:border-amber-400/60 hover:bg-amber-500/15 dark:text-amber-300 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      {open && (
        <nav
          className="border-t border-amber-500/20 bg-background/95 px-4 py-5 backdrop-blur-xl lg:hidden animate-in slide-in-from-top-2"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-2">
            {mainNav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] transition-all duration-300",
                    active
                      ? "border-amber-500/40 bg-amber-500/15 text-amber-600 dark:text-amber-300 shadow-sm"
                      : "border-amber-500/10 text-muted-foreground hover:border-amber-500/30 hover:bg-amber-500/5 hover:text-foreground"
                  )}
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-amber-500/60">→</span>
                </Link>
              )
            })}

            <div className="mt-4 flex flex-col gap-2 pt-2 border-t border-amber-500/15">
              <Link
                href="tel:+919876543210"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/5 py-3 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-300"
              >
                <Phone className="size-4 text-amber-500" />
                <span>Talk to us</span>
              </Link>

              <Button
                asChild
                className="w-full rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 py-6 text-xs font-semibold uppercase tracking-wider text-amber-950 shadow-md"
              >
                <Link href="/booking" onClick={() => setOpen(false)}>Book a pooja</Link>
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}