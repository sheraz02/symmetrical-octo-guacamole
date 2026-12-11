import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contactDetails } from "@/lib/site";

/** Unfilled details show as bracketed placeholders and are not clickable. */
export function ContactMethods() {
  const { email, phone, whatsapp, location } = contactDetails;
  const methods = [
    { icon: Mail, label: "Email", value: email || "[Your email address]", href: email && `mailto:${email}` },
    { icon: Phone, label: "Phone", value: phone || "[Your phone number]", href: phone && `tel:${phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", value: whatsapp ? "Message us on WhatsApp" : "[Your WhatsApp link]", href: whatsapp },
    { icon: MapPin, label: "Location", value: location || "[Your location]", href: "" },
  ];

  return (
    <ul className="space-y-3">
      {methods.map(({ icon: Icon, label, value, href }) => (
        <li key={label} className="flex items-center gap-3">
          <Icon aria-hidden className="size-4 shrink-0 opacity-70" />
          <span className="sr-only">{label}: </span>
          {href ? (
            <a href={href} className="break-all underline-offset-4 hover:underline">
              {value}
            </a>
          ) : (
            <span className="opacity-75">{value}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
