import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_NUMBER } from "@/components/whatsapp-button";
import { formatBatchDateShort, formatBatchMonday, nextBatchMonday } from "@/lib/batch-date";
import { cn } from "@/lib/utils";

const SLIDE_MS = 6000;

export function HeroSlides() {
  const [active, setActive] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [batch, setBatch] = useState<{ long: string; short: string }>();

  useEffect(() => {
    const update = () => {
      const monday = nextBatchMonday(new Date());
      setBatch({ long: formatBatchMonday(monday), short: formatBatchDateShort(monday) });
    };
    update();
    const timer = window.setInterval(update, 1000);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    window.addEventListener("focus", update);
    return () => {
      window.clearInterval(timer);
      media.removeEventListener("change", syncMotion);
      window.removeEventListener("focus", update);
    };
  }, []);

  useEffect(() => {
    if (interacting) return;
    const timer = window.setInterval(() => setActive((slide) => 1 - slide), SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [interacting, active]);

  const enquiryUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I would like to enquire about the new English batch starting ${batch?.long ?? "next Monday"}.`)}`;
  const slideClass = (index: number) => cn(
    "col-start-1 row-start-1 min-w-0",
    reducedMotion ? "" : "transition-[transform,opacity,visibility] duration-700",
    active === index ? "visible translate-x-0 opacity-100" : index === 0 ? "invisible -translate-x-full opacity-0" : "invisible translate-x-full opacity-0",
  );

  return (
    <div role="region" aria-roledescription="carousel" aria-label="English program announcements"
      onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
      <div className="grid overflow-hidden">
        <div className={slideClass(0)} aria-hidden={active !== 0} inert={active !== 0}>
          <p className="eyebrow">Spoken English Program</p>
          <h1 className="font-display mt-4 text-5xl leading-[1.05] text-primary md:text-7xl">Speak English Confidently. <em className="text-highlight">Transform</em> Your Future.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">Help students improve English speaking, fluency, grammar and communication confidence through a structured learning program.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="xl"><Link to="/course">Explore Course <ArrowRight /></Link></Button>
            <Button asChild variant="heroOutline" size="xl"><a href={enquiryUrl} target="_blank" rel="noopener noreferrer"><MessageCircle /> Enquire on WhatsApp</a></Button>
          </div>
        </div>
        <div className={slideClass(1)} aria-hidden={active !== 1} inert={active !== 1}>
          <p className="eyebrow">New batches · Dewang English Institute</p>
          <h2 className="font-display mt-4 text-5xl leading-[1.05] text-primary md:text-7xl">Your next chapter starts <em className="text-highlight">{batch?.short ?? "next Monday"}.</em></h2>
          <div className="mt-6 flex items-start gap-3 border-y border-border py-5 text-primary">
            <CalendarDays className="mt-1 size-6 shrink-0 text-highlight" />
            <div><p className="text-sm text-muted-foreground">New batches starting from</p><p className="mt-1 text-xl font-semibold">{batch?.long ?? "Next Monday"}</p></div>
          </div>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Spoken English, practical grammar and confident communication. Ask about batch timings at our Kolar Road centre.</p>
          <Button asChild variant="hero" size="xl" className="mt-8"><a href={enquiryUrl} target="_blank" rel="noopener noreferrer"><MessageCircle /> Ask about this batch</a></Button>
        </div>
      </div>
      <div className="mt-10 flex items-center gap-2.5">
        {[0, 1].map((index) => (
          <button key={index} type="button" onClick={() => setActive(index)}
            aria-label={`Show announcement ${index + 1} of 2`} aria-current={active === index ? "true" : undefined}
            className={cn(
              "h-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              reducedMotion ? "" : "transition-[width,background-color] duration-300",
              active === index ? "w-8 bg-highlight" : "w-2.5 bg-border hover:bg-muted-foreground/40",
            )} />
        ))}
      </div>
    </div>
  );
}
