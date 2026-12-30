import { OFFICES } from "@/lib/contact-config";

export function ContactOffices() {
  return (
    <section className="w-full bg-white pb-10 sm:pb-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="rounded-[22px] border border-[#EDE1D5] bg-[#FFF9F4] p-5 sm:p-8 lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
              Our Offices
            </p>
            <h2 className="mt-2 text-[22px] font-semibold leading-tight text-[#152849] sm:text-[26px]">
              Registered &amp; Branch Offices
            </h2>
            <div className="mt-6 space-y-5">
              {OFFICES.map((office) => (
                <div key={office.title}>
                  <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-brand-orange">
                    {office.title}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-[#5B5550]">
                    {office.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[340px] overflow-hidden rounded-[22px] border border-[#E7DCD2] bg-[#FFF9F4] p-2 shadow-[0_12px_34px_rgba(21,40,73,0.06)]">
              <iframe
                title="Koncept Infratech registered office location map"
                src="https://www.google.com/maps?q=Pandey%20Niwas%2C%20Near%20Bablu%20Petroleum%2C%20Banjari%2C%20Gopalganj%2C%20Bihar%20841428&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-full min-h-[324px] w-full rounded-[16px] border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
