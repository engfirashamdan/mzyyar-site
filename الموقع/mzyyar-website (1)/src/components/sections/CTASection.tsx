import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CTASectionProps {
  title?: string;
  description?: string;
  buttonLabel?: string;
  buttonTo?: string;
}

const CTASection = ({
  title = "Ready to engineer your next system of trust?",
  description = "Talk to our consultants about cybersecurity, architecture, or compliance challenges shaping your roadmap.",
  buttonLabel = "Book a Free Discovery Call",
  buttonTo = "/contact",
}: CTASectionProps) => {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="container-tight py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
              {title}
            </h2>
            <p className="mt-5 text-white/70 max-w-2xl leading-relaxed">{description}</p>
          </div>
          <div className="flex lg:justify-end">
            <Button asChild variant="teal" size="lg" className="group">
              <Link to={buttonTo}>
                {buttonLabel}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;