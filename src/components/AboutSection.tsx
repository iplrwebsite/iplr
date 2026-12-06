import { useState, useEffect } from "react";
import { CoreTeamMemberCard } from "./CoreTeamMemberCard";
import { supabase } from "@/integrations/supabase/client";

interface TeamMemberImage {
  name: string;
  image_url: string;
}

interface FounderMessage {
  id: string;
  message: string;
  image_url: string | null;
  image_alt: string | null;
  updated_at: string;
}

const AboutSection = () => {
  const [teamMemberImages, setTeamMemberImages] = useState<TeamMemberImage[]>([]);
  const [foundersMessage, setFoundersMessage] = useState<FoundersMessage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const coreTeamMembers = [
    {
      name: "Samaviya Sajjad",
      title: "Founder & Research Director",
      description: "Samaviya Sajjad is the Founder and Research Director of the Institute of Policy and Law Reform (IPLR), which she founded in 2019. She is an Advocate of the High Court and holds an LL.M. from the University of California, Berkeley. Samaviya has worked with institutions including RIAA Barker Gillette, Lahore Transport Company and UC Berkeley’s Law Clinic, where she contributed to an observation report on the Convention Against Torture submitted to the United Nations Human Rights Council. She has also gained experience at the United Nations in New York, contributing to reports and legal memoranda on peacekeeping and political and legal affairs. She has taught Legal Reasoning as visiting faculty at LUMS and appears regularly on national television to discuss legal rights, environmental law and sustainability. At IPLR, she leads research on environmental governance and textile waste, and runs training programmes, workshops and awareness campaigns, including the Green Ambassadors Program across 35 schools, which empowers students to eliminate single-use plastic from their school canteens."
    },
    {
      name: "Deeya Farukh Niaz",
      title: "Head of Litigation Department",
      description: "Deeya is a graduate of University of Law, London, UK. A dedicated advocate specializing in human rights, environmental law, and corporate litigation. She is an Advocate of the High Court Pakistan and leads IPLR's Litigation Department, managing legal strategies, petitions, and pro bono litigation and policy advocacy efforts. Deeya has successfully initiated legal collaborations with the Lahore Development Authority for dust control policies and played a significant role in IPLR's Fast Fashion Waste Initiative."
    },
    {
      name: "Sundus Rauf",
      title: "Senior Research Associate - Legal & Policy Development, PhD Candidate in Forensic Science",
      description: "An experienced legal researcher and academic with a strong background in criminology, human rights law, and legal reform. She has been deeply involved in policy analysis, legislative drafting, and advocacy for social and environmental justice. Over the years, she has contributed to research on climate change policy, global warming impacts, and legal frameworks for environmental protection. She focuses on policy development, legislative analysis, and legal consultancy, particularly in areas concerning human rights, environmental law, and corporate governance. Sundus has also presented her research at national and international conferences, solidifying her expertise in legal policy development and reform."
    },
    {
      name: "Laiba Bashir",
      title: "Senior Research Associate - Environmental Policy & Sustainability",
      description: "An environmental engineer specializing in climate action, sustainability, and environmental impact assessments. With experience in green energy solutions, urban sustainability projects, and eco-friendly corporate strategies, she brings a technical and research-driven approach to sustainability initiatives. She has played a key role in researching E-bike feasibility in Pakistan's delivery sector and assessing sustainable business models for urban development. Laiba's work focuses on environmental policy research, corporate sustainability assessments, and sustainable business integration strategies, with an emphasis on helping businesses transition toward eco-conscious practices."
    },
    {
      name: "Ayesha Imam",
      title: "Research Associate",
      description: "A research associate at IPLR for the past two years, Ayesha has played a key role in researching various environmental aspects, including fast fashion waste, E-bikes, and smog. She has provided insights for consultancy projects and collaborated on the preparation of consultancy documents for sustainability initiatives. Known for her efficiency, Ayesha delivers high-quality research under tight deadlines, often producing in-depth analyses within minutes when needed."
    },
    {
      name: "Ume Rubab",
      title: "Research Associate - Legal & Policy Initiatives",
      description: "A dedicated legal researcher and active member of IPLR's research team. She has contributed extensively to IPLR's projects, including the Canteen Plastic Initiative and other sustainability-driven policy reforms. Ume plays an important role in IPLR's Annual Environmental Boot Camp, where she helps onboard participants and facilitates engagement between students and expert mentors. She has also accompanied IPLR's leadership in national television interviews, contributing to discussions on policy and environmental law."
    }
  ];

  const fetchTeamMemberImages = async () => {
    try {
      const { data, error } = await supabase
        .from('team_member_images')
        .select('*');

      if (error) throw error;
      setTeamMemberImages(data || []);
    } catch (error) {
      console.error('Error fetching team member images:', error);
    }
  };

  const fetchFoundersMessage = async () => {
    try {
      const { data, error } = await supabase
        .from('founders_message')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 is "not found" error
        throw error;
      }

      if (data) {
        setFoundersMessage(data);
      }
    } catch (error) {
      console.error('Error fetching founders message:', error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      await Promise.all([
        fetchTeamMemberImages(),
        fetchFoundersMessage()
      ]);
      setIsLoading(false);
    };

    loadData();
  }, []);

  const getImageForMember = (memberName: string) => {
    const imageData = teamMemberImages.find(img => img.name === memberName);
    return imageData?.image_url;
  };

  return (
    <section id="about" className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-academic font-bold text-foreground mb-6">
            About IPLR
          </h2>
          <div className="w-24 h-px bg-foreground mx-auto mb-8"></div>
          <p className="text-lg font-body text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            The Institute of Policy and Law Reform (IPLR) is a legal and policy research institute based in Lahore, working on environmental law, textile waste and human rights. We analyse Pakistani and international laws and regulations, identify the gaps in how they are applied, and publish research and policy recommendations. Alongside our research, we run training programmes and fellowships, including our annual Environmental Boot Camp, and work to make legal knowledge accessible to students, professionals and communities across Pakistan.

          </p>
        </div>

        <div className="mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-academic font-semibold text-foreground mb-4">
              Our Mission
            </h3>
            <p className="font-body text-foreground/80 leading-relaxed">
              We strive to bridge the gap between law and the people it is meant to serve, by turning complex environmental and human rights frameworks into practical solutions for Pakistan.
            </p>
          </div>
        </div>

        {/* Founders Message Section */}
        {foundersMessage && (
          <div className="mb-16">
            <div className="bg-background/50 border border-border rounded-lg p-8">
              <h3 className="text-2xl font-academic font-semibold text-foreground mb-6 text-center">
                Founder’s Message
              </h3>
              <div className="w-16 h-px bg-foreground mx-auto mb-6"></div>
              
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                {foundersMessage.image_url && (
                  <div className="flex-shrink-0 w-full lg:w-1/3">
                    <img
                      src={foundersMessage.image_url}
                      alt={foundersMessage.image_alt || "Founders message image"}
                      className="w-full h-auto max-w-sm mx-auto lg:mx-0 rounded-lg shadow-lg object-cover"
                    />
                  </div>
                )}
                
                <div className="flex-1 text-center">
                  <p className="font-body text-foreground/80 leading-relaxed max-w-4xl mx-auto">
                    {foundersMessage.message.replace(/\b2021\b/g, "2019")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Core Team Members Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-academic font-bold text-foreground mb-4">Our Core Team</h3>
            <div className="w-16 h-px bg-foreground mx-auto mb-6"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Meet the dedicated professionals who drive our mission forward through their expertise and commitment to legal reform and policy development.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {coreTeamMembers.map((member, index) => (
              <CoreTeamMemberCard
                key={index}
                name={member.name}
                title={member.title}
                description={member.description}
                imageUrl={getImageForMember(member.name)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
