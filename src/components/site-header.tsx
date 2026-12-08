import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="container-page flex min-h-16 flex-wrap items-center gap-3 py-3">
        <Link to="/" aria-label="Dewang English Institute home" className={cn("flex items-center text-primary transition-[gap] duration-300", scrolled ? "gap-0" : "gap-2")}>
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><GraduationCap className="size-4" /></span>
          <span className={cn("font-display overflow-hidden whitespace-nowrap text-lg leading-tight transition-[max-width,opacity] duration-300 md:text-xl", scrolled ? "max-w-0 opacity-0" : "max-w-[16rem] opacity-100")}>Dewang English Institute</span>
        </Link>
        <nav aria-label="Main navigation" className={cn("flex items-center gap-6 text-sm text-muted-foreground md:order-none md:w-auto md:justify-start md:ml-auto", scrolled ? "order-none w-auto justify-start" : "order-3 w-full justify-center")}>
          <Link to="/" activeOptions={{ exact: true }} className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>Home</Link>
          <Link to="/about" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>About us</Link>
          <Link to="/course" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>Course syllabus</Link>
        </nav>
      </div>
    </header>
  );
}
