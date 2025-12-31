export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="bg-navy text-white">
        <div className="max-w-7xl mx-auto px-6 py-32">
          <h1 className="font-serif text-5xl max-w-3xl">
            African-Focused Private Equity.
            <br />Skin in the Game.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-200">
            Growth capital and operational partnership for exceptional
            West African businesses in strategic sectors.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="/entrepreneurs"
              className="bg-white text-navy px-6 py-3 rounded-md font-medium"
            >
              For Entrepreneurs
            </a>
            <a
              href="/contact"
              className="border border-white px-6 py-3 rounded-md"
            >
              Contact Us
            </a>
          </div>

          <p className="mt-12 text-sm text-gray-300">
            $20M+ AUM · 3 Portfolio Companies · On-the-ground in Ghana & Nigeria
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-sm text-navy font-semibold mb-3">WHO WE ARE</p>
          <h2 className="font-serif text-3xl mb-6">
            West African Operators with Institutional Discipline
          </h2>
          <p className="text-textMuted mb-4">
            Rohnvest is a Dubai-headquartered private equity firm with a
            corporate office in Ghana and active operations across West Africa.
            We provide growth capital to proven African SMEs in strategic
            sectors.
          </p>
          <p className="text-textMuted">
            Unlike traditional PE firms, our management team co-invests in
            every deal. We are operational partners, not passive capital.
          </p>
        </div>
      </section>

      {/* DIFFERENTIATION */}
      <section className="bg-navy text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-serif text-3xl text-center mb-12">
            What Makes Rohnvest Different
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Skin in the Game",
                text: "Our management team commits capital to every investment. True alignment, not transactional capital.",
              },
              {
                title: "On-the-Ground Expertise",
                text: "We operate from Accra and Lagos. We understand West African business realities firsthand.",
              },
              {
                title: "Operational Partnership",
                text: "Former operators and CEOs bringing governance, strategy, and execution support.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border border-gray-600 p-6 rounded-lg"
              >
                <h3 className="font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="py-24 bg-softGray">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-serif text-3xl mb-10">
            Strategic Sectors Driving West African Growth
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Telecom",
              "Manufacturing & Textiles",
              "Mining & Natural Resources",
              "Oil & Gas",
              "Agriculture",
            ].map((sector) => (
              <div
                key={sector}
                className="bg-white p-6 border border-borderGray rounded-lg"
              >
                <h3 className="font-semibold mb-2">{sector}</h3>
                <p className="text-sm text-textMuted">
                  Proven businesses with regional ambitions and strong
                  operational fundamentals.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

