import siteLogo from "@/assets/ad-sons-logo.webp";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE, waLink, bookServiceMessage } from "@/lib/contact";

const links = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Partners", href: "/partners" },
  { label: "What We Build", href: "/commercial" },
  { label: "How We Work", href: "/process" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-soft py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container-px mx-auto max-w-7xl flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src={siteLogo} alt="AD Sons & Co." width={614} height={367} loading="eager" fetchPriority="high" decoding="sync" className="h-12 w-auto sm:h-14" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              activeOptions={{ exact: l.href === "/" }}
              activeProps={{ "aria-current": "page", className: "font-semibold underline underline-offset-8 decoration-gold decoration-2" }}
              className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                scrolled ? "text-ink-soft hover:text-primary" : "text-white/85 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${PHONE}`}
            className={`flex items-center gap-2 text-sm font-semibold ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            <span className="w-9 h-9 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center text-gold">
              <Phone className="h-4 w-4" />
            </span>
            <span className="hidden lg:inline">{PHONE}</span>
          </a>
          <Button asChild variant="whatsapp" size="default">
            <a href={waLink(bookServiceMessage("an MEP / plumbing"))} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              Book Now
            </a>
          </Button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden w-11 h-11 rounded-full flex items-center justify-center border transition-colors ${
            scrolled
              ? "border-border text-ink"
              : "border-white/30 text-white bg-white/10 backdrop-blur"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden mt-3 mx-4 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl bg-background border border-border shadow-card p-5 animate-fade-up">
          <nav className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.href === "/" }}
                activeProps={{ "aria-current": "page", className: "text-gold font-semibold" }}
                className="py-3 border-b border-border/60 last:border-0 text-ink font-medium"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid gap-2">
            <Button asChild variant="whatsapp" size="lg">
              <a href={waLink(bookServiceMessage("an MEP / plumbing"))} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Booking
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={`tel:${PHONE}`}>
                <Phone className="h-4 w-4" />
                {PHONE}
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
