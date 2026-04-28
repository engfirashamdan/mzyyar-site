import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, Send } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import contactImage from "@/assets/contact-image.jpg";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  company: z.string().trim().min(1, "Company is required").max(120),
  message: z.string().trim().min(1, "Message is required").max(1500),
});

const Contact = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      company: String(fd.get("company") || ""),
      message: String(fd.get("message") || ""),
    };
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      toast({
        title: "Please review the form",
        description: parsed.error.issues[0]?.message ?? "Some fields are missing.",
        variant: "destructive",
      });
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast({
        title: "Message received",
        description: "Thank you. An MZYYAR consultant will be in touch shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 600);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Work Together"
        description="We're here to help you drive success in your projects."
      />

      <section className="py-20 md:py-24">
        <div className="container-tight grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          {/* LEFT - Contact info */}
          <aside className="space-y-8">
            <div className="overflow-hidden rounded-md border border-border">
              <img
                src={contactImage}
                alt="Modern professional MZYYAR office environment"
                loading="lazy"
                width={1024}
                height={1024}
                className="h-64 w-full object-cover"
              />
            </div>

            <div>
              <span className="eyebrow mb-3">Get in touch</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold leading-tight">
                Speak directly with our consulting team.
              </h2>
            </div>

            <ul className="space-y-5">
              <li>
                <a href="mailto:info@mzyyar.com" className="block transition-colors hover:text-teal">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-teal/10 text-teal">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-foreground-muted">Email</div>
                      <div className="mt-0.5 font-medium text-foreground">info@mzyyar.com</div>
                    </div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-teal/10 text-teal">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-foreground-muted">Phone</div>
                    <div className="mt-0.5 font-medium text-foreground space-y-0.5">
                      <div>
                        <a href="tel:+962775219942" className="hover:text-teal transition-colors">
                          +962 775 219 942
                        </a>
                      </div>
                      <div>
                        <a href="tel:+962796306823" className="hover:text-teal transition-colors">
                          +962 796 306 8237
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </aside>

          {/* RIGHT - Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-card border border-border rounded-md p-8 md:p-10 space-y-5 shadow-soft"
          >
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your full name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="name@company.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" name="company" placeholder="Organization" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Tell us how we can help."
                required
              />
            </div>

            <Button type="submit" variant="teal" size="lg" disabled={submitting} className="w-full md:w-auto">
              {submitting ? "Sending…" : "Send message"}
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;