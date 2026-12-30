import Image from "next/image";

const CLIENTS = [
  {
    name: "Indian Oil Corporation Limited",
    sector: "Oil & Gas",
    logo: "/clients/indian-oil.png",
    width: 500,
    height: 598,
  },
  {
    name: "Bharat Petroleum Corporation Limited",
    sector: "Oil & Gas",
    logo: "/clients/bharat-petroleum.png",
    width: 500,
    height: 627,
  },
  {
    name: "GAIL (India) Limited",
    sector: "Gas & Energy",
    logo: "/clients/gail.png",
    width: 500,
    height: 375,
  },
  {
    name: "Oil & Natural Gas Corporation Limited",
    sector: "Oil & Gas",
    logo: "/clients/ongc.png",
    width: 500,
    height: 500,
  },
  {
    name: "Hindustan Petroleum Corporation Limited",
    sector: "Oil & Gas",
    logo: "/clients/hindustan-petroleum.png",
    width: 500,
    height: 636,
  },
  {
    name: "Plastic Products Company",
    sector: "Manufacturing",
    logo: "/clients/plastic-products.png",
    width: 200,
    height: 87,
  },
] as const;

function ClientCard({
  client,
}: {
  client: (typeof CLIENTS)[number];
}) {
  return (
    <li className="flex w-[248px] shrink-0 items-center gap-4 rounded-2xl border border-[#E7DCD2] bg-white px-4 py-3.5 shadow-[0_4px_16px_rgba(21,40,73,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FC6503]/45 hover:shadow-[0_10px_24px_rgba(21,40,73,0.09)] sm:w-[292px] sm:gap-5 sm:px-5 sm:py-4">
      <span className="flex h-[64px] w-[76px] shrink-0 items-center justify-center sm:h-[72px] sm:w-[86px]">
        <Image
          src={client.logo}
          alt=""
          width={client.width}
          height={client.height}
          className="max-h-full max-w-full object-contain"
        />
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] font-semibold leading-[1.35] text-[#152849] sm:text-[14px]">
          {client.name}
        </span>
        <span className="mt-1 block text-[11px] font-normal uppercase tracking-[0.08em] text-[#7A716A]">
          {client.sector}
        </span>
      </span>
    </li>
  );
}

export function ClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="w-full overflow-hidden border-b border-[#EFE3D8] bg-[#FFF9F4] py-10 sm:py-12"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <span
            data-reveal
            className="inline-flex items-center rounded-full border border-[#E7D8CB] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-orange"
          >
            Our Clients
          </span>
          <h2
            id="clients-heading"
            data-reveal
            className="mt-3 text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849] sm:text-[34px] lg:text-[36px]"
          >
            Trusted by Industry Leaders
          </h2>
          <p
            data-reveal
            className="mt-2.5 max-w-[620px] text-[14.5px] leading-[1.6] text-[#5B5550] sm:text-[15.5px]"
          >
            We are proud to support leading public and private sector
            organisations with dependable safety, electrical, mechanical, and
            civil solutions.
          </p>
        </div>
      </div>

      <div
        className="clients-marquee relative mt-7 w-full sm:mt-9"
        role="region"
        aria-label="Client organisations we work with"
      >
        <div className="clients-marquee-track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5"
            >
              {CLIENTS.map((client) => (
                <ClientCard key={`${copy}-${client.name}`} client={client} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
