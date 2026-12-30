import siteLogo from "@/assets/ad-sons-logo.webp";
import { Phone, MessageCircle, MapPin, Mail, ArrowUpRight } from "lucide-react";
import { OWNER, PHONE, waLink, bookServiceMessage } from "@/lib/contact";
import { Button } from "@/components/ui/button";

const nav = [
  { label: "Commercial Projects", href: "/#projects" },
  { label: "Partners & Honors", href: "/partners" },
  { label: "Industrial Capabilities", href: "/#commercial" },
  { label: "How We Work", href: "/#process" },
  { label: "Home & Shop Repairs", href: "/#services" },
  { label: "About Us", href: "/#about" },
  { label: "Request a Quote", href: "/#quote" },
];

const areas = [
  "Bahria Town Lahore",
  "DHA Lahore (All Phases)",
  "Orchard Scheme",
  "Lake City",
  "Wapda Town",
  "Model Town",
];

const Footer = () => {
  return (
    <footer id="contact" className="relative overflow-hidden bg-gradient-dark text-white">
      <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(ellipse_at_top_right,hsl(var(--gold))_0%,transparent_55%)]" />

      <div className="relative container-px mx-auto max-w-7xl pt-20 lg:pt-24 pb-10">
        <div className="grid lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12">
          <div>
            <img src={siteLogo} alt="AD Sons & Co. — Plumbing-led MEP Solutions" width={614} height={367} loading="lazy" className="h-28 w-auto" />
            <p className="mt-6 text-white/65 max-w-sm font-light leading-relaxed">
              Plumbing-led MEP solutions — plumbing, electrical and mechanical — for commercial and industrial projects in Lahore. Founded by{" "}
              {OWNER}, with landmark work across Bahria Town plazas and malls, plus selected home
              and shop repairs.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Button asChild variant="whatsapp" size="lg">
                <a href={waLink(bookServiceMessage("an MEP / plumbing"))} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Us
                </a>
              </Button>
              <Button asChild variant="glass" size="lg">
                <a href={`tel:${PHONE}`}>
                  <Phone className="h-5 w-5" />
                  {PHONE}
                </a>
              </Button>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-bold tracking-[0.24em] uppercase text-gold">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    {n.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold tracking-[0.24em] uppercase text-gold">
              Service Areas
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {areas.map((a) => (
                <li key={a} className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-gold/70 shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold tracking-[0.24em] uppercase text-gold">
              Get in Touch
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li>
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  {PHONE}
                </a>
              </li>
              <li>
                <a
                  href={waLink(bookServiceMessage("an MEP / plumbing"))}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp 24/7
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                info@adsons.pk
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                Bahria Town, Lahore, Pakistan
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>© {new Date().getFullYear()} AD Sons &amp; Co. All rights reserved.</p>
          <a href="/photo-credits.html" className="transition-colors hover:text-gold">Photo credits</a>
          <p className="tracking-[0.18em] uppercase">Plumbing · Electrical · Mechanical</p>
        </div>
        <p className="mt-4 text-center text-xs text-white/45">
          Made by Hannan · <a href="tel:03324083334" className="hover:text-gold">03324083334</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
