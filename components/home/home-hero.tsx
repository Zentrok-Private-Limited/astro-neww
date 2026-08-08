"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    image: "/images/slide1.png",
    title: "Make space for prayer, wherever you are",
    subtitle:
      "Arrange a live Hindu ceremony with trusted priests, clear guidance, and the warmth of your own home at the center of it all.",
    label: "Live Online Ceremonies",
  },
  {
    image: "/images/slide2.png",
    title: "Be part of a temple ritual from anywhere",
    subtitle:
      "Send your sankalp to a sacred temple and join the offering live, with regular updates shared back to your family.",
    label: "Temple Offerings",
  },
  {
    image: "/images/slide3.png",
    title: "Read the signs with a calmer mind",
    subtitle:
      "Explore your birth chart, relationship insights, and practical graha remedies through thoughtful Vedic consultations.",
    label: "Vedic Astrology",
  },
  {
    image: "/images/slide4.png",
    title: "A quieter beginning through Rudrabhishek",
    subtitle:
      "Join a Shiva abhishekam led by experienced priests and receive a simple, guided experience for your home.",
    label: "Sacred Rituals",
  },
]

export function HomeHero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [])

  const go = (direction: number) => {
    setIndex((prev) => (prev + direction + slides.length) % slides.length)
  }

  const slide = slides[index]

  return (
    <section className="relative h-[85vh] min-h-[600px] max-h-[850px] w-full overflow-hidden bg-black">
      {/* Full-width Background Slide Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 h-full w-full"
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={index === 0}
            className="object-cover object-center"
          />

          {/* Cinematic Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent lg:w-3/4" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
        </motion.div>
      </AnimatePresence>

      {/* Hero Content Container */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        
        {/* Top Eyebrow */}
        <div className="pt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/90">
                {slide.label}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Main Heading & Actions */}
        <div className="my-auto max-w-2xl space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h1 className="font-serif text-4xl font-normal tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.08]">
                {slide.title}
              </h1>

              <p className="max-w-xl font-serif text-base font-light leading-relaxed text-zinc-200/90 sm:text-lg">
                {slide.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-white px-8 py-6 text-sm font-semibold text-black shadow-lg transition-all duration-300 hover:bg-amber-400 hover:text-black"
            >
              <Link href="/booking" className="flex items-center gap-2">
                <span>Begin your booking</span>
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Link
              href="/pooja-services"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-black/30 px-8 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-black/50"
            >
              Explore services
            </Link>
          </div>
        </div>

        {/* Bottom Controls Bar */}
        <div className="flex items-center justify-between border-t border-white/15 pt-6">
          
          {/* Progress Indicators */}
          <div className="flex items-center gap-6">
            <span className="font-mono text-xs tracking-widest text-white/70">
              0{index + 1} / 0{slides.length}
            </span>

            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === index ? "w-10 bg-white" : "w-3 bg-white/30 hover:bg-white/60"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Previous / Next Arrow Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              className="flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-all hover:border-white hover:bg-white hover:text-black active:scale-95"
              aria-label="Previous slide"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-all hover:border-white hover:bg-white hover:text-black active:scale-95"
              aria-label="Next slide"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  )
}