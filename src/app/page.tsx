import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { Testimonials } from "@/components/landing/testimonials";
import { Pricing } from "@/components/landing/pricing";
import { FAQ } from "@/components/landing/faq";
import { CTA } from "@/components/landing/cta";

// Social proof / logo bar
function TrustBar() {
  const companies = [
    "Goldman Alumni",
    "McKinsey Pros",
    "Google Execs",
    "Law Partners",
    "VC Founders",
    "Tech Directors",
  ];

  return (
    <div className="bg-white border-b border-gray-100 py-6">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-center text-xs text-gray-400 uppercase tracking-widest font-semibold mb-5">
          Trusted by professionals from
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8">
          {companies.map((company) => (
            <span
              key={company}
              className="text-gray-300 font-heading font-bold text-sm tracking-wide hover:text-gray-500 transition-colors"
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Features />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
