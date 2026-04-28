import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import {
  BarChart3,
  HardHat,
  Server,
  ShieldCheck,
  Cpu,
  ClipboardCheck,
  BadgeCheck,
  Headphones,
  Scale,
  Check,
} from "lucide-react";
import consultingBg from "@/assets/consulting-bg.jpg";
import Reveal from "@/components/Reveal";

const areas = [
  {
    letter: "A",
    icon: BarChart3,
    title: "Organizational Performance & Strategy",
    description:
      "We support organizations in enhancing operational performance and aligning strategy with business and technological capabilities.",
    items: [
      "Business performance improvement",
      "Strategic planning and transformation",
      "Operational efficiency and optimization",
      "Technology-driven decision support",
    ],
  },
  {
    letter: "B",
    icon: HardHat,
    title: "Engineering Systems & Infrastructure",
    description:
      "We specialize in engineering systems across infrastructure, industrial environments, and technical project ecosystems.",
    items: [
      "Infrastructure systems and facilities",
      "Industrial and engineering environments",
      "Energy and utility systems",
      "Technical project ecosystems",
    ],
  },
  {
    letter: "C",
    icon: Server,
    title: "IT Infrastructure & Digital Systems",
    description:
      "We cover modern IT environments and digital infrastructure that support enterprise operations and scalability.",
    items: [
      "Enterprise IT environments",
      "Data centers and cloud ecosystems",
      "Network and communication systems",
      "Smart infrastructure systems",
    ],
  },
  {
    letter: "D",
    icon: ShieldCheck,
    title: "Cybersecurity & Information Protection",
    description:
      "We focus on protecting digital assets and ensuring resilience against evolving cyber threats.",
    items: [
      "Enterprise cybersecurity environments",
      "Information protection and data security",
      "Security governance and frameworks",
      "Threat-aware operational environments",
    ],
  },
  {
    letter: "E",
    icon: Cpu,
    title: "IT/OT & Industrial Digital Transformation",
    description:
      "We specialize in bridging IT and operational technologies within industrial and complex environments.",
    items: [
      "Industrial systems integration",
      "Smart operations and automation",
      "Digital transformation environments",
      "Connected systems and platforms",
    ],
  },
  {
    letter: "F",
    icon: ClipboardCheck,
    title: "Quality, Validation & Regulatory Environments",
    description:
      "We operate within regulated industries requiring strict validation, compliance, and quality assurance.",
    items: [
      "Regulated systems and processes",
      "Validation-driven environments",
      "Quality and compliance frameworks",
      "Audit and inspection readiness",
    ],
  },
  {
    letter: "G",
    icon: BadgeCheck,
    title: "Management Systems & Standards",
    description:
      "We support organizations working within structured management systems and international standards.",
    items: [
      "ISO-based environments",
      "Integrated management systems",
      "Process governance frameworks",
      "Continuous improvement cultures",
    ],
  },
  {
    letter: "H",
    icon: Headphones,
    title: "Managed Operations & Service Environments",
    description:
      "We focus on environments where services are delivered through structured operational models and external providers.",
    items: [
      "Managed service environments",
      "Outsourced operations ecosystems",
      "Service delivery frameworks",
      "Vendor-driven operations",
    ],
  },
  {
    letter: "I",
    icon: Scale,
    title: "Governance, Risk & Compliance Environments",
    description:
      "We specialize in organizations requiring structured governance, risk control, and regulatory alignment.",
    items: [
      "Enterprise governance structures",
      "Risk-managed environments",
      "Compliance-driven organizations",
      "Regulatory and policy ecosystems",
    ],
  },
];

const ConsultingAreas = () => {
  return (
    <>
      <PageHero
        eyebrow="Expertise / Practice Areas"
        title="Our Expertise Across Engineering & Technology Domains"
        description="We bring deep expertise across engineering, technology, and governance domains, supporting organizations with specialized knowledge and structured advisory approaches."
      />

      <section className="relative py-20 md:py-24">
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url(${consultingBg})` }}
          aria-hidden
        />
        <div className="container-tight relative space-y-6">
          {areas.map((a, i) => (
            <Reveal
              as="article"
              key={a.letter}
              delay={Math.min(i, 5) * 70}
              className="group bg-card border border-border rounded-md p-8 md:p-10 grid gap-8 md:grid-cols-[auto_1fr_1.2fr] md:items-start hover-lift"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-md bg-navy text-navy-foreground transition-colors group-hover:bg-teal">
                  <a.icon className="h-6 w-6" />
                </div>
                <span className="font-display text-3xl font-bold text-teal/80 leading-none mt-1">
                  {a.letter}
                </span>
              </div>
              <div>
                <h2 className="font-display text-xl md:text-2xl font-semibold leading-tight">
                  {a.title}
                </h2>
                <p className="mt-3 text-sm text-foreground-muted leading-relaxed">
                  {a.description}
                </p>
              </div>
              <ul className="space-y-2.5">
                {a.items.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm">
                    <Check className="h-4 w-4 text-teal mt-0.5 flex-shrink-0" />
                    <span className="text-foreground/85">{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection
        title="Looking for a tailored consulting program?"
        description="Tell us about your objectives. We'll respond with a scope of work aligned to your industry and operational context."
        buttonLabel="Contact Us"
      />
    </>
  );
};

export default ConsultingAreas;
