import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import { Users, Briefcase, Globe2, MapPin, Lock, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import CountUp, { parseStat } from "@/components/CountUp";

const stats = [
  { icon: Users, value: "350+", label: "Engineers deployed across multi-country projects and operations" },
  { icon: Briefcase, value: "200+", label: "Consulting Projects successfully delivered in Jordan" },
  { icon: Globe2, value: "150+", label: "Consulting Projects delivered across GCC countries" },
];

const presence = ["Jordan", "Saudi Arabia", "UAE", "Qatar", "Oman", "Iraq"];

const regional = [
  {
    country: "Saudi Arabia",
    items: [
      "Government-affiliated infrastructure development programs",
      "Projects within the industrial and energy sectors",
    ],
  },
  {
    country: "United Arab Emirates",
    items: [
      "Digital transformation and smart infrastructure initiatives",
      "Semi-government entities in technology and innovation sectors",
    ],
  },
  {
    country: "Qatar",
    items: [
      "Infrastructure and utilities-related projects",
      "Regulatory compliance and systems advisory engagements",
    ],
  },
  {
    country: "Oman",
    items: ["Industrial operations and systems integration projects"],
  },
  {
    country: "Iraq",
    items: [
      "Engineering infrastructure and technical facilities development",
      "Private-sector industrial organizations",
      "Healthcare and medical sector institutions",
      "Pharmaceutical manufacturing and medical supply companies",
      "Development of operational systems and technical infrastructure for healthcare and industrial facilities",
      "Advisory initiatives focused on compliance, quality, and operational improvement within regulated environments",
    ],
  },
];

const jordanClients = [
  "Petra Engineering Industries",
  "Energy & Minerals Regulatory Commission (EMRC)",
  "Jordanian nuclear energy and regulatory authorities",
  "National electricity and energy sector stakeholders",
];

const pharmaServices = [
  "Support for regulatory compliance (e.g., GMP)",
  "Development and optimization of operational systems within pharmaceutical facilities",
  "Technical supervision of infrastructure and systems",
  "Support for validation and quality assurance initiatives",
  "Enhancing operational efficiency within regulated pharmaceutical environments",
];

const environmentalServices = [
  "Environmental compliance advisory",
  "Technical consulting for environmental projects",
  "Evaluation and improvement of sustainability-related systems",
  "Support for environmentally impactful industrial initiatives",
];

const advancedEngineering = [
  "Industrial mechanical systems",
  "Mechatronics and control systems",
  "Integration of engineering and technical systems",
  "Support for industrial and infrastructure-related projects",
];

const managedServicesItems = [
  "Deployment and management of engineering resources across multiple locations",
  "Supervision of outsourced operations and service delivery",
  "SLA development and performance monitoring",
  "Vendor management and coordination",
  "Support for critical infrastructure and operational systems",
];

const regionalImprovements = [
  "Improve operational performance",
  "Develop infrastructure and technical systems",
  "Supervise project execution",
  "Ensure compliance with standards and regulations",
];

const Impact = () => {
  return (
    <>
      <PageHero
        eyebrow="Our Impact & Experience"
        title="A regional footprint built since 2011."
        description="Specialized engineering and technology consulting solutions delivered across Jordan, the GCC, and Iraq."
      />

      {/* Intro */}
      <section className="py-16 md:py-20">
        <div className="container-tight max-w-4xl space-y-5 text-foreground-muted leading-relaxed text-lg">
          <p>
            Since <span className="font-semibold text-foreground">2011</span>, MZYYAR has been delivering
            engineering and technology consulting services in Jordan, providing
            specialized solutions that include planning, assessment, supervision
            of execution, and compliance support.
          </p>
          <p>
            In <span className="font-semibold text-foreground">2020</span>, MZYYAR expanded its operations
            regionally to serve clients across <span className="font-semibold text-foreground">Iraq and the GCC</span>,
            offering engineering and technology consulting, managed services
            support, and engineering outsourcing solutions.
          </p>
        </div>
      </section>

      {/* Key Figures */}
      <section className="bg-background-soft py-16 md:py-20">
        <div className="container-tight">
          <Reveal className="max-w-2xl mb-10">
            <span className="eyebrow mb-3">Key Figures</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
              Measurable consulting impact.
            </h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {stats.map((s, i) => {
              const p = parseStat(s.value);
              return (
                <Reveal key={s.label} delay={i * 90} className="bg-card border border-border rounded-md p-7 hover-lift">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-teal/10 text-teal">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-5 font-display text-4xl font-bold text-navy">
                    <CountUp end={p.end} prefix={p.prefix} suffix={p.suffix} decimals={p.decimals} />
                  </div>
                  <p className="mt-2 text-sm text-foreground-muted leading-relaxed">{s.label}</p>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-8 bg-card border border-border rounded-md p-7">
            <span className="eyebrow mb-3 block">Active Presence</span>
            <div className="flex flex-wrap gap-2">
              {presence.map((p) => (
                <span key={p} className="inline-flex items-center gap-1.5 rounded-md bg-navy text-navy-foreground px-3 py-1.5 text-sm font-medium">
                  <MapPin className="h-3.5 w-3.5" /> {p}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-foreground-muted">
              Multi-sector experience across <span className="font-medium text-foreground">public and private organizations</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Regional Presence */}
      <section className="py-16 md:py-20">
        <div className="container-tight max-w-4xl">
          <span className="eyebrow mb-3">Regional Presence</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
            Supporting organizations across the Middle East.
          </h2>
          <p className="mt-5 text-foreground-muted leading-relaxed text-lg">
            MZYYAR has supported a wide range of engineering and technology
            initiatives across the Middle East, with a focus on helping
            organizations to:
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {regionalImprovements.map((it) => (
              <li key={it} className="flex items-start gap-3 text-foreground/85 bg-card border border-border rounded-md p-4">
                <Check className="h-5 w-5 text-teal mt-0.5 flex-shrink-0" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Jordan */}
      <section className="bg-background-soft py-16 md:py-20">
        <div className="container-tight">
          <span className="eyebrow mb-3">Clients & Experience in Jordan</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
            A strong presence in the Jordanian market.
          </h2>
          <p className="mt-5 text-foreground-muted leading-relaxed text-lg max-w-3xl">
            MZYYAR has a strong presence in the Jordanian market, having worked
            with leading organizations across engineering, regulatory, and
            industrial sectors, in addition to advanced expertise in the
            pharmaceutical and healthcare industries.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="bg-card border border-border rounded-md p-7">
              <h3 className="font-display text-lg font-semibold mb-4">Notable Collaborations</h3>
              <ul className="space-y-3">
                {jordanClients.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-foreground/85">
                    <Check className="h-5 w-5 text-teal mt-0.5 flex-shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card border border-border rounded-md p-7">
              <h3 className="font-display text-lg font-semibold mb-3">Pharmaceutical & Healthcare</h3>
              <p className="text-sm text-foreground-muted leading-relaxed mb-4">
                MZYYAR maintains strong relationships and extensive experience
                with pharmaceutical manufacturers and warehouses in Jordan,
                providing specialized consulting services including:
              </p>
              <ul className="space-y-2.5">
                {pharmaServices.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <Check className="h-4 w-4 text-teal mt-0.5 flex-shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card border border-border rounded-md p-7">
              <h3 className="font-display text-lg font-semibold mb-3">Environmental Sector</h3>
              <p className="text-sm text-foreground-muted leading-relaxed mb-4">
                MZYYAR has contributed to environmental sector projects in
                collaboration with regulatory entities, including the Ministry
                of Environment, through:
              </p>
              <ul className="space-y-2.5">
                {environmentalServices.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <Check className="h-4 w-4 text-teal mt-0.5 flex-shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card border border-border rounded-md p-7">
              <h3 className="font-display text-lg font-semibold mb-3">Advanced Engineering Domains</h3>
              <p className="text-sm text-foreground-muted leading-relaxed mb-4">
                MZYYAR has delivered consulting services in advanced engineering
                domains, particularly in:
              </p>
              <ul className="space-y-2.5">
                {advancedEngineering.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <Check className="h-4 w-4 text-teal mt-0.5 flex-shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Experience */}
      <section className="py-16 md:py-20">
        <div className="container-tight">
          <span className="eyebrow mb-3">Regional Experience (GCC & Iraq)</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
            Engagements across the GCC and Iraq.
          </h2>
          <p className="mt-5 text-foreground-muted leading-relaxed text-lg max-w-3xl">
            Due to confidentiality agreements and data protection regulations,
            client identities in the GCC and Iraq are not publicly disclosed.
            However, our experience includes:
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {regional.map((r, i) => (
              <Reveal as="article" key={r.country} delay={i * 70} className="bg-card border border-border rounded-md p-7 hover-lift">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="h-5 w-5 text-teal" />
                  <h3 className="font-display text-lg font-semibold">{r.country}</h3>
                </div>
                <ul className="space-y-2.5">
                  {r.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <Check className="h-4 w-4 text-teal mt-0.5 flex-shrink-0" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Managed Services */}
      <section className="bg-background-soft py-16 md:py-20">
        <div className="container-tight max-w-4xl">
          <span className="eyebrow mb-3">Managed Services & Outsourcing Experience</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
            Structured supervision across engineering and technology.
          </h2>
          <p className="mt-5 text-foreground-muted leading-relaxed text-lg">
            MZYYAR has extensive experience in supporting managed services
            environments and outsourcing models across engineering and
            technology domains, providing structured supervision and advisory
            to ensure efficiency and service quality.
          </p>
          <ul className="mt-6 space-y-3">
            {managedServicesItems.map((it) => (
              <li key={it} className="flex items-start gap-3 text-foreground/85 bg-card border border-border rounded-md p-4">
                <Check className="h-5 w-5 text-teal mt-0.5 flex-shrink-0" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Confidentiality */}
      <section className="py-16 md:py-20">
        <div className="container-tight max-w-3xl">
          <div className="bg-navy text-navy-foreground rounded-md p-8 md:p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-teal/20 text-teal mb-5">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
              Commitment to Confidentiality
            </h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              MZYYAR is committed to maintaining the highest standards of
              confidentiality and data protection across all engagements.
              Detailed client references and case studies can be provided upon
              request, subject to client approvals.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Discuss your next consulting engagement."
        description="Connect with our team to learn how our regional expertise can support your organization."
        buttonLabel="Request Consultation"
      />
    </>
  );
};

export default Impact;
