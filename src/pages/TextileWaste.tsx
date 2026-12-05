import { Link } from "react-router-dom";

const TextileWaste = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto max-w-5xl px-6 py-16">
        <Link
          to="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Back to Home
        </Link>

        <h1 className="mt-10 mb-8 text-4xl md:text-5xl font-academic font-bold">
          Textile Waste in Pakistan: Our Current Research
        </h1>

        <div className="space-y-6 font-body text-lg leading-relaxed text-foreground/80">
          <p>
            Textiles are Pakistan’s largest export, and the industry employs
            millions of people. Pakistan is also one of the world’s largest
            importers of used clothing. In 2024–25, it imported about 1.1
            million tonnes, worth around US$511 million. This places Pakistan
            at both ends of the global clothing chain: making clothes for the
            world, and receiving a large share of the world’s used clothes.
          </p>

          <p>
            These flows raise legal questions that existing laws were not
            designed to answer. When does a second-hand garment stop being a
            product and become waste? Who is responsible when imported clothing
            cannot be worn again? And how will new rules abroad, such as the
            European Union’s textile regulations and its restrictions on
            exporting waste to non-OECD countries from May 2027, affect
            countries like Pakistan?
          </p>

          <p>
            IPLR’s research addresses these questions in two reports, both
            complete and forthcoming:
          </p>

          <ul className="list-disc pl-6 space-y-4">
            <li>
              <strong>
                The Environmental and Regulatory Crisis of Fast Fashion:
                Governance Gaps in Global Supply Chains
              </strong>
              , which examines the regulatory gaps that allow the costs of
              fast fashion to fall on producing countries.
            </li>

            <li>
              <strong>
                When Reuse Becomes Waste: The Legal Fiction of Reuse in Global
                Textile Trade
              </strong>
              , which examines how used clothing is legally classified in
              receiving countries, with Pakistan, Ghana, Kenya and Chile as
              case studies.
            </li>
          </ul>

          <p>
            Our aim is to give policymakers, industry and communities in
            Pakistan the legal tools to respond, and to bring Pakistan’s
            perspective into international discussions on fair and sustainable
            textile value chains.
          </p>

          <p>
            For research enquiries, contact us at{" "}
            <a
              href="mailto:info@iplr.pk"
              className="underline hover:opacity-70"
            >
              info@iplr.pk
            </a>.
          </p>
        </div>

        <section className="mt-16 border-t border-border pt-10">
          <h2 className="text-3xl font-academic font-bold mb-6">
            Watch
          </h2>

          <p className="font-body text-muted-foreground">
            Textile waste research videos will be featured here.
          </p>
        </section>
      </main>
    </div>
  );
};

export default TextileWaste;
