"use client";
import { config } from "@/lib/config";
import { authEnabled } from "@/lib/auth-client";
import { Twitter, Linkedin, Mail } from "lucide-react";

const authPaths = ["/login", "/signup", "/dashboard"];

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "How It Works", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact", href: "mailto:hello@runfreecapital.com" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Disclosures", href: "#" },
    ],
  },
];

export function Footer() {
  const authLinks = authEnabled
    ? config.footer.links
    : config.footer.links.filter((l) => !authPaths.includes(l.href));

  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0052CC, #00A88F)' }}>
                <span className="text-white font-black text-base font-heading">R</span>
              </div>
              <span className="font-heading font-black text-xl text-white">{config.product.name}</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Automated income engines for busy professionals who want freedom without a second job.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { Icon: Twitter, href: "#", label: "Twitter" },
                { Icon: Linkedin, href: "#", label: "LinkedIn" },
                { Icon: Mail, href: "mailto:hello@runfreecapital.com", label: "Email" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-[#0052CC] flex items-center justify-center transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 text-gray-400 hover:text-white" />
                </a>
              ))}
            </div>

            {/* Disclaimer */}
            <p className="text-gray-600 text-xs mt-6 leading-relaxed max-w-xs">
              All investments involve risk. Past performance does not guarantee future results. Runfree Capital is not a registered investment advisor.
            </p>
          </div>

          {/* Footer link sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Auth links if enabled */}
          {authEnabled && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Account</h4>
              <ul className="space-y-3">
                {authLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">{config.footer.copyright}</p>
          {config.footer.builtWith && (
            <p className="text-gray-600 text-xs">{config.footer.builtWith}</p>
          )}
        </div>
      </div>
    </footer>
  );
}
