export const PHONE = "+923004995905";
export const WHATSAPP_NUMBER = "923004995905";
export const COMPANY = "AD Sons & Co.";
export const OWNER = "Asif Raza";

// M. Hafeez (Electrical Specialist) direct line.
// PLACEHOLDER BELOW — "+923001234567" is not a real line. Replace it with the
// genuine number (international format) before publishing. Use +92XXXXXXXXXX.
export const HAFEEZ_PHONE = "+92 300 1234567"; // PLACEHOLDER — swap for the real number
export const HAFEEZ_PHONE_TEL = HAFEEZ_PHONE.replace(/[^\d+]/g, ""); // tel: href, digits only
export const HAFEEZ_WHATSAPP = ""; // digits only, e.g. "923001234567" — set deliberately, only if valid

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const bookServiceMessage = (serviceName: string) =>
  `Hi, I want to book ${serviceName} service.`;
