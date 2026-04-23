export default function SaiAgroGlobalMarketsOperationsSection() {
  const marketCards = [
    {
      title: "African Markets",
      desc: "Supporting food and feed demand through structured commodity and distribution channels.",
      image:
        "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Asian Markets",
      desc: "Serving diversified requirements across grains, oils, sugar, and protein categories.",
      image:
        "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "European Markets",
      desc: "Aligned with structured import expectations, documentation, and compliance needs.",
      image:
        "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Middle Eastern Markets",
      desc: "Built for large-scale food supply, private distribution, and recurring trade demand.",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const operations = [
    {
      title: "Documentation Ready",
      desc: "Commercial paperwork and shipment documents aligned for export handling.",
    },
    {
      title: "Market Compliance",
      desc: "Product supply prepared according to destination-market requirements.",
    },
    {
      title: "Packaging Structure",
      desc: "Formats and packing approaches adapted to buyer and cargo needs.",
    },
    {
      title: "Supply Coordination",
      desc: "Delivery planning handled through a structured commercial workflow.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#061006] text-white p-5 md:p-8 lg:p-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="rounded-[38px] border border-white/10 bg-gradient-to-b from-[#102012] to-[#091309] p-6 md:p-8 lg:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.35)]">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Global Market Focus</p>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
              International Trade & Distribution
            </h2>
            <p className="mt-4 text-sm md:text-base leading-7 text-zinc-300">
              A cleaner, stronger section that shows market reach and export readiness without unnecessary text or buttons.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {marketCards.map((card, i) => (
              <article
                key={i}
                className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] shadow-xl transition duration-300 hover:-translate-y-1 hover:border-lime-300/20"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <h3 className="text-2xl font-semibold leading-8 text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-300 min-h-[84px]">
                    {card.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[38px] border border-white/10 bg-gradient-to-b from-[#102012] to-[#091309] p-6 md:p-8 lg:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.35)]">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=80"
                alt="Export logistics and shipping containers"
                className="h-full min-h-[320px] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Compliance & Export Orientation</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-semibold leading-tight">
                Export-Oriented Operations
              </h2>
              <p className="mt-4 max-w-3xl text-sm md:text-base leading-7 text-zinc-300">
                Product handling, documentation, packaging, and delivery planning are structured for international trade requirements and buyer specifications.
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {operations.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-[24px] border border-white/10 bg-black/20 p-5 md:p-6"
                  >
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-zinc-300">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
