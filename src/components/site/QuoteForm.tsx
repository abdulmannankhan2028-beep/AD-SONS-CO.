import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { waLink } from "@/lib/contact";

const field =
  "mt-1 w-full rounded-md border border-gold/40 bg-background px-3 py-2 text-sm text-ink placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30";
const label = "text-sm font-medium text-ink";

const QuoteForm = ({ subject }: { subject: string }) => {
  const [agree, setAgree] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = [
      `Quote request: ${subject}`,
      `Name: ${d.get("name")}`,
      `Phone: ${d.get("phone")}`,
      `Email: ${d.get("email") || "-"}`,
      `Property: ${d.get("property")}`,
      `Area: ${d.get("area") || "-"}`,
      `Preferred date: ${d.get("date") || "-"}`,
      `Urgency: ${d.get("urgency")}`,
      `Message: ${d.get("message") || "-"}`,
    ].join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto w-full max-w-md rounded-xl border border-border bg-card p-4 shadow-card sm:p-5"
    >
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Get a Quote</p>
      <h3 className="mt-1 font-display text-lg font-extrabold text-ink">{subject}</h3>
      <div className="mt-3 grid gap-2.5 border-t border-border pt-3 sm:grid-cols-2">
        <label className={label}>
          Full Name
          <input name="name" required placeholder="Full name" className={field} />
        </label>
        <label className={label}>
          Active Number
          <input name="phone" required type="tel" placeholder="+92 ..." className={field} />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" placeholder="you@example.com" className={field} />
        </label>
        <label className={label}>
          Property Type
          <select name="property" className={field} defaultValue="Home">
            <option>Home</option>
            <option>Shop</option>
            <option>Plaza / Mall</option>
            <option>Office</option>
            <option>Industrial</option>
          </select>
        </label>
        <label className={label}>
          Area / Location
          <input name="area" placeholder="e.g. Bahria Town" className={field} />
        </label>
        <label className={label}>
          Preferred Date
          <input name="date" type="date" className={field} />
        </label>
        <label className={`${label} sm:col-span-2`}>
          Urgency
          <select name="urgency" className={field} defaultValue="Normal">
            <option>Normal</option>
            <option>Within 24 hours</option>
            <option>Emergency</option>
          </select>
        </label>
        <label className={`${label} sm:col-span-2`}>
          Message
          <textarea
            name="message"
            rows={2}
            placeholder="Tell us about the work..."
            className={field}
          />
        </label>
      </div>
      <label className="mt-2.5 flex items-start gap-2 text-xs text-muted-foreground">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-1 accent-gold"
        />
        I agree to be contacted about this request.
      </label>
      <Button type="submit" variant="whatsapp" size="sm" className="mt-3 w-full" disabled={!agree}>
        Send Quote Request on WhatsApp
      </Button>
    </form>
  );
};

export default QuoteForm;
