import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page flex flex-col gap-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl text-foreground">Dewang English Institute</p>
          <p className="mt-1">Spoken English, grammar and communication confidence.</p>
        </div>
        <div className="flex flex-wrap gap-6">
          <Link to="/course" className="hover:text-foreground">Course</Link>
          <Link to="/about" className="hover:text-foreground">About us</Link>
          <a href="/#contact" className="hover:text-foreground">Contact</a>
        </div>
        <p>© {new Date().getFullYear()} Dewang English Institute. All rights reserved.</p>
      </div>
    </footer>
  );
}
