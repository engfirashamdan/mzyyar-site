import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, MapPin, Users, Globe2, Calendar } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import Reveal from "@/components/Reveal";
import CountUp, { parseStat } from "@/components/CountUp";

interface Job {
  id: string;
  title: string;
  slug: string;
  department: string | null;
  location: string | null;
  employment_type: string | null;
  short_description: string | null;
  created_at: string;
}

const intro = [
  "MZYYAR continuously expands its talent network across engineering, technology, and consulting domains, supporting projects across Jordan, Saudi Arabia, Iraq, Syria, and the wider region.",
  "With a strong track record in workforce deployment and recruitment support, MZYYAR has contributed to multiple engineering and consulting engagements across diverse sectors and geographies.",
];

const stats = [
  { icon: Users, value: "350+", label: "Engineers deployed across Jordan and regional projects" },
  { icon: Briefcase, value: "200+", label: "Roles supported in Jordan across engineering and consulting disciplines" },
  { icon: Globe2, value: "150+", label: "Roles supported across GCC markets" },
];

const archive = [
  {
    year: "2025",
    label: "40+ positions across UAE, Qatar, Oman, Jordan, and Saudi Arabia in engineering, cybersecurity, infrastructure, GRC, and consulting roles.",
  },
  {
    year: "2024",
    label: "35+ positions across Jordan and GCC markets, focused on engineering consulting, supervision, managed services, and technical advisory roles.",
  },
];

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

const Careers = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState("all");

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("jobs")
        .select("id,title,slug,department,location,employment_type,short_description,created_at")
        .eq("active", true)
        .order("created_at", { ascending: false });
      setJobs(data ?? []);
      setLoading(false);
    })();
  }, []);

  const locations = useMemo(() => {
    const s = new Set<string>();
    jobs.forEach((j) => j.location && s.add(j.location));
    return Array.from(s);
  }, [jobs]);

  const filtered = jobs.filter((j) => location === "all" || j.location === location);

  return (
    <>
      <PageHero
        eyebrow="Careers at MZYYAR"
        title="Build your career with MZYYAR across engineering and consulting domains"
        description="MZYYAR continuously expands its talent network across engineering, technology, and consulting domains, supporting projects across Jordan, Saudi Arabia, Iraq, Syria, and the wider region."
      />

      {/* Intro & Stats */}
      <section className="py-16 md:py-20">
        <div className="container-tight">
          <div className="max-w-4xl space-y-4 text-foreground-muted leading-relaxed text-lg">
            {intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {stats.map((s, i) => {
              const p = parseStat(s.value);
              return (
                <Reveal key={s.label} delay={i * 90} className="bg-card border border-border rounded-md p-6 hover-lift">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-teal/10 text-teal">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 font-display text-3xl font-bold text-navy">
                    <CountUp end={p.end} prefix={p.prefix} suffix={p.suffix} decimals={p.decimals} />
                  </div>
                  <p className="mt-2 text-sm text-foreground-muted leading-relaxed">{s.label}</p>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-8 max-w-3xl text-foreground-muted leading-relaxed">
            Active workforce deployment across <span className="font-medium text-foreground">Iraq, Saudi Arabia, Syria, and GCC countries</span>.
            We are committed to engaging qualified professionals who can
            contribute to advisory, supervision, governance, compliance, and
            technical consulting activities within complex and regulated
            environments.
          </p>
        </div>
      </section>

      {/* Active Openings */}
      <section className="bg-background-soft py-16 md:py-20">
        <div className="container-tight">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow mb-3">Active Openings — 2026</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Current opportunities.
              </h2>
            </div>
            {locations.length > 0 && (
              <div className="md:max-w-xs w-full">
                <label className="mb-2 block text-sm font-medium text-foreground">Filter by location</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="all">All locations</option>
                  {locations.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {loading ? (
            <p className="text-center text-foreground-muted py-16">Loading openings…</p>
          ) : filtered.length === 0 ? (
            <div className="rounded-md border border-border bg-card p-10 text-center">
              <Briefcase className="mx-auto h-10 w-10 text-teal mb-4" />
              <h3 className="font-display text-xl text-navy mb-2">
                {jobs.length === 0 ? "No open positions right now" : "No matching positions"}
              </h3>
              <p className="text-foreground-muted">
                {jobs.length === 0
                  ? "We're always interested in talented professionals. Reach out anytime."
                  : "Try adjusting your filter."}
              </p>
            </div>
          ) : (
            <div className="grid gap-5">
              {filtered.map((j, i) => (
                <Reveal
                  as="article"
                  key={j.id}
                  delay={Math.min(i, 6) * 60}
                  className="rounded-md border border-border bg-card p-6 md:p-7 hover-lift"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold text-navy">
                        {j.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-foreground-muted">
                        {j.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" /> {j.location}
                          </span>
                        )}
                        {j.employment_type && (
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="h-3.5 w-3.5" /> {j.employment_type}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" /> Posted on {formatDate(j.created_at)}
                        </span>
                      </div>
                      {j.short_description && (
                        <p className="mt-3 text-sm text-foreground-muted leading-relaxed">
                          <span className="font-semibold text-foreground">Job Summary: </span>
                          {j.short_description}
                        </p>
                      )}
                    </div>
                    <Button asChild variant="teal" className="md:self-center btn-glow">
                      <Link to={`/careers/apply?job=${j.slug}`}>Apply Now</Link>
                    </Button>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Archive */}
      <section className="py-16 md:py-20">
        <div className="container-tight max-w-3xl">
          <span className="eyebrow mb-3">Previous Opportunities — Archive</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
            Past hiring activity.
          </h2>
          <div className="mt-8 space-y-5">
            {archive.map((a) => (
              <div key={a.year} className="bg-card border border-border rounded-md p-6 flex gap-5 items-start">
                <div className="font-display text-3xl font-bold text-teal/80 leading-none">{a.year}</div>
                <p className="text-foreground-muted leading-relaxed">{a.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Careers;
