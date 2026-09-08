import { BookingForm } from "@/components/BookingForm";
import { CLINIC, DOCTOR } from "@/lib/booking";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Activity,
  BadgeCheck,
  BookOpen,
  Clock,
  HeartHandshake,
  HeartPulse,
  Languages,
  MapPin,
  PawPrint,
  Phone,
  Salad,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Video,
} from "lucide-react";

import doctorImg from "@/assets/doctor.jpg";

// Every displayed photo has its own unique source so no image is repeated on the page.
const heroVet = "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=85";
const whyComfort = "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=85";
const whyHolistic = "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=1000&q=85";
const whyPriority = "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=1000&q=85";
const healthPets = "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=1000&q=85";
const articleBone = "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1000&q=85";
const articleSigns = "https://images.unsplash.com/photo-1544568100-5d3f2a8a401c?auto=format&fit=crop&w=1000&q=85";
const articleRoutine = "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1000&q=85";
const articleSkin = "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=1000&q=85";
const articleNutrition = "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=1000&q=85";
const articlePreventive = "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1000&q=85";


const title = "PetCare — Online Vet Consultation";
const description =
  "Book an online veterinary consultation for dogs, cats, birds, rabbits and small pets. Fast priority connect, clear guidance and WhatsApp booking.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const services = [
  {
    icon: Video,
    title: "Online video consultation",
    text: "Talk face to face with a veterinary doctor from home — no travel and less stress for your pet.",
  },
  {
    icon: Syringe,
    title: "Vaccination & wellness",
    text: "Get practical guidance for vaccination, deworming, nutrition and routine preventive care.",
  },
  {
    icon: HeartPulse,
    title: "Skin, allergy & digestion",
    text: "Discuss itching, hair fall, vomiting, loose motion, low appetite and other common concerns.",
  },
  {
    icon: Salad,
    title: "Diet & nutrition",
    text: "Simple, age-appropriate feeding guidance for puppies, kittens, adult and senior pets.",
  },
];

const steps = [
  {
    n: "01",
    t: "Tell us about your pet",
    d: "Choose the pet type, add breed, age and tell us what is concerning you.",
  },
  {
    n: "02",
    t: "Add pet parent details",
    d: "Your name, city and WhatsApp number help us confirm the consultation.",
  },
  {
    n: "03",
    t: "Pick your time",
    d: "Choose priority connect within 5 minutes or an upcoming 15-minute slot.",
  },
  {
    n: "04",
    t: "Continue on WhatsApp",
    d: "Your filled details open in WhatsApp so you can confirm the appointment.",
  },
];

const concerns = [
  "Itching & hair fall",
  "Ticks & fleas",
  "Vomiting or loose motion",
  "Not eating properly",
  "Vaccination doubts",
  "Puppy & kitten care",
  "Ear or eye problems",
  "Wounds & limping",
];

const stats = [
  ["1K+", "consultations*", Activity],
  ["800+", "happy pet parents*", HeartHandshake],
  ["4.9/5", "care experience*", BadgeCheck],
  ["5 min", "priority connect", Clock],
];

const whyCards = [
  {
    title: "Expert veterinary guidance",
    text: "Experienced, pet-loving care focused on practical next steps and clear explanations.",
    image: whyPriority,
  },
  {
    title: "Comfort-first consultation",
    text: "Speak with a doctor from home without putting your pet through unnecessary travel.",
    image: whyComfort,
  },
  {
    title: "Holistic pet care",
    text: "From preventive care and nutrition to everyday skin, digestion and wellness questions.",
    image: whyHolistic,
  },
  {
    title: "Fast priority support",
    text: "Need to speak sooner? Select the priority option for a target connection within 5 minutes.",
    image: doctorImg,
  },
];

const articles = [
  {
    tag: "Pet Health & Care",
    title: "What to do if your dog eats a chicken bone",
    summary:
      "Learn what signs to watch for, what not to do at home and when a vet visit becomes urgent.",
    image: articleBone,
    read: "A swallowed bone can cause choking or digestive injury. Do not force vomiting unless a veterinarian specifically advises it. Watch for repeated vomiting, blood, pain, breathing difficulty, unusual tiredness or inability to pass stool and seek urgent veterinary help for concerning signs.",
  },
  {
    tag: "Everyday Wellness",
    title: "5 early signs your pet may not be feeling well",
    summary:
      "Small changes in appetite, energy, bathroom habits and behaviour can be useful clues.",
    image: articleSigns,
    read: "Keep an eye on changes that persist or appear together: reduced appetite, unusual hiding, changes in drinking, repeated vomiting or diarrhoea, breathing changes and sudden behaviour shifts. A short video or photo can also help a vet understand what you are seeing.",
  },
  {
    tag: "Dog & Cat Care",
    title: "How to make your pet's routine healthier",
    summary:
      "A simple checklist covering food, exercise, parasite prevention and regular health checks.",
    image: articleRoutine,
    read: "A healthy routine usually combines measured food, fresh water, age-appropriate exercise, parasite prevention, dental care, grooming and periodic veterinary check-ups. Senior pets and pets with chronic conditions may need a more personalised schedule.",
  },
  {
    tag: "Skin & Allergy",
    title: "When itching and hair fall need attention",
    summary: "Understand common triggers and why persistent scratching should not be ignored.",
    image: articleSkin,
    read: "Itching can have several causes including parasites, allergies, infections and skin irritation. Repeated scratching, redness, odour, sores or hair loss deserve a veterinary assessment rather than repeated home remedies.",
  },
  {
    tag: "Nutrition",
    title: "Simple nutrition tips for puppies and kittens",
    summary: "Age, size and growth stage matter when choosing portions and feeding frequency.",
    image: articleNutrition,
    read: "Growing pets have different nutritional needs from adults. Use a complete, age-appropriate diet, keep treats limited and make fresh water available. Ask your vet before making major diet changes or adding supplements.",
  },
  {
    tag: "Preventive Care",
    title: "Why regular check-ups matter even when pets look healthy",
    summary: "Preventive visits can catch subtle changes before they become bigger problems.",
    image: articlePreventive,
    read: "Pets often hide discomfort. Routine examinations let a vet check weight, dental health, skin, ears, heart and other basics while discussing vaccinations, parasite control and lifestyle changes.",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary shadow-soft">
              <PawPrint className="size-5 text-primary-foreground" />
            </span>
            <span className="font-display text-xl">{CLINIC.name}</span>
            <span className="hidden rounded-full bg-accent/25 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground sm:inline-flex">
              Pet care online
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-muted-foreground md:flex">
            <a href="#services" className="hover:text-primary">
              Services
            </a>
            <a href="#why" className="hover:text-primary">
              Why us
            </a>
            <a href="#articles" className="hover:text-primary">
              Pet guides
            </a>
            <a href="#doctor" className="hover:text-primary">
              Our doctor
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#book" className="btn-base btn-primary px-5 py-2.5 text-sm">Book a doctor</a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden border-b border-border bg-cream">
          <div className="absolute -right-28 -top-28 size-80 rounded-full bg-primary/8 blur-2xl" />
          <div className="absolute -bottom-40 left-1/3 size-96 rounded-full bg-accent/12 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:py-20">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-2 text-xs font-bold tracking-wide text-primary uppercase">
                <ShieldCheck className="size-4" /> Trusted-style online pet care
              </span>
              <h1 className="mt-5 max-w-3xl text-4xl leading-[1.04] sm:text-5xl lg:text-[4rem]">
                Better care for your pet,{" "}
                <span className="text-primary">from the comfort of home.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
                Get a focused online consultation with a veterinary doctor. Share what is happening,
                choose a live slot and get clear next steps without taking your pet to a clinic
                first.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#book" className="btn-base btn-primary">
                  Book a doctor
                </a>
                <a href="#articles" className="btn-base btn-ghost">
                  Free pet guides
                </a>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck className="size-4 text-primary" /> Qualified veterinary guidance
                </span>
                <span className="inline-flex items-center gap-2">
                  <Video className="size-4 text-primary" /> Online video consultation
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="size-4 text-primary" /> Priority option available
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] border border-white/60 shadow-card">
                <img
                  src={heroVet}
                  alt="Veterinary doctor caring for a dog"
                  width={1280}
                  height={1120}
                  className="h-[430px] w-full object-cover sm:h-[520px]"
                />
              </div>
              <div className="surface-card absolute -bottom-5 left-4 flex max-w-[290px] items-center gap-3 p-4 sm:left-7">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent/25">
                  <HeartPulse className="size-5 text-accent-foreground" />
                </span>
                <div className="text-sm">
                  <p className="font-bold">Care that starts with listening</p>
                  <p className="text-muted-foreground">Pet details + concern</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
            {stats.map(([value, label, Icon]) => {
              const StatIcon = Icon as typeof Activity;
              return (
                <div key={label as string} className="flex items-center gap-3 px-5 py-6 sm:px-6">
                  <span className="hidden size-10 items-center justify-center rounded-2xl bg-primary/10 sm:flex">
                    <StatIcon className="size-5 text-primary" />
                  </span>
                  <div>
                    <p className="font-display text-2xl text-primary">{value as string}</p>
                    <p className="text-xs font-semibold text-muted-foreground">{label as string}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-5 py-12 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-primary uppercase">
              What we help with
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Everyday veterinary care, made simpler</h2>
            <p className="mt-4 text-muted-foreground">
              A clean, friendly consultation experience for common pet health, wellness and
              nutrition questions.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="surface-card group p-6 transition duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <s.icon className="size-5 text-primary group-hover:text-primary-foreground" />
                </span>
                <h3 className="mt-5 text-lg">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="why" className="border-y border-border bg-cream">
          <div className="mx-auto max-w-6xl px-5 py-12 lg:py-16">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold tracking-widest text-primary uppercase">
                Why pet parents choose us
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl">Thoughtful care at every step</h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
                The convenience and peace of mind of having everything your pet needs in one place —
                from wellness and preventive care to clear guidance and priority support.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {whyCards.map((card, index) => (
                <article
                  key={card.title}
                  className="group overflow-hidden rounded-xl border border-border bg-card shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card"
                >
                  <div className="aspect-[1.35/1] overflow-hidden bg-muted">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-h-[205px] bg-primary px-5 py-5 text-primary-foreground">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-primary-foreground/85">
                      {index === 0
                        ? "24/7 Veterinary Care"
                        : index === 1
                          ? "Experienced Multi-Specialty Vets"
                          : index === 2
                            ? "Modern & Pet-Friendly Care"
                            : "Fast Priority Support"}
                    </p>
                    <h3 className="mt-3 text-lg text-primary-foreground">{card.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-primary-foreground/85">{card.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-sand">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
            <div className="overflow-hidden rounded-[2rem] shadow-card">
              <img
                src={healthPets}
                alt="Pets relaxing together at home"
                width={1200}
                height={800}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-bold tracking-widest text-primary uppercase">Pet health</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">Small changes can be important clues</h2>
              <p className="mt-4 text-muted-foreground">
                Pets cannot tell us where it hurts. Changes in appetite, energy, bathroom habits or
                behaviour are worth paying attention to — especially when they persist or appear
                together.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {concerns.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-sm font-medium">
                    <span className="flex size-6 items-center justify-center rounded-full bg-primary/10">
                      <PawPrint className="size-3.5 text-primary" />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="doctor" className="mx-auto max-w-6xl px-5 py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
            <div className="relative overflow-hidden rounded-[2rem] shadow-card">
              <img
                src={doctorImg}
                alt={`${DOCTOR.name}, veterinary doctor`}
                width={912}
                height={1104}
                loading="lazy"
                className="h-[560px] w-full object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/92 p-4 shadow-soft backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                    <BadgeCheck className="size-5 text-primary" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">Professional trial profile</p>
                    <p className="text-xs text-muted-foreground">
                      Replace with verified doctor details before launch
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold tracking-widest text-primary uppercase">
                Meet your online doctor
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl">{DOCTOR.name}</h2>
              <p className="mt-2 font-medium text-primary">{DOCTOR.qualification}</p>
              <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                A professional demo profile designed for the trial website: focused on preventive
                care, common dog and cat concerns, nutrition and clear pet-parent education.
              </p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  [Stethoscope, "Experience", DOCTOR.experience],
                  [MapPin, "Based in", DOCTOR.city],
                  [Languages, "Speaks", DOCTOR.languages],
                  [Video, "Consults", DOCTOR.mode],
                ].map(([Icon, label, value]) => {
                  const I = Icon as typeof MapPin;
                  return (
                    <div key={label as string} className="surface-card flex items-start gap-3 p-4">
                      <I className="mt-0.5 size-5 shrink-0 text-primary" />
                      <div className="text-sm">
                        <p className="text-muted-foreground">{label as string}</p>
                        <p className="font-semibold">{value as string}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-7">
                <p className="text-sm font-bold">Specialities</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DOCTOR.specialities.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-sm text-primary"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="articles" className="border-y border-border bg-background">
          <div className="mx-auto max-w-6xl px-5 py-12 lg:py-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-widest text-primary uppercase">
                  Free pet knowledge
                </p>
                <h2 className="mt-3 text-3xl sm:text-4xl">
                  Helpful guides for better pet parenting
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Short, practical articles you can read before deciding whether your pet needs a
                  consultation.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-2 text-xs font-bold text-primary">
                <BookOpen className="size-4" /> No signup required
              </div>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.title} article={article} />
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="bg-cream">
          <div className="mx-auto max-w-6xl px-5 py-12 lg:py-16">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-primary uppercase">
                Simple booking
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl">Book in four easy steps</h2>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <div key={s.n} className="surface-card p-6">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
                    {s.n}
                  </span>
                  <h3 className="mt-4 text-lg">{s.t}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="book" className="mx-auto max-w-6xl px-5 py-12 lg:py-16">
          <div className="mb-7 max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-primary uppercase">
              Book a doctor
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Get your pet seen today</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              Fill in the details below and choose a time. Slots refresh with the current Indian
              time, and your request opens directly in WhatsApp.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-accent/25 px-3 py-2 text-accent-foreground">🎁 First appointment FREE</span>
              <span className="rounded-full bg-primary/10 px-3 py-2 text-primary">Returning: ₹99 + ₹1 platform</span>
              <span className="rounded-full bg-primary/10 px-3 py-2 text-primary">Instant 5 min: +₹49</span>
            </div>
            <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800 shadow-sm">
              <span aria-hidden="true">💯</span>
              <span>100% refund if this is your first appointment through this mobile number</span>
            </div>
          </div>
          <BookingForm />
        </section>
      </main>

      <footer className="border-t border-border bg-sand text-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <PawPrint className="size-5" />
              <span className="font-display text-xl">{CLINIC.name}</span>
            </div>
            <p className="mt-3 text-sm opacity-75">
              Online veterinary consultation for dogs, cats, birds, rabbits and small pets.
            </p>
          </div>
          <div className="text-sm">
            <p className="font-semibold">Explore</p>
            <ul className="mt-3 space-y-2 opacity-75">
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#why">Why us</a>
              </li>
              <li>
                <a href="#articles">Pet guides</a>
              </li>
              <li>
                <a href="#book">Book a doctor</a>
              </li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-semibold">Talk to us</p>
            <a
              href={`https://wa.me/${CLINIC.whatsapp}`}
              className="mt-3 inline-flex items-center gap-2 opacity-90"
            >
              <Phone className="size-4" /> {CLINIC.phoneDisplay}
            </a>
            <p className="mt-3 inline-flex items-center gap-2 opacity-75">
              <MapPin className="size-4" /> {DOCTOR.city}
            </p>
          </div>
        </div>
        <div className="border-t border-primary-foreground/15 px-5 py-5 text-center text-xs opacity-70">
          © {new Date().getFullYear()} {CLINIC.name}. Trial/demo content should be replaced with
          verified business information before public launch. Online consultation is not a
          substitute for emergency in-person veterinary care.
        </div>
      </footer>
    </div>
  );
}

function ArticleCard({ article }: { article: (typeof articles)[number] }) {
  return (
    <details className="group surface-card overflow-hidden">
      <summary className="cursor-pointer list-none">
        <div className="h-44 overflow-hidden bg-muted">
          <img
            src={article.image}
            alt="Pet care guide"
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-5">
          <p className="text-xs font-semibold text-primary">{article.tag}</p>
          <h3 className="mt-2 text-lg leading-7">{article.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{article.summary}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
            Read guide <span aria-hidden="true">→</span>
          </span>
        </div>
      </summary>
      <div className="border-t border-border bg-primary/4 px-5 pb-5 pt-4 text-sm leading-6 text-muted-foreground">
        {article.read}
      </div>
    </details>
  );
}