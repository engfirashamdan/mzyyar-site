import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/consulting-areas", label: "Expertise" },
  { to: "/services", label: "Services" },
  { to: "/impact", label: "Our Impact" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="container-tight flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2" aria-label="MZYYAR home">
          <img
            src={logo}
            alt="MZYYAR Consulting"
            className="h-11 w-auto md:h-12 object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cn(
                  "nav-underline text-sm font-medium transition-colors hover:text-teal",
                  isActive ? "text-teal" : "text-foreground/80"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild variant="teal" size="sm" className="btn-glow">
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          className="lg:hidden text-navy"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container-tight flex flex-col py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "py-3 text-sm font-medium",
                    isActive ? "text-teal" : "text-foreground/80"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Button asChild variant="teal" className="mt-3 w-full">
              <Link to="/contact" onClick={() => setOpen(false)}>
                Contact Us
              </Link>
            </Button>
          </nav>
        </div>
      )}
      {/* Anchor for layout shift on route change */}
      <span data-route={pathname} className="sr-only" />
    </header>
  );
};

export default Navbar;