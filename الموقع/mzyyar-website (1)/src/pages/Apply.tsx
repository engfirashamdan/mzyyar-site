import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";
import { z } from "zod";
import PageHero from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface JobLite {
  id: string;
  title: string;
  slug: string;
  location: string | null;
}

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_FILE_BYTES = 5 * 1024 * 1024;

const optionalStr = (max: number) =>
  z.string().trim().max(max).optional().or(z.literal("").transform(() => undefined));

const optionalUrl = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .url({ message: "Must be a valid URL (start with https://)" })
    .optional()
    .or(z.literal("").transform(() => undefined));

const applicationSchema = z.object({
  full_name: z.string().trim().min(1, "Full name is required").max(200),
  email: z.string().trim().email("Invalid email").max(320),
  phone: z.string().trim().min(3, "Phone number is required").max(50),
  country: optionalStr(100),
  city: optionalStr(100),
  current_position: optionalStr(200),
  years_experience: optionalStr(20),
  area_of_expertise: optionalStr(200),
  preferred_location: optionalStr(200),
  availability: optionalStr(200),
  linkedin_url: optionalUrl(500),
  portfolio_url: optionalUrl(500),
  cover_letter: optionalStr(5000),
});

const Apply = () => {
  const [params] = useSearchParams();
  const { toast } = useToast();
  const jobSlug = params.get("job") ?? "";

  const [jobs, setJobs] = useState<JobLite[]>([]);
  const [selectedSlug, setSelectedSlug] = useState(jobSlug);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [currentPosition, setCurrentPosition] = useState("");
  const [years, setYears] = useState("");
  const [area, setArea] = useState("");
  const [preferredLoc, setPreferredLoc] = useState("");
  const [availability, setAvailability] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [cv, setCv] = useState<File | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("jobs")
        .select("id,title,slug,location")
        .eq("active", true)
        .order("created_at", { ascending: false });
      setJobs(data ?? []);
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    setSelectedSlug(jobSlug);
  }, [jobSlug]);

  const selectedJob = useMemo(
    () => jobs.find((j) => j.slug === selectedSlug) ?? null,
    [jobs, selectedSlug]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) {
      toast({ title: "Please select a position", variant: "destructive" });
      return;
    }
    const parsed = applicationSchema.safeParse({
      full_name: fullName,
      email,
      phone,
      country,
      city,
      current_position: currentPosition,
      years_experience: years,
      area_of_expertise: area,
      preferred_location: preferredLoc,
      availability,
      linkedin_url: linkedin,
      portfolio_url: portfolio,
      cover_letter: coverLetter,
    });
    if (!parsed.success) {
      toast({
        title: "Please review the form",
        description: parsed.error.errors[0]?.message ?? "Invalid input",
        variant: "destructive",
      });
      return;
    }
    if (cv) {
      if (!ALLOWED_TYPES.includes(cv.type)) {
        toast({
          title: "Invalid CV format",
          description: "Please upload a PDF, DOC, or DOCX file.",
          variant: "destructive",
        });
        return;
      }
      if (cv.size > MAX_FILE_BYTES) {
        toast({
          title: "File too large",
          description: "Maximum CV size is 5MB.",
          variant: "destructive",
        });
        return;
      }
    }

    setSubmitting(true);
    try {
      let cvUrl: string | null = null;
      if (cv) {
        const ext = cv.name.split(".").pop() ?? "pdf";
        const path = `${selectedJob.id}/${crypto.randomUUID()}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("cvs")
          .upload(path, cv, { contentType: cv.type, upsert: false });
        if (upErr) throw upErr;
        cvUrl = path;
      }
      const v = parsed.data;
      const { error: insErr } = await supabase.from("job_applications").insert({
        job_id: selectedJob.id,
        job_title: selectedJob.title,
        full_name: v.full_name,
        email: v.email,
        phone: v.phone,
        country: v.country ?? null,
        city: v.city ?? null,
        current_position: v.current_position ?? null,
        years_experience: v.years_experience ?? null,
        area_of_expertise: v.area_of_expertise ?? null,
        preferred_location: v.preferred_location ?? null,
        availability: v.availability ?? null,
        linkedin_url: v.linkedin_url ?? null,
        portfolio_url: v.portfolio_url ?? null,
        cover_letter: v.cover_letter ?? null,
        cv_url: cvUrl,
      });
      if (insErr) throw insErr;

      supabase.functions
        .invoke("notify-application", {
          body: {
            jobTitle: selectedJob.title,
            fullName: v.full_name,
            email: v.email,
            phone: v.phone,
            yearsExperience: v.years_experience ?? null,
            coverLetter: v.cover_letter ?? null,
          },
        })
        .catch(() => {});

      setSubmitted(true);
      toast({
        title: "Application submitted",
        description: "Thank you. We'll be in touch shortly.",
      });
    } catch (err: any) {
      toast({
        title: "Submission failed",
        description: err.message ?? "Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Apply for Position"
        title={selectedJob ? selectedJob.title : "Apply for a Position"}
        description="Submit your details below. Your information will be reviewed by our recruitment team."
      />

      <section className="py-12 md:py-16">
        <div className="container-tight max-w-3xl">
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 text-sm text-teal hover:underline mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> Back to careers
          </Link>

          {submitted ? (
            <div className="rounded-md bg-card border border-border p-10 text-center">
              <h2 className="font-display text-2xl text-navy mb-3">Thank you!</h2>
              <p className="text-foreground-muted">
                Your application has been submitted. We'll review it and reach
                out if there's a fit.
              </p>
              <Button asChild variant="outline" className="mt-6">
                <Link to="/careers">Back to careers</Link>
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-md bg-card border border-border p-6 md:p-8 space-y-6"
            >
              <div className="space-y-2">
                <Label htmlFor="position">Position *</Label>
                <select
                  id="position"
                  required
                  value={selectedSlug}
                  onChange={(e) => setSelectedSlug(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm h-10"
                  disabled={loading}
                >
                  <option value="">Select a position…</option>
                  {jobs.map((j) => (
                    <option key={j.id} value={j.slug}>
                      {j.title}
                      {j.location ? ` — ${j.location}` : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="full_name">Full Name *</Label>
                  <Input id="full_name" required value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={200} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} maxLength={320} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={50} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country of Residence</Label>
                  <Input id="country" value={country} onChange={(e) => setCountry(e.target.value)} maxLength={100} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} maxLength={100} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="current_position">Current Position</Label>
                  <Input id="current_position" value={currentPosition} onChange={(e) => setCurrentPosition(e.target.value)} maxLength={200} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="years">Years of Experience</Label>
                  <Input id="years" value={years} onChange={(e) => setYears(e.target.value)} placeholder="e.g. 5" maxLength={20} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="area">Area of Expertise</Label>
                  <Input id="area" value={area} onChange={(e) => setArea(e.target.value)} maxLength={200} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="preferred_location">Preferred Work Location</Label>
                  <Input id="preferred_location" value={preferredLoc} onChange={(e) => setPreferredLoc(e.target.value)} maxLength={200} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="availability">Availability / Notice Period</Label>
                  <Input id="availability" value={availability} onChange={(e) => setAvailability(e.target.value)} maxLength={200} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="linkedin">LinkedIn Profile</Label>
                  <Input id="linkedin" type="url" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} placeholder="https://linkedin.com/in/…" maxLength={500} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="portfolio">Portfolio / Certifications Link</Label>
                  <Input id="portfolio" type="url" value={portfolio} onChange={(e) => setPortfolio(e.target.value)} placeholder="https://…" maxLength={500} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cover_letter">Cover Letter or Additional Notes</Label>
                <Textarea
                  id="cover_letter"
                  rows={5}
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  maxLength={5000}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cv">Upload Resume / CV (PDF, DOC, or DOCX — max 5MB)</Label>
                <Input
                  id="cv"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(e) => setCv(e.target.files?.[0] ?? null)}
                />
              </div>

              <div className="flex items-start gap-3 rounded-md bg-background-soft border border-border p-4">
                <Lock className="h-5 w-5 text-teal mt-0.5 flex-shrink-0" />
                <p className="text-sm text-foreground-muted leading-relaxed">
                  Your information will be treated confidentially and used
                  solely for recruitment and evaluation purposes.
                </p>
              </div>

              <Button type="submit" variant="teal" size="lg" className="w-full" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit Application"}
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
};

export default Apply;
