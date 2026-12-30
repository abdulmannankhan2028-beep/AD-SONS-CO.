import { useEffect, useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { waLink } from "@/lib/contact";

const DISMISSED_KEY = "ad-sons-consultation-dismissed";

export default function ConsultationPopup() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem(DISMISSED_KEY)) return;
    const timer = window.setTimeout(() => setOpen(true), 12000);
    return () => window.clearTimeout(timer);
  }, []);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) sessionStorage.setItem(DISMISSED_KEY, "1");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const customerName = name.trim();
    const contact = phone.trim();
    if (!customerName || !contact) return;
    const message = `Hi AD Sons & Co., I'm ${customerName}. I'd like a free MEP / plumbing consultation. My WhatsApp number is ${contact}.`;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-3xl border-gold/35 bg-card p-7 text-card-foreground shadow-card sm:p-9">
        <DialogHeader className="text-left">
          <span className="eyebrow w-fit">AD Sons &amp; Co.</span>
          <DialogTitle className="mt-3 font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
            Wait — Get a FREE MEP Consultation
          </DialogTitle>
          <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Leave your number and tell our team what needs fixing. Start your request on WhatsApp.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="mt-2 space-y-4">
          <label className="block text-sm font-semibold text-ink">
            Your name
            <input
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
              className="mt-2 h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
            />
          </label>
          <label className="block text-sm font-semibold text-ink">
            Your WhatsApp number
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              minLength={7}
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="e.g. 0300 1234567"
              className="mt-2 h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
            />
          </label>
          <Button type="submit" variant="whatsapp" size="lg" className="w-full">
            <MessageCircle className="h-4 w-4" />
            Get My Free Consultation
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            No spam. We only contact you about your MEP enquiry.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}