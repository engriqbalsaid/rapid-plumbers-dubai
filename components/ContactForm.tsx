import { SERVICES, AREAS } from "@/lib/data";
import { ContactFormClient } from "./ContactFormClient";

// Server wrapper: passes only the service and area names to the client form.
export function ContactForm({ service, heading }: { service?: string; heading?: string }) {
  return (
    <ContactFormClient
      service={service}
      heading={heading}
      services={SERVICES.map((s) => s.name)}
      areas={AREAS.map((a) => a.name)}
    />
  );
}
