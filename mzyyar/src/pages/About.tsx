import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import { Compass, Target, Award, Lightbulb, ShieldCheck, BadgeCheck, Handshake, Check, MapPin } from "lucide-react";
import aboutImage from "@/assets/about-image.jpg";

const coreValues = [
  { icon: Award, label: "Professionalism" },
  { icon: Lightbulb, label: "Innovation" },
  { icon: ShieldCheck, label: "Commitment" },
  { icon: BadgeCheck, label: "Quality Excellence" },
  { icon: Handshake, label: "Long-term Partnership" },
];

const approachItems = [
  "Independent and objective advisory",
  "Technical and engineering expertise",
  "Supervision of execution",
  "Alignment with international standards",
  "Focus on measurable outcomes",
];

const presence = [
  "Jordan",
  "Saudi Arabia",
  "United Arab Emirates",
  "Qatar",
  "Oman",
  "Iraq",
];

const About = () => {
  return (
    <>
      <PageHero
        eyebrow="About MZYYAR"
        title={<>About MZYYAR</>}
        description="A specialized engineering and technology consulting firm delivering structured advisory and supervision services across Jordan and the region."
      />

      {/* Vision & Mission */}
      <section className="py-20 md:py-24">
        <div className="container-tight">
          <div className="grid gap-px bg-border border border-border rounded-md overflow-hidden md:grid-cols-2">
            {[
              {
                icon: Compass,
                label: "Vision",
                body: "To be a trusted engineering and technology consulting partner in Jordan and the region, delivering high-quality solutions and expert supervision of project execution.",
              },
              {
                icon: Target,
                label: "Mission",
                body: "To provide engineering and technology consulting services focused on planning, assessment, and supervision of execution, ensuring performance, compliance, and successful project outcomes.",
              },
            ].map((v) => (
              <div key={v.label} className="bg-card p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-navy text-navy-foreground">
                  <v.icon className="h-5 w-5" />
                </div>
                <span className="eyebrow mt-6 block">{v.label}</span>
                <p className="mt-3 text-foreground-muted leading-relaxed text-lg">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-background-soft py-20 md:py-24">
        <div className="container-tight grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow mb-4">Who We Are</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
              Engineering and technology consulting since 2011.
            </h2>
            <div className="mt-5 space-y-4 text-foreground-muted leading-relaxed text-lg">
              <p>
                Since 2011, MZYYAR has been providing engineering and technology
                consulting services in Jordan, supporting organizations in
                improving operational performance, managing risks, and
                delivering projects aligned with technical standards and
                strategic objectives.
              </p>
              <p>
                In 2020, MZYYAR expanded its operations to serve regional
                markets, including Iraq and the GCC, offering consulting,
                managed services advisory, and engineering outsourcing support.
              </p>
              <p>
                Our approach is based on structured methodologies, technical
                expertise, and a strong focus on supervision and measurable
                outcomes.
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-md border border-border">
            <img
              src={aboutImage}
              alt="MZYYAR consulting environment — abstract architectural and engineering composition"
              loading="lazy"
              width={1024}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-24">
        <div className="container-tight">
          <div className="max-w-2xl mb-12">
            <span className="eyebrow mb-3">Core Values</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
              The principles that guide our work.
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {coreValues.map((v) => (
              <div key={v.label} className="bg-card border border-border rounded-md p-6 card-hover">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-teal/10 text-teal">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-base font-semibold leading-tight">{v.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-background-soft py-20 md:py-24">
        <div className="container-tight grid gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-3">Our Approach</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
              Structured, results-driven consulting.
            </h2>
            <p className="mt-5 text-foreground-muted leading-relaxed">
              We deliver our consulting services through a structured and
              results-driven approach.
            </p>
            <ul className="mt-6 space-y-3">
              {approachItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-foreground/85">
                  <Check className="h-5 w-5 text-teal mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="eyebrow mb-3">Our Presence</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
              Across Jordan and the Middle East.
            </h2>
            <p className="mt-5 text-foreground-muted leading-relaxed">
              MZYYAR operates across Jordan and the Middle East, with active
              projects and engagements in:
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {presence.map((p) => (
                <li key={p} className="flex items-start gap-3 text-foreground/85 bg-card border border-border rounded-md p-4">
                  <MapPin className="h-5 w-5 text-teal mt-0.5 flex-shrink-0" />
                  <span className="font-medium">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection
        title="Let's discuss how we can support your objectives."
        description="Connect with our consultants to explore engineering, technology and strategic advisory engagements."
        buttonLabel="Contact Us"
      />
    </>
  );
};

export default About;
