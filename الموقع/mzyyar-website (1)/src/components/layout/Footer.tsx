import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container-tight py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" aria-label="MZYYAR home" className="inline-block mb-5 bg-white/95 rounded-md p-2">
              <img src={logo} alt="MZYYAR Consulting" className="h-12 w-auto object-contain" />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              Engineering, technology and strategic consulting for sustainable
              growth.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/about" className="hover:text-teal transition-colors">About</Link></li>
              <li><Link to="/consulting-areas" className="hover:text-teal transition-colors">Expertise</Link></li>
              <li><Link to="/services" className="hover:text-teal transition-colors">Services</Link></li>
              <li><Link to="/impact" className="hover:text-teal transition-colors">Our Impact</Link></li>
              <li><Link to="/careers" className="hover:text-teal transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-teal transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/services" className="hover:text-teal transition-colors">Strategic Consulting</Link></li>
              <li><Link to="/services" className="hover:text-teal transition-colors">Engineering Project Advisory</Link></li>
              <li><Link to="/services" className="hover:text-teal transition-colors">Cybersecurity Consulting</Link></li>
              <li><Link to="/services" className="hover:text-teal transition-colors">ISO Certification</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 text-teal flex-shrink-0" />
                <a href="mailto:info@mzyyar.com" className="hover:text-teal transition-colors">info@mzyyar.com</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 text-teal flex-shrink-0" />
                <div className="space-y-1">
                  <div><a href="tel:+962775219942" className="hover:text-teal transition-colors">+962 775 219 942</a></div>
                  <div><a href="tel:+962796306823" className="hover:text-teal transition-colors">+962 796 306 8237</a></div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 text-teal flex-shrink-0" />
                <span>Jordan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/60">
            © 2026 MZYYAR. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;