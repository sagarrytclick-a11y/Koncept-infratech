import { SiteShell } from "@/components/SiteShell";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactOffices } from "@/components/contact/ContactOffices";

export function ContactClient() {
  return (
    <SiteShell>
      <ContactHero />

      <section className="w-full bg-white py-10 sm:py-12">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
          <ContactChannels />

          <div className="lg:col-span-7">
            <div className="rounded-[22px] border border-[#E7DCD2] bg-white p-5 shadow-[0_12px_34px_rgba(21,40,73,0.06)] sm:p-9">
              <h2 className="mb-6 text-[22px] font-semibold text-[#152849]">
                Request a Callback
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <ContactOffices />
    </SiteShell>
  );
}
