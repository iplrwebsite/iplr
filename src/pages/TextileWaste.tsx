import { Link } from "react-router-dom";

const TextileWaste = () => {
    
  const videos = [
    {
      id: "textile-video-1",
      title: "Lead It Where You Live - IPLR Leadership Initiative",
      file_url: "/TextileWasteVideos/WhatsApp Video 2026-12-03 at 4.49.34 PM.mp4",
      description: "Introducing IPLR's youth leadership initiative and encouraging young people to take action in their communities."
    },
    {
      id: "textile-video-2",
      title: "Rethinking Clothing Waste - Community Workshop",
      file_url: "/TextileWasteVideos/WhatsApp Video 2026-12-03 at 4.49.35 PM (1).mp4",
      description: "A collaborative workshop exploring clothing reuse, sustainable consumption and practical approaches to textile waste."
    },
    {
      id: "textile-video-3",
      title: "IPLR × University of Exeter - Environmental Justice Dialogue",
      file_url: "/TextileWasteVideos/WhatsApp Video 2026-12-03 at 4.49.35 PM (2).mp4",
      description: "Highlights of IPLR's international academic engagement on environmental justice with the University of Exeter."
    },
    {
      id: "textile-video-4",
      title: "The Hidden Environmental Cost of Fast Fashion",
      file_url: "/TextileWasteVideos/WhatsApp Video 2026-12-03 at 4.49.35 PM.mp4",
      description: "Exploring how fast fashion contributes to textile waste, water pollution and environmental pressures in Pakistan."
    },
    {
      id: "textile-video-5",
      title: "Reuse, Recycle, Repair - IPLR at LSPRI",
      file_url: "/TextileWasteVideos/WhatsApp Video 2026-12-03 at 4.49.36 PM.mp4",
      description: "Highlights from an IPLR sustainability session on responsible clothing consumption, reuse and repair."
    }
  ];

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

        {videos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((video) => (
              <div key={video.id} className="space-y-3">
                <video
                  controls
                  preload="metadata"
                  className="w-full rounded-lg"
                  src={video.file_url}
                >
                  Your browser does not support video playback.
                </video>
        
                <h3 className="text-xl font-semibold">
                  {video.title || "Textile Waste Research"}
                </h3>
        
                {video.description && (
                  <p className="text-muted-foreground">
                    {video.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="font-body text-muted-foreground">
            Textile waste research videos will be featured here.
          </p>
        )}
        </section>
      </main>
    </div>
  );
};

export default TextileWaste;
