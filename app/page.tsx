"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HomeHero } from "@/components/home/home-hero";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { poojaServices, storeCategories, grahaRemedies } from "@/lib/content";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const poojaCategories = [
  {
    title: "Wellbeing & Renewal",
    subtitle: "Prayerful support for a healthier rhythm",
    image: "/images/health-heal.webp",
    link: "/health-healing",
  },
  {
    title: "Prosperity & New Beginnings",
    subtitle: "Invite steadiness, opportunity and growth",
    image: "/images/wealth.png",
    link: "/wealth-prosperity",
  },
  {
    title: "Learning & Purpose",
    subtitle: "Clarity for study, work and ambition",
    image: "/images/career.png",
    link: "/career-education-success",
  },
  {
    title: "Love & Family Harmony",
    subtitle: "Nurture trust, connection and togetherness",
    image: "/images/love.webp",
    link: "/love-marriage-relationships",
  },
  {
    title: "Protection & Peace",
    subtitle: "A grounded ritual for courage and calm",
    image: "/images/protection.jpg",
    link: "/protection-from-negativity",
  },
  {
    title: "Festivals & Milestones",
    subtitle: "Mark the moments your family remembers",
    image: "/images/festival.webp",
    link: "/festivals-occasions",
  },
  {
    title: "Stillness & Devotion",
    subtitle: "Create a little more room for prayer",
    image: "/images/peace.webp",
    link: "/peace-growth",
  },
];

const poojaServicesCategories = [
  {
    title: "Deity Ceremonies",
    description:
      "Offer focused prayers to Shiva, Ganesha, Lakshmi, Durga, Hanuman, Saraswati and the deities closest to your family.",
    image: "/images/categories/god&goddesspooja.jpg",
    href: "/pooja-services/god-goddess-poojas",
  },
  {
    title: "Festival Worship",
    description:
      "Keep Diwali, Navratri, Ganesh Chaturthi, Janmashtami and other festive days close through a guided Vedic observance.",
    image: "/images/categories/festivalpooja.jpg",
    href: "/pooja-services/festival-poojas",
  },
  {
    title: "Life Chapter Ceremonies",
    description:
      "Welcome a new home, name a child, celebrate a birthday or honour a marriage with rituals shaped around your occasion.",
    image: "/images/categories/occassionpooja.jpg",
    href: "/pooja-services/special-occasion-poojas",
  },
  {
    title: "Shiva Abhishekam",
    description:
      "Join a reverent Rudrabhishek or Maha Mrityunjaya jaap for a moment of clarity, surrender and renewed strength.",
    image: "/images/categories/rudrabhishek.jpg",
    href: "/pooja-services/rudrabhishek-poojas",
  },
  {
    title: "Sacred Temple Traditions",
    description:
      "Request revered deity and temple rituals such as Baglamukhi, Kamakhya Devi, Mahakal, Jagannath and Maa Vaishno Devi worship.",
    image: "/images/categories/sacred-pooja.jpg",
    href: "/pooja-services/special-sacred-poojas",
  },
  {
    title: "Temple Offerings",
    description:
      "Send your sankalp for an Abhishekam, Archana, Homam or special seva performed by experienced temple priests.",
    image: "/images/categories/temple.jpg",
    href: "/temple-poojas",
  },
  {
    title: "Vedic Astrology Guidance",
    description:
      "Explore your birth chart, timing and practical remedies through a calm, personal conversation with an experienced astrologer.",
    image: "/images/categories/astrology.jpg",
    href: "/astrology",
  },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <>
      <HomeHero />

      {/* Highlights */}
{/* 1. SACRED OFFERINGS CAROUSEL / GRID */}
<section className="relative overflow-hidden bg-background py-16 sm:py-24">
  {/* Ambient Background Glows */}
  <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-amber-500/10 via-orange-500/5 to-transparent blur-3xl" />
  <div className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-amber-500/5 blur-3xl" />

  <div className="mx-auto max-w-8xl px-6 md:px-8">
    {/* Section Header */}
    <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2.5">
          <span className="h-px w-8 bg-amber-500/60" />
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-600 dark:text-amber-400">
            Sacred Offerings
          </p>
        </div>

        <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Start with what matters to you
        </h2>
      </div>

      <p className="max-w-md font-serif text-base italic leading-relaxed text-muted-foreground/90">
        A thoughtful way to discover sacred ceremonies, personalized guidance,
        and authentic spiritual support for your home and family.
      </p>
    </div>

    {/* Cards */}
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7">
      {poojaCategories.map((item) => (
        <Link
          key={item.title}
          href={item.link}
          className="group relative flex w-full min-w-0 flex-col items-center rounded-[32px] border border-amber-500/20 bg-card/80 p-5 shadow-xl shadow-amber-950/5 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-amber-500/50 hover:bg-card hover:shadow-2xl hover:shadow-amber-500/15"
        >
          {/* Inner Ring Border */}
          <div className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-inset ring-amber-500/10 transition-all duration-500 group-hover:ring-amber-500/30" />

          {/* Circular Image Frame */}
          <div className="relative mb-4 aspect-square w-full max-w-[150px] shrink-0 rounded-full border-2 border-amber-500/30 bg-amber-500/5 p-2 shadow-inner transition-all duration-500 group-hover:border-amber-500/60 group-hover:shadow-amber-500/20">
            <div className="relative h-full w-full overflow-hidden rounded-full ring-1 ring-amber-500/20">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
            </div>
          </div>

          {/* Text Content */}
          <div className="flex min-h-[48px] w-full items-center justify-center text-center">
            <h3 className="font-serif text-lg font-semibold leading-snug tracking-wide text-foreground transition-colors duration-300 group-hover:text-amber-600 dark:group-hover:text-amber-400">
              {item.title}
            </h3>
          </div>
        </Link>
      ))}
    </div>
    {/* Explore All Poojas */}
    <div className="mt-8 flex justify-center">
      <Link
        href="/allpoojas"
        className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:opacity-90 hover:shadow-lg"
      >
        Explore All Poojas
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  </div>
</section>


{/* 2. SHRAVAN RUDRABHISHEK BANNER */}
<section className="mx-auto my-12 max-w-7xl px-4 sm:px-6 lg:px-8">
  <div className="group relative min-h-[380px] overflow-hidden rounded-[36px] border border-amber-500/40 bg-background shadow-[0_0_50px_-12px_rgba(245,158,11,0.25)] transition-all duration-500 hover:border-amber-400/70 hover:shadow-[0_0_60px_-10px_rgba(245,158,11,0.4)]">
    
    {/* Divine Background Video */}
    <video
      autoPlay
      muted
      loop
      playsInline
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
    >
      <source src="/images/rudrabhishek.mp4" type="video/mp4" />
    </video>

    {/* Gradient Overlays */}
    <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-amber-950/40" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-amber-500/10" />

    {/* Background Glows */}
    <div className="pointer-events-none absolute -left-12 -top-12 h-96 w-96 rounded-full bg-amber-500/30 blur-[90px] transition-all duration-700 group-hover:bg-amber-400/40" />

    {/* Inner Sacred Frame */}
    <div className="pointer-events-none absolute inset-4 rounded-[28px] border border-amber-400/30 shadow-[inset_0_0_20px_rgba(251,191,36,0.15)] transition-all duration-500 group-hover:border-amber-300/60" />

    {/* Content Container */}
    <div className="relative z-10 flex min-h-[380px] items-center px-8 py-12 sm:px-14 md:px-20">
      <div className="flex w-full flex-col justify-between gap-8 lg:flex-row lg:items-center">
        
        {/* Sacred Text Block */}
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/40 bg-black/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300 backdrop-blur-md shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <Image
              src="/images/om.png"
              alt="Om"
              width={18}
              height={18}
              className="object-contain drop-shadow-[0_0_6px_rgba(251,191,36,0.8)]"
            />
            <span className="drop-shadow-[0_0_4px_rgba(251,191,36,0.5)]">Shravan Special</span>
          </div>

          <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Book your{" "}
            <span className="font-serif italic text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]">
              Sacred Rudrabhishek
            </span>
          </h2>

          <p className="max-w-xl font-serif text-base font-light leading-relaxed text-amber-100/90 sm:text-lg">
            Celebrate the holy month of Shravan with authentic Vedic rituals performed by experienced priests. Receive personalized sankalp prashad and divine blessings.
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-4 shrink-0 lg:flex-col lg:items-end">
          <button
            onClick={() => router.push("/booking")}
            className="rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 px-9 py-4 text-base font-semibold text-amber-950 shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_35px_rgba(245,158,11,0.7)] active:scale-95"
          >
            Book your Rudrabhishek
          </button>

          <button
            onClick={() => router.push("/pooja-services")}
            className="rounded-full border border-amber-400/40 bg-black/40 px-9 py-4 text-base font-medium text-amber-100 backdrop-blur-md transition-all duration-300 hover:border-amber-400/70 hover:bg-amber-500/10 active:scale-95"
          >
            View Services
          </button>
        </div>

      </div>
    </div>
    
  </div>
</section>


{/* 3. POOJA SERVICES CATEGORIES GRID */}
<section className="relative overflow-hidden border-b border-primary/15 bg-background py-20 sm:py-28">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">
    <SectionHeading
      eyebrow="Explore Categories"
      title="Choose a ceremony that feels personal"
      description="Explore rituals for milestones, wellbeing, devotion and new beginnings — each arranged with practical details and priest-led care."
    />

    {/* 3-Column Grid with Taller Images */}
    <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {poojaServicesCategories.map((category) => (
        <Link
          key={category.title}
          href={category.href}
          className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-amber-500/20 bg-card/70 p-4 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-amber-500/40 hover:bg-card hover:shadow-2xl hover:shadow-amber-500/10"
        >
          {/* Inner Frame Ring */}
          <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-amber-500/10 transition-colors duration-500 group-hover:ring-amber-500/30" />

          {/* Taller Frame Image (h-64 sm:h-72) */}
          <div className="relative h-64 w-full overflow-hidden rounded-[20px] sm:h-72">
            <Image
              src={category.image}
              alt={category.title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 drop-shadow-sm">
                Sacred Ritual
              </span>
              <h3 className="font-serif text-3xl font-medium tracking-wide text-white drop-shadow-md">
                {category.title}
              </h3>
            </div>
          </div>

          {/* Card Body Content */}
          <div className="flex flex-1 flex-col justify-between p-5 pt-4">
            <p className="line-clamp-2 text-base font-light leading-relaxed text-muted-foreground">
              {category.description}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-amber-500/15 pt-4 text-sm font-medium text-amber-600 transition-colors duration-300 group-hover:text-amber-500 dark:text-amber-400">
              <span className="font-serif text-lg tracking-wider">Explore Category</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      ))}
    </div>
    {/* Explore All Poojas Button */}
    <div className="mt-14 flex justify-center">
      <Link
        href="/allpoojas"
        className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:opacity-90 hover:shadow-xl"
      >
        Explore All Poojas
        <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  </div>
</section>


{/* 4. VEDIC ASTROLOGY SECTION */}
<section className="relative overflow-hidden bg-background py-20 sm:py-28">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      
      {/* Left Column (7 Columns) */}
      <div className="lg:col-span-7">
        <SectionHeading
          eyebrow="Vedic Astrology"
          title="Let your chart add perspective"
          align="left"
          description="A birth chart can offer a thoughtful lens on timing, relationships, and personal direction. Our consultations turn ancient frameworks into clear, grounded conversations."
        />

        {/* Highlight Banner */}
        <div className="mt-6 flex items-center gap-3.5 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 backdrop-blur-sm">
          <span className="flex h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]" />
          <p className="text-sm font-light text-muted-foreground">
            Personalized consultations with certified Vedic astrologers.
          </p>
        </div>

        {/* Graha Remedies Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {grahaRemedies.map((g) => (
            <div
              key={g.planet}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-amber-500/20 bg-card/70 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:bg-card hover:shadow-lg hover:shadow-amber-500/10"
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-amber-500/10 transition-colors group-hover:ring-amber-500/30" />
              
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Graha
                </span>
                <p className="mt-1 font-serif text-base font-semibold text-foreground transition-colors group-hover:text-amber-500">
                  {g.planet}
                </p>
              </div>

              <p className="mt-3 text-xs sm:text-sm font-light leading-relaxed text-muted-foreground">
                {g.theme}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-10">
          <Button
            render={<Link href="/astrology" />}
            size="lg"
            className="rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 px-9 py-5 text-base font-semibold text-amber-950 shadow-lg shadow-amber-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-amber-500/35 active:scale-95"
          >
            Explore Astrology
            <ArrowRight className="ml-2.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>

      {/* Right Column (5 Columns): Larger Wheel Container */}
      <div className="relative flex items-center justify-center lg:col-span-5">
        <div className="relative flex aspect-square w-full max-w-[420px] sm:max-w-[480px] items-center justify-center p-6">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-500/25 via-amber-400/10 to-transparent blur-3xl" />
          <div className="absolute inset-0 rounded-full border border-dashed border-amber-500/30" />
          <div className="absolute inset-5 rounded-full border border-amber-500/20" />

          {/* Rotating Wheel */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear",
            }}
            className="relative h-full w-full"
          >
            <Image
              src="/images/chakra2.png"
              alt="Vedic astrology zodiac wheel"
              fill
              className="object-contain drop-shadow-[0_0_35px_rgba(245,158,11,0.35)]"
            />
          </motion.div>
        </div>
      </div>

    </div>
  </div>
</section>


{/* 5. SACRED STORE GRID */}
<section className="relative overflow-hidden border-y border-amber-500/20 bg-background py-20 sm:py-28">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">
    <SectionHeading 
      eyebrow="Sacred Store" 
      title="Curated for Your Worship" 
      description="Authentic puja samagri, blessed idols, and spiritual essentials crafted to elevate your daily rituals."
    />

    {/* Refined Card Grid with Taller Frame */}
    <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {storeCategories.map((c) => (
        <Link
          key={c.title}
          href="/store"
          className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-amber-500/20 bg-card/70 p-4 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-amber-400/50 hover:bg-card hover:shadow-2xl hover:shadow-amber-500/10"
        >
          {/* Framed Image Container */}
          <div className="relative h-64 w-full overflow-hidden rounded-[20px]">
            <Image
              src={c.image || "/placeholder.svg"}
              alt={c.title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

            {/* Item Count Pill Badge */}
            <div className="absolute top-3.5 right-3.5 z-10">
              <span className="rounded-full border border-amber-400/30 bg-black/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-md shadow-sm">
                {c.count}
              </span>
            </div>

            {/* Title On Image */}
            <div className="absolute bottom-4 left-4 right-4 z-10">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-white drop-shadow-md transition-colors duration-300 group-hover:text-amber-300">
                {c.title}
              </h3>
            </div>
          </div>

          {/* Bottom Card Body */}
          <div className="flex flex-1 flex-col justify-between p-4 pt-4">
            <p className="line-clamp-2 text-sm font-light leading-relaxed text-muted-foreground">
              {c.description}
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-amber-500/15 pt-4 text-sm font-medium text-amber-600 transition-colors duration-300 group-hover:text-amber-500 dark:text-amber-400">
              <span className="font-serif text-lg tracking-wider">Explore Collection</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-600 transition-all duration-300 group-hover:border-amber-400/50 group-hover:bg-amber-500/20 group-hover:text-amber-400">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </div>
</section>


{/* 6. BOTTOM CTA BANNER */}
<section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
  <div className="group relative overflow-hidden rounded-[36px] border border-amber-500/30 bg-background shadow-[0_0_50px_-12px_rgba(245,158,11,0.25)] transition-all duration-500 hover:border-amber-400/60 hover:shadow-[0_0_60px_-10px_rgba(245,158,11,0.35)]">
    
    <Image
      src="/images/home-cta-banner.jpg"
      alt="Sacred atmosphere background"
      fill
      priority
      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
    />

    <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

    <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-20 lg:px-20">
      <div className="flex flex-col items-center text-center">
        
        <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/40 bg-black/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300 backdrop-blur-md shadow-[0_0_15px_rgba(245,158,11,0.2)]">
          <Image
            src="/images/om.png"
            alt="Om"
            width={18}
            height={18}
            className="object-contain drop-shadow-[0_0_6px_rgba(251,191,36,0.8)]"
          />
          <span className="drop-shadow-[0_0_4px_rgba(251,191,36,0.5)]">Begin Your Journey</span>
        </div>

        <h2 className="mt-6 max-w-3xl font-serif text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          Make your next moment{" "}
          <span className="font-serif italic text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]">
            meaningful
          </span>
        </h2>

        <p className="mt-5 max-w-2xl font-serif text-base font-light leading-relaxed text-amber-100/90 sm:text-lg">
          Whether you seek a pooja, an astrological reading, or spiritual guidance, our priests are here to help you every step of the way with authentic rituals and care.
        </p>

        <div className="mt-10 flex items-center justify-center">
          <Button
            render={<Link href="/contact" />}
            size="lg"
            className="rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 px-10 py-4 text-base font-semibold text-amber-950 shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_35px_rgba(245,158,11,0.65)] active:scale-95"
          >
            Get in Touch
            <ArrowRight className="ml-2.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>

      </div>
    </div>
  </div>
</section>
    </>
  );
}
