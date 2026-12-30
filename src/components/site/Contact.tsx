import { useState } from "react";
import { MessageCircle, Phone, MapPin, Clock, Zap, ArrowRight, ShieldCheck, Settings, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE, waLink, HAFEEZ_PHONE, HAFEEZ_PHONE_TEL, HAFEEZ_WHATSAPP } from "@/lib/contact";
import { disciplines, services } from "@/data/services";
import Reveal from "./Reveal";

const electricalPhoto = services.find((item) => item.id === "power-distribution");

const Contact = () => {
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [service, setService] = useState("");
  const [details, setDetails] = useState("");
  const href = waLink(`Hello AD Sons & Co.,\n\nName: ${name || "-"}\nArea: ${area || "-"}\nService: ${service || "General MEP enquiry"}\nDetails: ${details || "-"}`);

  return (
    <section id="quote" className="section contact-section bg-background">
      <div className="container-px mx-auto max-w-[1536px]">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <span className="contact-kicker">Get in touch</span>
            <h2 className="mt-4 max-w-md font-sans text-3xl font-bold leading-[1.15] text-ink sm:text-4xl">
              Let’s Build Something Reliable Together
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              Fill this in and it opens a pre-written WhatsApp message to our team. Free quotation, no obligation.
            </p>

            <div className="mt-8 grid gap-3 min-[440px]:grid-cols-2">
              {[
                { icon: Phone, label: "Call us", value: PHONE, href: `tel:${PHONE}` },
                { icon: Clock, label: "Hours", value: "24 / 7 — every day" },
                { icon: MapPin, label: "Based in", value: "Bahria Town, Lahore" },
                { icon: MessageCircle, label: "WhatsApp", value: "Reply in minutes", href: waLink("Hello, I have a plumbing question.") },
              ].map((contact) => {
                const Icon = contact.icon;
                const content = <>
                  <span className="contact-icon"><Icon className="h-4 w-4" strokeWidth={1.8} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{contact.label}</span>
                    <span className="mt-0.5 block text-sm font-semibold leading-snug text-ink">{contact.value}</span>
                  </span>
                  {contact.href && <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
                </>;
                return contact.href ? (
                  <a key={contact.label} href={contact.href} target={contact.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="contact-tile">{content}</a>
                ) : <div key={contact.label} className="contact-tile">{content}</div>;
              })}
            </div>

            <div className="contact-specialist relative mt-6 overflow-hidden rounded-lg border border-border p-5 sm:p-6">
              {electricalPhoto && <img src={electricalPhoto.image} alt="Illustrative electrical power distribution panels" className="contact-electrical-photo" loading="lazy" />}
              <div className="contact-specialist-shade absolute inset-0" />
              <div className="relative flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-background/60 text-gold">
                  <Zap className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div className="min-w-0 border-l border-gold/50 pl-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-gold">Electrical Specialist</p>
                  <h3 className="mt-1 font-sans text-2xl font-bold text-ink">M. Hafeez</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    Highly experienced electrical specialist serving Lahore, supporting electrical requirements for commercial and industrial projects.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {HAFEEZ_PHONE && <a href={`tel:${HAFEEZ_PHONE_TEL}`} className="inline-flex items-center gap-2 text-sm font-semibold text-gold"><Phone className="h-4 w-4" />{HAFEEZ_PHONE}</a>}
                    {HAFEEZ_WHATSAPP && <a href={`https://wa.me/${HAFEEZ_WHATSAPP}?text=${encodeURIComponent("Hello M. Hafeez, I have an electrical enquiry.")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-gold"><MessageCircle className="h-4 w-4" />WhatsApp</a>}
                  </div>
                </div>
              </div>
              {electricalPhoto && <span className="sr-only">Illustrative example — not an AD Sons project. {electricalPhoto.imageCredit} {electricalPhoto.imageSource}</span>}
            </div>

            <div className="contact-trust mt-10 grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:gap-y-0">
              {[
                { icon: ShieldCheck, text: <>Professional<br />&amp; Reliable</> },
                { icon: Settings, text: <>Skilled<br />Technicians</> },
                { icon: Clock, text: <>Fast<br />Response</> },
                { icon: Building2, text: <>Commercial &amp; Industrial<br />Specialists</> },
              ].map(({ icon: Icon, text }, i) => <div key={i} className="flex items-center gap-3"><Icon className="h-6 w-6 shrink-0 text-gold" strokeWidth={1.6} /><span className="text-xs leading-relaxed text-ink-soft">{text}</span></div>)}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={(e) => e.preventDefault()} className="contact-form rounded-xl border p-6 sm:p-8">
              <span className="contact-kicker">Send us a message</span>
              <h3 className="mt-3 font-sans text-2xl font-bold leading-tight text-ink">Request a Free Quotation</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">Tell us about your project and we’ll get back to you as soon as possible.</p>
              <div className="mt-6 grid gap-4 min-[440px]:grid-cols-2">
                <label className="contact-field block">
                  <span className="block text-sm text-ink">Your Name</span>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className="mt-1 h-7 w-full border-0 bg-transparent text-base text-ink outline-none placeholder:text-muted-foreground" />
                </label>
                <label className="contact-field block">
                  <span className="block text-sm text-ink">Area</span>
                  <input type="text" value={area} onChange={(e) => setArea(e.target.value)} placeholder="e.g. Bahria Town, DHA" className="mt-1 h-7 w-full border-0 bg-transparent text-base text-ink outline-none placeholder:text-muted-foreground" />
                </label>
              </div>
              <label className="contact-field mt-4 block">
                <span className="block text-sm text-ink">Select Service</span>
                <select value={service} onChange={(e) => setService(e.target.value)} className="mt-1 h-7 w-full border-0 bg-transparent text-base text-ink outline-none">
                  <option value="">Choose a service</option>
                  {disciplines.map((discipline) => <optgroup key={discipline} label={discipline}>{services.filter((item) => item.discipline === discipline).map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}</optgroup>)}
                  <option value="Emergency call-out">Emergency call-out</option>
                  <option value="Something else">Something else</option>
                </select>
              </label>
              <label className="contact-field mt-4 block">
                <span className="block text-sm text-ink">Details</span>
                <textarea value={details} onChange={(e) => setDetails(e.target.value)} rows={4} placeholder="Describe the issue, when it started, and your preferred time." className="mt-1 min-h-28 w-full resize-y border-0 bg-transparent text-sm leading-relaxed text-ink outline-none placeholder:text-muted-foreground" />
              </label>
              <Button asChild variant="whatsapp" size="xl" className="contact-send mt-6 h-14 w-full rounded-lg text-base">
                <a href={href} target="_blank" rel="noreferrer"><MessageCircle className="size-6" strokeWidth={1.7} />Send on WhatsApp<ArrowRight className="ml-2 size-5" /></a>
              </Button>
              <p className="mt-4 text-center text-xs text-muted-foreground">No spam, no call-out fee. Free quotation.</p>
            </form>
            <div className="contact-disciplines mt-8 border-t border-border pt-6 text-right">
              <p className="text-xs font-semibold uppercase tracking-wide text-gold">Plumbing <span className="px-3">·</span> Electrical <span className="px-3">·</span> Mechanical</p>
              <p className="mt-2 text-xs uppercase text-muted-foreground">One Team <span className="px-3">·</span> Complete Solutions</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
