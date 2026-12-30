import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | Koncept Infratech",
  description:
    "Contact Koncept Infratech for safety audits, fire safety management, electrical, mechanical, and civil works, or to request a site consultation.",
};

export default function ContactPage() {
  return <ContactClient />;
}
