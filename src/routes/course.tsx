import teacherPhoto from "@/assets/gaurav-dewang.jpg.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, CheckCircle2, MessageCircle, Signal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageShell } from "@/components/page-shell";
import { WHATSAPP_NUMBER } from "@/components/whatsapp-button";
import cover from "@/assets/course-cover.jpg";

export const Route = createFileRoute("/course")({
  head: () => ({
    meta: [
      { title: "Spoken English Program — Syllabus | Dewang English Institute" },
      { name: "description", content: "Explore spoken English, practical grammar, pronunciation and communication training with Gaurav Dewang in Bhopal." },
      { property: "og:title", content: "Spoken English Program — Syllabus | Dewang English Institute" },
      { property: "og:description", content: "Explore spoken English, practical grammar, pronunciation and communication training with Gaurav Dewang in Bhopal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CoursePage,
});

const benefits = [
  "Speak confidently in everyday and professional situations",
  "Understand and practise essential grammar",
  "Build vocabulary for real conversations",
  "Develop clear, confident pronunciation",
  "Strengthen presentation and communication skills",
  "Get guidance from Gaurav Dewang",
];

const topics = [
  { title: "Spoken English", text: "Build fluency through everyday conversations, introductions and expressing your ideas clearly." },
  { title: "Practical grammar", text: "Strengthen sentence formation and grammar for clear, correct communication." },
  { title: "Vocabulary & pronunciation", text: "Develop useful vocabulary and practise speaking naturally and clearly." },
  { title: "Communication & personality development", text: "Work on interviews, group discussions, presentations and confident body language." },
];

function CoursePage() {
  const enquiryUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'd like to know about the Spoken English program, fees and batch timings.")}`;
  return (
    <PageShell>
      <section className="bg-surface">
        <div className="container-page grid gap-10 py-14 md:grid-cols-[1.2fr_1fr] md:items-center md:py-20">
          <div>
            <p className="eyebrow">Our program</p>
            <h1 className="font-display mt-3 text-5xl text-primary md:text-6xl">Spoken English Mastery</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Build your fluency, grammar and communication confidence with practical English training at Dewang English Institute.</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1"><Signal className="size-3.5" /> Practical speaking</Badge>
              <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1"><BookOpen className="size-3.5" /> Guided practice</Badge>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl"><a href={enquiryUrl} target="_blank" rel="noopener noreferrer"><MessageCircle /> Enquire on WhatsApp</a></Button>
            </div>
          </div>
          <img src={cover} alt="Spoken English program" width={1280} height={720} className="aspect-video w-full rounded-3xl object-cover shadow-lift" />
        </div>
      </section>
      <section className="container-page grid gap-12 py-16 md:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 className="font-display text-3xl text-primary">What you'll gain</h2>
          <ul className="mt-6 space-y-3">
            {benefits.map((benefit) => <li key={benefit} className="flex gap-3 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-highlight" />{benefit}</li>)}
          </ul>
          <div className="mt-10 border-t border-border pt-6">
            <div className="flex items-center gap-4">
              <img src={teacherPhoto.url} alt="Gaurav Dewang" className="size-16 shrink-0 rounded-full object-cover object-top" />
              <div><p className="eyebrow">Your teacher</p><p className="font-display mt-1 text-2xl">Gaurav Dewang</p></div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Founder of Dewang English Institute, Bhopal — teaching spoken English since 2000.</p>
          </div>
        </div>
        <div>
          <h2 className="font-display text-3xl text-primary">Syllabus highlights</h2>
          <ol className="mt-6 divide-y divide-border">
            {topics.map((topic, index) => <li key={topic.title} className="flex gap-5 py-6 first:pt-0"><span className="font-display text-3xl text-highlight">0{index + 1}</span><div><h3 className="font-semibold">{topic.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{topic.text}</p></div></li>)}
          </ol>
        </div>
      </section>
    </PageShell>
  );
}