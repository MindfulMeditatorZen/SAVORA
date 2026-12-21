import { Globe, Mail, Send, X } from "lucide-react";
import { Reveal } from "./animated";

const footerLinks = {
  Company: ["About", "Careers", "Press", "Blog"],
  Explore: ["Restaurants", "Popular Places", "Cuisines", "Cities"],
  Support: ["Help Center", "Contact", "FAQs", "Safety"],
  Legal: ["Privacy", "Terms", "Cookies", "Licenses"],
};

const Footer = () => {
  return (
    <footer className="bg-[#381932] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-2">
            <h2 className="text-2xl font-bold">SAVORA</h2>
            <p className="mt-4 max-w-sm text-sm text-white/80">
              Discover and book the best dining experiences, explore popular
              places, and enjoy authentic flavors across Africa.
            </p>
            <div className="mt-6 flex space-x-3">
              <a
                href="#"
                aria-label="X"
                className="rounded-lg bg-white/10 p-2 transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Website"
                className="rounded-lg bg-white/10 p-2 transition-colors hover:bg-white/20"
              >
                <Globe className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Contact"
                className="rounded-lg bg-white/10 p-2 transition-colors hover:bg-white/20"
              >
                <Send className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Email"
                className="rounded-lg bg-white/10 p-2 transition-colors hover:bg-white/20"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-white/90">
                {category}
              </h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/80 transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 sm:flex-row">
          <p className="text-sm text-white/80">
            © {new Date().getFullYear()} SAVORA. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <a href="#" className="text-white/80 hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="text-white/80 hover:text-white">
              Terms of Service
            </a>
            <a href="#" className="text-white/80 hover:text-white">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;