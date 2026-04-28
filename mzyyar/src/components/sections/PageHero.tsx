import { ReactNode } from "react";

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}

const PageHero = ({ eyebrow, title, description, children }: PageHeroProps) => {
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden />
      <div
        className="absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-teal/20 blur-3xl"
        aria-hidden
      />
      <div className="container-tight relative py-20 md:py-28">
        <div className="max-w-3xl animate-fade-up">
          {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-white">
            {title}
          </h1>
          {description && (
            <p className="mt-6 text-lg text-white/75 max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
};

export default PageHero;