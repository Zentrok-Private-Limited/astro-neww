import Image from "next/image"
import type { Metadata } from "next"
import { Check, Video } from "lucide-react"
import Link from "next/link";
import { PageHero } from "../../components/page-hero"
import { SectionHeading } from "../../components/section-heading"
import { EnquiryForm } from "../../components/enquiry-form"
import { poojaServices, otherPoojas } from "../../lib/content"
import { ArrowRight, Flame } from "lucide-react";
import { company } from "../../lib/company"

export const metadata: Metadata = {
  title: "Pooja Services",
  description: `Explore the pooja and homa services offered by ${company.name}, available online worldwide and in person.`,
}

const poojaServicesCategories = [
  {
    title: "God & Goddess Poojas",
    description:
      "Sacred rituals dedicated to Lord Shiva, Ganesha, Vishnu, Lakshmi, Durga, Hanuman, Saraswati, and other divine deities.",
    image: "/images/categories/god&goddesspooja.jpg",
    href: "/pooja-services/god-goddess-poojas",
  },
  {
    title: "Festival Poojas",
    description:
      "Celebrate Diwali, Navratri, Ganesh Chaturthi, Janmashtami, Holi, and other festivals with authentic Vedic rituals.",
    image: "/images/categories/festivalpooja.jpg",
    href: "/pooja-services/festival-poojas",
  },
  {
    title: "Special Occasion Poojas",
    description:
      "From weddings and housewarmings to naming ceremonies, birthdays, anniversaries, and other auspicious occasions.",
    image: "/images/categories/occassionpooja.jpg",
    href: "/pooja-services/special-occasion-poojas",
  },
  {
    title: "Rudrabhishek Pooja",
    description:
      "Experience the divine blessings of Lord Shiva through Rudrabhishek, Maha Mrityunjaya Jaap, and sacred Shiva rituals.",
    image: "/images/categories/rudrabhishek.jpg",
    href: "/pooja-services/rudrabhishek-poojas",
  },
  {
  title: "Special Sacred Poojas",
  description:
    "Experience revered temple and deity-specific rituals including Baglamukhi, Kamakhya Devi, Mahakal, Jagannath, and Maa Vaishno Devi Poojas, performed with authentic Vedic traditions and devotion.",
  image: "/images/categories/sacred-pooja.jpg",
  href: "/pooja-services/special-sacred-poojas",
},
  {
    title: "Temple Poojas",
    description:
      "Book temple rituals, Abhishekam, Archana, Homam, and special Sevas performed by experienced temple priests.",
    image: "/images/categories/temple.jpg",
    href: "/temple-poojas",
  },
  {
    title: "Astrology Consultation",
    description:
      "Receive expert Vedic astrology guidance, horoscope analysis, gemstone recommendations, and spiritual remedies.",
    image: "/images/categories/astrology.jpg",
    href: "/astrology",
  },
  
  
];

export default function poojaServicesPage() {
  return (
    <>
      <PageHero
        title="Ceremonies for every chapter"
        subtitle="From a home ceremony to a temple offering, find a priest-led experience that fits your family, schedule and tradition."
        crumbs={[{ label: "Home", href: "/" }, { label: "pooja Services" }]}
      />

      {/* pooja services */}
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
  </div>
</section>

      {/* Other poojas */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          eyebrow="And More"
          title="More ways to mark a moment"
          description="Ask us about additional samskaras and family observances; we will help shape the ceremony around your needs."
        />
        <ul className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2">
          {otherPoojas.map((p) => (
            <li
              key={p}
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3"
            >
              <span className="flex size-6 items-center justify-center rounded-full bg-accent/20 text-accent">
                <Check className="size-4" />
              </span>
              <span className="text-sm font-medium text-foreground">{p}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Enquiry */}
      <section className="bg-secondary/50">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <SectionHeading eyebrow="Enquire Now" title="Request a Ceremony" />
          <div className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  )
}
