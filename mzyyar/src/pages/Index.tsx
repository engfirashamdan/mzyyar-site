import { Link } from "react-router-dom";
import {
  ArrowRight,
  HardHat,
  Server,
  ShieldCheck,
  Cpu,
  ClipboardCheck,
  Scale,
  BadgeCheck,
  Users,
  Briefcase,
  Globe2,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import CTASection from "@/components/sections/CTASection";
import heroBg from "@/assets/hero-bg.jpg";
import Reveal from "@/components/Reveal";
import CountUp, { parseStat } from "@/components/CountUp";

const services = [
  { icon: HardHat, title: "Engineering Advisory & Supervision" },
  { icon: Server, title: "Technology & Infrastructure Consulting" },
  { icon: ShieldCheck, title: "Cybersecurity Consulting" },
  { icon: Cpu, title: "IT/OT Integration & Digital Transformation" },
  { icon: Scale, title: "Governance, Risk & Compliance (GRC)" },
  { icon: BadgeCheck, title: "Validation & ISO Consulting" },
];

const impactStats = [
  { icon: Users, value: "350+", label: "Engineers deployed across regional projects" },
  { icon: Briefcase, value: "200+", label: "Consulting Projects delivered in Jordan" },
  { icon: Globe2, value: "150+", label: "Consulting Projects across GCC" },
  { icon: MapPin, value: "6", label: "Active presence: Jordan, UAE, KSA, Qatar, Oman, Iraq" },
];

const Index = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <img
          src={heroBg}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" aria-hidden />
        <div className="absolute inset-0 grid-pattern opacity-30 motion-safe:animate-float-slow" aria-hidden />
        {/* Soft glow behind hero */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-32 h-[36rem] w-[36rem] rounded-full bg-teal/25 blur-3xl motion-safe:animate-glow-pulse"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-teal/10 blur-3xl motion-safe:animate-glow-pulse"
          style={{ animationDelay: "2.5s" }}
        />
        <div className="container-tight relative py-24 md:py-36">
          <div className="max-w-4xl">
            <span className="eyebrow mb-6 animate-fade-up stagger-1 inline-block">Established 2011 · Jordan</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-white animate-fade-up stagger-2">
              Engineering & Technology Consulting with{" "}
              <span className="text-teal">Expert Supervision</span>
            </h1>
            <p className="mt-7 text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed animate-fade-up stagger-3">
              We support organizations in planning, optimizing, and supervising
              the execution of engineering and technology projects, ensuring
              quality, compliance, and measurable performance.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3 animate-fade-up stagger-4">
              <Button asChild variant="teal" size="lg" className="group btn-glow">
                <Link to="/contact">
                  Request Consultation
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="lg" className="btn-glow">
                <Link to="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="py-20 md:py-24 bg-background-soft">
        <div className="container-tight">
          <Reveal className="max-w-2xl mb-12">
            <span className="eyebrow mb-4">Our Impact</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
              A regional footprint built since 2011.
            </h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {impactStats.map((s, i) => {
              const p = parseStat(s.value);
              return (
                <Reveal key={s.label} delay={i * 90} className="bg-card border border-border rounded-md p-6 hover-lift">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-teal/10 text-teal">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-5 font-display text-3xl font-bold text-navy">
                    <CountUp end={p.end} prefix={p.prefix} suffix={p.suffix} decimals={p.decimals} />
                  </div>
                  <p className="mt-2 text-sm text-foreground-muted leading-relaxed">{s.label}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-20 md:py-28">
        <Reveal className="container-tight max-w-4xl">
          <span className="eyebrow mb-4">About MZYYAR</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
            Engineering and technology consulting since 2011.
          </h2>
          <p className="mt-5 text-foreground-muted leading-relaxed text-lg">
            Since 2011, MZYYAR has been delivering engineering and technology
            consulting services in Jordan, supporting organizations through
            structured advisory and supervision of execution.
          </p>
          <p className="mt-4 text-foreground-muted leading-relaxed text-lg">
            In 2020, the company expanded regionally to serve clients across
            Iraq and the GCC, providing consulting, managed services support,
            and engineering outsourcing solutions.
          </p>
          <div className="mt-7">
            <Button asChild variant="ghost" className="text-teal hover:text-teal hover:bg-teal/5 px-0 group">
              <Link to="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="bg-background-soft py-20 md:py-28">
        <div className="container-tight">
          <Reveal className="max-w-2xl mb-14">
            <span className="eyebrow mb-4">Our Consulting Services</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
              Specialized engineering and technology consulting.
            </h2>
            <p className="mt-4 text-foreground-muted leading-relaxed">
              We provide specialized engineering and technology consulting
              services with a strong focus on advisory, assessment, and
              supervision of execution.
            </p>
          </Reveal>

          <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3 rounded-md overflow-hidden border border-border">
            {services.map((s, i) => (
              <Reveal
                key={s.title}
                delay={i * 70}
                className="group relative bg-card p-8 transition-colors hover:bg-background-soft"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-teal/10 text-teal transition-all group-hover:bg-teal group-hover:text-teal-foreground">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-base font-semibold leading-tight">
                  {s.title}
                </h3>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <Button asChild variant="teal" size="lg" className="group btn-glow">
              <Link to="/services">
                Explore All Services
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Start Your Project with Expert Consulting"
        description="Get in touch with our team to discuss your project requirements and discover how we can support your organization."
        buttonLabel="Request Consultation"
      />
    </>
  );
};

export default Index;