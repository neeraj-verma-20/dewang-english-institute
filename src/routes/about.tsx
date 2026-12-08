import teacherPhoto from "@/assets/gaurav-dewang.jpg.asset.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, BookOpen, Clock, GraduationCap, MapPin, MessageCircle, Mic, Navigation, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/page-shell";
import { WHATSAPP_NUMBER } from "@/components/whatsapp-button";

const ADDRESS = "Dewang English Institute, near Danish Kunj, Kolar Road, Bhopal, Madhya Pradesh";
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&z=15&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Dewang English Institute, Kolar Road Bhopal" },
      { name: "description", content: "Since 2000, Dewang English Institute on Kolar Road, Bhopal has trained thousands in spoken English, grammar and personality development. Online & offline classes." },
      { property: "og:title", content: "About Dewang English Institute — Bhopal" },
      { property: "og:description", content: "Spoken English, grammar & personality development classes near Danish Kunj, Kolar Road, Bhopal. Established 2000." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://englishlearninginstitute.lovable.app/about" }],
  }),
  component: AboutPage,
});

const stats = [
  { value: "2000", label: "Established" },
  { value: "25+", label: "Years of teaching" },
  { value: "1000s", label: "Students trained" },
  { value: "2", label: "Online & offline modes" },
];

const programs = [
  { icon: Mic, title: "Spoken English", text: "Speak confidently in daily life, interviews and at work." },
  { icon: BookOpen, title: "Grammar Foundations", text: "Clear, practical grammar that makes your English correct." },
  { icon: Award, title: "Personality Development", text: "Body language, presentation and public speaking skills." },
  { icon: Users, title: "Communication Skills", text: "Group discussions, conversations and real-life practice." },
];

function AboutPage() {
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'd like to know about offline batch timings at Dewang English Institute.")}`;
  return (
    <PageShell>
      <section className="border-b border-border bg-secondary/40">
        <div className="container-page grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-highlight">About us · Since 2000</p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-primary md:text-5xl">Dewang English Institute</h1>
            <p className="mt-5 text-lg text-muted-foreground">
              The trusted English language school on Kolar Road, Bhopal. For over two decades we've helped thousands of students speak English with confidence and build better careers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="lg"><Link to="/course">Explore our program</Link></Button>
              <Button asChild variant="outline" size="lg"><a href="#visit">Visit our centre</a></Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="font-display text-3xl text-primary">{s.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page grid gap-10 py-16 md:grid-cols-[280px_1fr] md:py-20">
        <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
          <img src={teacherPhoto.url} alt="Gaurav Dewang, founder of Dewang English Institute" className="aspect-[4/5] w-full max-w-56 rounded-2xl object-cover object-top shadow-sm" />
          <h2 className="mt-5 font-display text-2xl text-primary">Gaurav Dewang</h2>
          <p className="text-sm text-muted-foreground">Founder & Lead Trainer</p>
          <div className="mt-4 flex items-center gap-2 text-sm text-foreground"><GraduationCap className="size-4 text-highlight" /> Teaching since 2000</div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-highlight">Meet your teacher</p>
          <h2 className="mt-2 font-display text-3xl text-primary">A mentor who makes English simple</h2>
          <div className="mt-5 space-y-4 text-muted-foreground">
            <p>Welcome to Dewang English Institute, the best English language school in Bhopal. Established in 2000, our coaching centre on Kolar Road has helped thousands of students enhance their careers.</p>
            <p>We offer top-notch Spoken English classes and a complete training centre with both online and offline options. Improve your communication skills with specialised grammar courses and personality development programs.</p>
            <p>Our expert trainers focus on the essential skills that help you speak English confidently. Serving Kolar and all of Bhopal, our modern facilities make learning effective — join us and see why we're the leading coaching centre on Kolar Road.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="container-page py-16 md:py-20">
          <h2 className="text-center font-display text-3xl text-primary">What we teach</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p) => (
              <div key={p.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground"><p.icon className="size-5" /></span>
                <h3 className="mt-4 font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="container-page grid gap-8 py-16 md:grid-cols-2 md:py-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-highlight">Offline classes</p>
          <h2 className="mt-2 font-display text-3xl text-primary">Visit our Kolar Road centre</h2>
          <div className="mt-6 space-y-5">
            <div className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-highlight" /><div><div className="font-semibold">Address</div><p className="text-muted-foreground">Near Danish Kunj, Kolar Road, Bhopal, Madhya Pradesh</p></div></div>
            <div className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-highlight" /><div><div className="font-semibold">Daily batches</div><p className="text-muted-foreground">Morning and evening batches, Monday to Saturday. Small groups for real speaking practice. Message us for current timings.</p></div></div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero"><a href={MAP_LINK} target="_blank" rel="noreferrer"><Navigation /> Get directions</a></Button>
            <Button asChild variant="outline"><a href={wa} target="_blank" rel="noreferrer"><MessageCircle /> Ask batch timings</a></Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
          <iframe title="Dewang English Institute location on Google Maps" src={MAP_EMBED} className="h-80 w-full md:h-full md:min-h-96" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </PageShell>
  );
}
