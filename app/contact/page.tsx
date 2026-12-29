import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | Koncept Infratech",
  description:
    "Get in touch with Koncept Infratech for residential home construction, commercial projects, BOQ estimates, and site consultations.",
};

export default function ContactPage() {
  return <ContactClient />;
}
