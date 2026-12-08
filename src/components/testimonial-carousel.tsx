import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const GOOGLE_REVIEWS_URL = "https://maps.google.com/?cid=13445503340992388439";

const testimonials = [
  {
    name: "Naresh Tiwari",
    date: "September 2026",
    url: "https://www.google.com/maps/contrib/113516601499545069032/reviews",
    quote: "Dewang Institute is a very good institute for early learners. The offline classes are also very helpful for improving English speaking.",
  },
  {
    name: "Pooja Vishwakarma",
    date: "September 2026",
    url: "https://www.google.com/maps/contrib/110435723029200415431/reviews",
    quote: "Very helpful for English learners. Dewang Sir is very supportive and knowledgeable — a must-visit! It is the best place for spoken English, with online and offline classes.",
  },
  {
    name: "Kiran Baraskar",
    date: "September 2026",
    url: "https://www.google.com/maps/contrib/106197703658503503534/reviews",
    quote: "I like Dewang Sir’s way of teaching. It is the best institute for spoken English.",
  },
  {
    name: "P Sharp",
    date: "August 2024",
    url: "https://www.google.com/maps/contrib/112956552638034070128/reviews",
    quote: "My time at Dewang English Institute has been exceptional! The spoken English classes have been incredibly helpful, and the personality development programmes have really boosted my communication skills. The Kolar Road location is convenient, and I appreciate the flexibility of both online and offline options. Since I started, I’ve gained so much confidence in speaking English. The instructors are great and use modern methods that make learning enjoyable. If you’re looking for the best English language school in Bhopal, Dewang English Institute is definitely the place to go!",
  },
  {
    name: "Nidhika Kujur",
    date: "August 2024",
    url: "https://www.google.com/maps/contrib/104888574216319021444/reviews",
    quote: "I had a fantastic experience at Dewang English Institute. Sir is knowledgeable and passionate about his work, and the course material is comprehensive and engaging. The supportive learning environment and additional resources provided greatly enhanced my understanding and confidence in using English. I highly recommend this coaching class to anyone looking to improve their English skills!",
  },
];

export function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const review = testimonials[active];
  if (!review) return null;

  const previous = () => setActive((current) => (current - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((current) => (current + 1) % testimonials.length);

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Google student reviews" className="mt-10">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
        <div>
          <p className="flex items-center gap-1 text-sm font-semibold text-primary">
            4.8 on Google
            <span className="ml-1 flex text-highlight" aria-label="Rated 4.8 out of 5">
              {Array.from({ length: 5 }, (_, index) => <Star key={index} className="size-3.5 fill-current" aria-hidden="true" />)}
            </span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Based on 91 Google reviews</p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" size="icon" onClick={previous} aria-label="Previous review" className="rounded-full bg-background text-primary shadow-soft hover:bg-accent hover:text-accent-foreground"><ArrowLeft /></Button>
          <Button type="button" variant="outline" size="icon" onClick={next} aria-label="Next review" className="rounded-full bg-background text-primary shadow-soft hover:bg-accent hover:text-accent-foreground"><ArrowRight /></Button>
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true">
        <figure key={review.name} className="card-soft mx-auto mt-6 min-h-72 max-w-3xl p-7 motion-safe:animate-in motion-safe:fade-in sm:p-10" aria-label={`Review ${active + 1} of ${testimonials.length}`}>
          <div className="flex items-center justify-between">
            <Quote className="size-9 text-highlight" aria-hidden="true" />
            <span className="flex text-highlight" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }, (_, index) => <Star key={index} className="size-4 fill-current" aria-hidden="true" />)}
            </span>
          </div>
          <blockquote className="mt-6 text-lg leading-relaxed text-foreground sm:text-xl">“{review.quote}”</blockquote>
          <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent font-display text-xl text-accent-foreground" aria-hidden="true">
              {review.name.charAt(0)}
            </span>
            <span>
              <a href={review.url} target="_blank" rel="noopener noreferrer" className="block text-sm font-semibold hover:text-highlight hover:underline">{review.name}</a>
              <span className="mt-1 block text-xs text-muted-foreground">Google review · {review.date}</span>
            </span>
          </figcaption>
        </figure>
      </div>

      <div className="mt-7 flex justify-center gap-2" aria-label="Choose a review">
        {testimonials.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show review ${index + 1} from ${item.name}`}
            aria-current={active === index ? "true" : undefined}
            className={cn(
              "h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              active === index ? "w-7 bg-highlight" : "w-2 bg-border hover:bg-muted-foreground/40",
            )}
          />
        ))}
      </div>
      <div className="mt-5 text-center text-xs text-muted-foreground">
        <p>Reviews sourced from Google and lightly edited for grammar.</p>
        <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 font-semibold text-highlight hover:underline">
          Read all reviews on Google <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
