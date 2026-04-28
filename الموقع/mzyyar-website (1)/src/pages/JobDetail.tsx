import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Briefcase, Building2, MapPin } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface Job {
  id: string;
  title: string;
  slug: string;
  department: string | null;
  location: string | null;
  employment_type: string | null;
  description: string;
  requirements: string | null;
  responsibilities: string | null;
}

const applicationSchema = z.object({
  full_name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().min(3).max(50),
  years_experience: z.string().trim().max(20).optional(),
  cover_letter: z.string().trim().max(5000).optional(),
});

const ALLOWED_TYPES = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB

const JobDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { toast } = useToast();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [years, setYears] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [cv, setCv] = useState<File | null>(null);

  useEffect(() => {
    if (!slug) return;
    (async () => {
      const { data } = await supabase
        .from("jobs")
        .select("id,title,slug,department,location,employment_type,description,requirements,responsibilities")
        .eq("slug", slug)
        .eq("active", true)
        .maybeSingle();
      setJob(data);
      setLoading(false);
    })();
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!job) return;
    const parsed = applicationSchema.safeParse({
      full_name: fullName, email, phone,
      years_experience: years || undefined,
      cover_letter: coverLetter || undefined,
    });
    if (!parsed.success) {
      toast({ title: "Please review the form", description: parsed.error.errors[0]?.message ?? "Invalid input", variant: "destructive" });
      return;
    }
    if (cv) {
      if (!ALLOWED_TYPES.includes(cv.type)) {
        toast({ title: "Invalid CV format", description: "Please upload a PDF or DOC/DOCX file.", variant: "destructive" });
        return;
      }
      if (cv.size > MAX_FILE_BYTES) {
        toast({ title: "File too large", description: "Maximum CV size is 5MB.", variant: "destructive" });
        return;
      }
    }
    setSubmitting(true);
    try {
      let cvUrl: string | null = null;
      if (cv) {
        const ext = cv.name.split(".").pop() ?? "pdf";
        const path = `${job.id}/${crypto.randomUUID()}.${ext}`;
        const { error: upErr } = await supabase.storage.from("cvs").upload(path, cv, {
          contentType: cv.type,
          upsert: false,
        });
        if (upErr) throw upErr;
        cvUrl = path;
      }
      const { error: insErr } = await supabase.from("job_applications").insert({
        job_id: job.id,
        job_title: job.title,
        full_name: fullName,
        email,
        phone,
        years_experience: years || null,
        cover_letter: coverLetter || null,
        cv_url: cvUrl,
      });
      if (insErr) throw insErr;

      // Fire-and-forget notification
      supabase.functions.invoke("notify-application", {
        body: {
          jobTitle: job.title,
          fullName, email, phone,
          yearsExperience: years || null,
          coverLetter: coverLetter || null,
        },
      }).catch(() => {});

      setSubmitted(true);
      toast({ title: "Application submitted", description: "Thank you. We'll be in touch shortly." });
    } catch (err: any) {
      toast({ title: "Submission failed", description: err.message ?? "Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="container-tight py-32 text-center text-foreground-muted">Loading…</div>;
  if (!job) {
    return (
      <div className="container-tight py-32 text-center">
        <h1 className="font-display text-2xl text-navy mb-4">Position not found</h1>
        <Link to="/careers" className="text-teal hover:underline">← Back to careers</Link>
      </div>
    );
  }

  return (
    <>
      <section className="bg-navy text-white">
        <div className="container-tight py-16 md:py-20">
          <Link to="/careers" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-teal mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to careers
          </Link>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">
            {job.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
            {job.department && <span className="inline-flex items-center gap-1.5"><Building2 className="h-4 w-4" /> {job.department}</span>}
            {job.location && <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {job.location}</span>}
            {job.employment_type && <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4" /> {job.employment_type}</span>}
          </div>
          <Button variant="teal" size="lg" className="mt-8" onClick={() => { setShowForm(true); setTimeout(() => document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" }), 50); }}>
            Apply Now
          </Button>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-tight grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-10">
            <div>
              <h2 className="font-display text-2xl text-navy mb-4">About the role</h2>
              <div className="text-foreground leading-relaxed whitespace-pre-wrap">{job.description}</div>
            </div>
            {job.responsibilities && (
              <div>
                <h2 className="font-display text-2xl text-navy mb-4">Responsibilities</h2>
                <div className="text-foreground leading-relaxed whitespace-pre-wrap">{job.responsibilities}</div>
              </div>
            )}
            {job.requirements && (
              <div>
                <h2 className="font-display text-2xl text-navy mb-4">Requirements</h2>
                <div className="text-foreground leading-relaxed whitespace-pre-wrap">{job.requirements}</div>
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 self-start">
            <div className="rounded-md border border-border bg-background-soft p-6">
              <h3 className="font-display text-lg text-navy mb-2">Ready to apply?</h3>
              <p className="text-sm text-foreground-muted mb-4">
                Send us your CV and a short note about why this role interests you.
              </p>
              <Button variant="teal" className="w-full" onClick={() => { setShowForm(true); setTimeout(() => document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" }), 50); }}>
                Apply Now
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {showForm && (
        <section id="apply-form" className="bg-background-soft py-16 md:py-20">
          <div className="container-tight max-w-2xl">
            {submitted ? (
              <div className="rounded-md bg-card border border-border p-10 text-center">
                <h2 className="font-display text-2xl text-navy mb-3">Thank you!</h2>
                <p className="text-foreground-muted">
                  Your application has been submitted. We'll review it and reach out if there's a fit.
                </p>
                <Button asChild variant="outline" className="mt-6">
                  <Link to="/careers">Back to careers</Link>
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-md bg-card border border-border p-6 md:p-8 space-y-5">
                <div>
                  <h2 className="font-display text-2xl text-navy">Apply for this role</h2>
                  <p className="mt-1 text-sm text-foreground-muted">Position: {job.title}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="full_name">Full name *</Label>
                    <Input id="full_name" required value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={200} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} maxLength={320} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input id="phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={50} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="years">Years of experience</Label>
                    <Input id="years" value={years} onChange={(e) => setYears(e.target.value)} placeholder="e.g. 5" maxLength={20} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cv">Upload CV (PDF or DOC, max 5MB)</Label>
                  <Input id="cv" type="file" accept=".pdf,.doc,.docx" onChange={(e) => setCv(e.target.files?.[0] ?? null)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cover_letter">Cover letter (optional)</Label>
                  <Textarea id="cover_letter" rows={5} value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} maxLength={5000} />
                </div>
                <Button type="submit" variant="teal" size="lg" className="w-full" disabled={submitting}>
                  {submitting ? "Submitting…" : "Submit application"}
                </Button>
              </form>
            )}
          </div>
        </section>
      )}
    </>
  );
};

export default JobDetail;