import teacherPhoto from "@/assets/gaurav-dewang.jpg.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, BriefcaseBusiness, Check, GraduationCap, Mic, MessagesSquare, PenLine, MessageCircle, MapPin, Presentation, Sparkles, Users } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PageShell } from "@/components/page-shell";
import { ContactForm } from "@/components/contact-form";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import hero from "@/assets/hero.jpg";
import { HeroSlides } from "@/components/hero-slides";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Speak English Confidently — Dewang English Institute" },
      { name: "description", content: "A structured spoken English program for fluency, grammar and communication confidence." },
      { property: "og:title", content: "Speak English Confidently — Dewang English Institute" },
      { property: "og:description", content: "A structured spoken English program for fluency, grammar and communication confidence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const learn = [
  { icon: Mic, title: "Speaking fluency", text: "Speak in full sentences without pausing to translate in your head." },
  { icon: PenLine, title: "Practical grammar", text: "The grammar you actually need for clear, correct everyday English." },
  { icon: MessagesSquare, title: "Real conversations", text: "Introductions, small talk, interviews, meetings and presentations." },
  { icon: BookOpenCheck, title: "Vocabulary & pronunciation", text: "Useful words and phrases, said clearly and naturally." },
];

const learnerSituations = [
  { title: "You understand, but hesitate", text: "You follow English conversations, yet pause when it is your turn to speak." },
  { title: "You translate in your head", text: "You know what you want to say, but building the right sentence takes time." },
  { title: "You worry about mistakes", text: "The fear of getting a word or sentence wrong stops you from joining in." },
  { title: "You need English for real life", text: "You want to do better in interviews, presentations, work and everyday conversations." },
];

const classFlow = [
  { number: "01", title: "Warm up with conversation", text: "Start with simple questions and everyday topics to get comfortable speaking." },
  { number: "02", title: "Learn something useful", text: "Understand a grammar point, expression or pronunciation skill through clear examples." },
  { number: "03", title: "Put it into practice", text: "Use what you learned in guided conversations, role-plays and speaking activities." },
  { number: "04", title: "Improve with feedback", text: "Notice your mistakes, try again and build confidence one conversation at a time." },
];

const goals = [
  { icon: GraduationCap, title: "For students", text: "Participate in class, express your ideas and speak with greater confidence." },
  { icon: BriefcaseBusiness, title: "For your career", text: "Prepare for interviews, workplace conversations and professional introductions." },
  { icon: Presentation, title: "For the stage", text: "Organise your thoughts for presentations, group discussions and public speaking." },
  { icon: Sparkles, title: "For everyday life", text: "Handle introductions, small talk and daily interactions without second-guessing yourself." },
];

const steps = [
  { icon: MessageCircle, title: "Talk to us", text: "Tell us about your English goals and ask about available batches." },
  { icon: MapPin, title: "Meet your teacher", text: "Visit our Kolar Road centre and discuss the right program for you." },
  { icon: Users, title: "Start practising", text: "Build your speaking confidence with guided conversations and practical grammar." },
];

const faqs = [
  { q: "Who are the classes for?", a: "Students and working professionals who want to improve spoken English, grammar and communication confidence." },
  { q: "How do I join a batch?", a: "Contact us on WhatsApp to discuss your goals, current batch timings and enrollment details." },
  { q: "Where is the institute?", a: "Our centre is near Danish Kunj, Kolar Road, Bhopal, Madhya Pradesh. The About us page includes a map and directions." },
  { q: "Do you offer online and offline classes?", a: "Contact the institute to discuss the available online and offline options and find a batch that suits you." },
  { q: "What will I learn?", a: "Spoken English, practical grammar, vocabulary, pronunciation and communication skills for everyday and professional situations." },
];

function Index() {
  return (
    <PageShell>
      <section className="container-page grid items-center gap-12 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
        <HeroSlides />
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-accent" />
          <img src={hero} alt="Student speaking confidently in a small group class" width={1280} height={1024} className="aspect-[5/4] w-full rounded-3xl object-cover shadow-lift" />
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="container-page grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-center">
          <div className="card-soft aspect-square max-w-sm overflow-hidden">
            <img src={teacherPhoto.url} alt="Gaurav Dewang, founder of Dewang English Institute" className="h-full w-full object-cover object-top" />
          </div>
          <div>
            <p className="eyebrow">Meet your teacher</p>
            <h2 className="font-display mt-3 text-4xl text-primary md:text-5xl">Gaurav Dewang</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Founder of Dewang English Institute, Kolar Road, Bhopal. Teaching spoken English, grammar and personality development since 2000, he has helped thousands of students speak English confidently and grow their careers.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.4fr] lg:items-start">
          <div>
            <p className="eyebrow">You're not alone</p>
            <h2 className="font-display mt-3 text-4xl text-primary md:text-5xl">If this sounds familiar, you're in the right place.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Confidence does not come from memorising more rules. It grows when you understand, practise and speak in a supportive classroom.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {learnerSituations.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-surface p-5">
                <Check className="size-5 text-highlight" aria-hidden="true" />
                <h3 className="mt-4 font-semibold text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="container-page">
        <p className="eyebrow">What you'll learn</p>
        <h2 className="font-display mt-3 max-w-2xl text-4xl text-primary md:text-5xl">Everything you need to speak clearly and confidently.</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {learn.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card-soft p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-accent text-accent-foreground"><Icon className="size-5" /></span>
              <h3 className="mt-5 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      <section className="container-page grid gap-12 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="eyebrow">Inside the classroom</p>
          <h2 className="font-display mt-3 text-4xl text-primary md:text-5xl">Less watching. More speaking.</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Every activity is designed to move English from something you understand to something you can actually use.</p>
          <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-highlight hover:underline">Ask about the learning approach <ArrowRight className="size-4" /></a>
        </div>
        <ol className="card-soft divide-y divide-border px-6 sm:px-8">
          {classFlow.map((item) => (
            <li key={item.number} className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr] sm:gap-5">
              <span className="font-display text-3xl text-highlight">{item.number}</span>
              <div><h3 className="font-semibold text-primary">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-border bg-surface py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">English for your goals</p>
            <h2 className="font-display mt-3 text-4xl text-primary md:text-5xl">Learn for the moments that matter.</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {goals.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border-t-2 border-highlight pt-5">
                <Icon className="size-6 text-highlight" aria-hidden="true" />
                <h3 className="mt-4 font-semibold text-primary">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="scroll-mt-20 bg-primary py-20 text-primary-foreground">
        <div className="container-page">
          <p className="eyebrow">How it works</p>
          <h2 className="font-display mt-3 text-4xl md:text-5xl">Three simple steps.</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="border-t border-primary-foreground/20 pt-6">
                <div className="flex items-center gap-3 text-primary-foreground/70">
                  <span className="font-display text-3xl">0{i + 1}</span>
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/75">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-surface py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Student stories</p>
            <h2 className="font-display mt-3 text-4xl text-primary md:text-5xl">Small steps. Meaningful progress.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Real feedback from learners about their experience at Dewang English Institute.</p>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      <section id="faq" className="container-page scroll-mt-20 grid gap-10 py-20 md:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="font-display mt-3 text-4xl text-primary md:text-5xl">Common questions.</h2>
        </div>
        <Accordion type="single" collapsible className="card-soft px-6">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section id="contact" className="scroll-mt-20 bg-surface py-20">
        <div className="container-page grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="font-display mt-3 text-4xl text-primary md:text-5xl">Have a question?</h2>
            <p className="mt-4 text-muted-foreground">Send a message about the course or enrollment.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}
