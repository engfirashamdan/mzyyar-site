import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import {
  HardHat,
  Server,
  ShieldCheck,
  Cpu,
  ClipboardCheck,
  BadgeCheck,
  Headphones,
  Scale,
  Users,
  Check,
  CircleCheckBig,
} from "lucide-react";
import Reveal from "@/components/Reveal";

interface ServiceItem {
  icon: typeof HardHat;
  title: string;
  description: string;
  items: string[];
  outcome: string;
}

interface ServiceCategory {
  number: string;
  title: string;
  services: ServiceItem[];
}

const categories: ServiceCategory[] = [
  {
    number: "01",
    title: "Engineering & Project Services",
    services: [
      {
        icon: HardHat,
        title: "Engineering Advisory & Project Supervision",
        description:
          "We provide specialized engineering consulting and supervision services to ensure projects are executed according to specifications, standards, and timelines.",
        items: [
          "Technical design review and validation",
          "Site supervision and progress monitoring",
          "Quality assurance and compliance verification",
          "Coordination between stakeholders and contractors",
          "Risk identification and mitigation",
        ],
        outcome:
          "Improved project quality, controlled risks, and successful delivery aligned with design and standards.",
      },
      {
        icon: Users,
        title: "Resident Engineering & On-Site Support",
        description:
          "We deploy qualified engineering consultants on-site to provide continuous supervision, coordination, and technical advisory throughout project execution.",
        items: [
          "On-site engineering supervision",
          "Daily monitoring and reporting",
          "Contractor support and coordination",
          "Issue tracking and resolution advisory",
          "Compliance and quality monitoring",
        ],
        outcome:
          "Enhanced control over project execution, improved communication, and reduced operational risks.",
      },
    ],
  },
  {
    number: "02",
    title: "Technology & Cybersecurity Consulting",
    services: [
      {
        icon: Server,
        title: "Technology Infrastructure Consulting",
        description:
          "We design and assess scalable, secure, and high-performance IT infrastructures aligned with business and operational requirements.",
        items: [
          "Network architecture design (LAN/WAN/WLAN)",
          "Data center and cloud infrastructure planning",
          "Physical and digital infrastructure assessment",
          "Security systems integration advisory",
          "Infrastructure performance optimization",
        ],
        outcome:
          "Reliable, scalable, and secure infrastructure supporting business growth.",
      },
      {
        icon: ShieldCheck,
        title: "Cybersecurity Consulting",
        description:
          "We provide risk-based cybersecurity consulting to protect systems, data, and operations through governance, strategy, and supervision.",
        items: [
          "Cybersecurity risk and gap assessment",
          "Security strategy and roadmap development",
          "Governance and policy framework design",
          "Incident response planning",
          "Supervision of security implementation",
        ],
        outcome:
          "Stronger security posture, reduced risk exposure, and improved resilience.",
      },
      {
        icon: Cpu,
        title: "IT/OT Integration & Digital Transformation",
        description:
          "We support organizations in integrating IT and operational technologies and developing structured digital transformation roadmaps.",
        items: [
          "IT/OT systems integration advisory",
          "Operational readiness assessment",
          "Digital transformation strategy",
          "Industrial systems optimization",
          "Technology roadmap development",
        ],
        outcome:
          "Efficient operations, improved system integration, and accelerated digital transformation.",
      },
    ],
  },
  {
    number: "03",
    title: "Governance, Risk & Compliance",
    services: [
      {
        icon: Scale,
        title: "Governance, Risk & Compliance (GRC)",
        description:
          "We help organizations establish governance structures, manage risks, and ensure compliance with international standards and regulatory requirements.",
        items: [
          "GRC framework design",
          "Enterprise risk management",
          "Compliance assessment and gap analysis",
          "Policy and procedure development",
          "Internal audit support",
          "Supervision of GRC implementation",
        ],
        outcome:
          "Stronger governance, controlled risks, and full regulatory compliance.",
      },
      {
        icon: ClipboardCheck,
        title: "Validation & Regulatory Compliance",
        description:
          "We ensure that systems and processes meet technical, regulatory, and quality standards.",
        items: [
          "Computer system validation (CSV)",
          "ERP and CRM systems validation",
          "Quality management system validation",
          "Compliance audits and assessments",
          "Regulatory readiness support",
        ],
        outcome:
          "Validated systems, reduced compliance risks, and audit readiness.",
      },
      {
        icon: BadgeCheck,
        title: "ISO & Management Systems Consulting",
        description:
          "We support organizations in developing, implementing, and achieving ISO certifications and management system excellence.",
        items: [
          "ISO system design and implementation",
          "Documentation and policy development",
          "Internal audits and gap analysis",
          "Certification readiness support",
          "Continuous improvement advisory",
        ],
        outcome:
          "Certified management systems and improved operational efficiency.",
      },
      {
        icon: Headphones,
        title: "Managed Services Governance",
        description:
          "We provide advisory and supervision for managed services to ensure efficient, high-quality service delivery aligned with business objectives.",
        items: [
          "Managed services strategy and operating model",
          "SLA definition and performance monitoring",
          "Vendor evaluation and management",
          "Service quality assessment",
          "Supervision of outsourced services",
        ],
        outcome:
          "Optimized service performance, improved quality, and controlled operational costs.",
      },
    ],
  },
];

const Services = () => {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Our Consulting Services"
        description="We provide specialized engineering and technology consulting services with a strong focus on advisory, assessment, and supervision of execution."
      />

      {categories.map((cat, ci) => (
        <section
          key={cat.number}
          className={ci % 2 === 0 ? "py-16 md:py-20" : "bg-background-soft py-16 md:py-20"}
        >
          <div className="container-tight">
            <div className="mb-10 flex items-end gap-5">
              <span className="font-display text-5xl md:text-6xl font-bold text-teal/30 leading-none">
                {cat.number}
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold leading-tight">
                {cat.title}
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {cat.services.map((s, i) => (
                <Reveal
                  as="article"
                  key={s.title}
                  delay={i * 90}
                  className="bg-card border border-border rounded-md p-7 md:p-8 hover-lift flex flex-col"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-teal/10 text-teal">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm text-foreground-muted leading-relaxed">
                    {s.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-2.5 text-sm">
                        <Check className="h-4 w-4 text-teal mt-0.5 flex-shrink-0" />
                        <span className="text-foreground/85">{it}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-5 border-t border-border flex items-start gap-2.5">
                    <CircleCheckBig className="h-4 w-4 text-teal mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-foreground/85">
                      <span className="font-semibold">Outcome: </span>
                      {s.outcome}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CTASection
        title="Looking for the right service mix?"
        description="Share your objectives and we'll propose a tailored consulting engagement aligned to your business."
        buttonLabel="Request Consultation"
      />
    </>
  );
};

export default Services;
