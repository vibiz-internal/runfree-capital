import { config } from "@/lib/config";
import { ArrowRight, Calendar, CheckCircle } from "lucide-react";

const perks = [
  "Free 30-minute strategy call",
  "No credit card required",
  "Custom income engine plan",
  "Cancel anytime",
];

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl" style={{ background: '#F5A623' }} />
      </div>
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Label */}
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-8">
          <Calendar className="w-4 h-4 text-[#F5A623]" />
          <span className="text-white/90 text-sm font-medium">Free strategy call — 30 minutes, no obligation</span>
        </div>

        {/* Headline */}
        <h2 className="text-4xl md:text-6xl font-heading font-black text-white leading-tight">
          Ready to let your
          <br />
          <span className="text-[#F5A623]">money work for you?</span>
        </h2>

        {/* Subheadline */}
        <p className="text-white/70 text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
          Join {config.hero.socialProof?.replace("Trusted by ", "") || "2,400+ professionals"} who have already freed themselves from the grind. Your income engine is waiting.
        </p>

        {/* Perks */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
          {perks.map((perk) => (
            <div key={perk} className="flex items-center gap-2 text-white/80 text-sm">
              <CheckCircle className="w-4 h-4 text-[#00A88F]" />
              <span>{perk}</span>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <a
            href="/signup"
            className="group inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl text-lg font-black text-[#0052CC] bg-white hover:bg-[#F5A623] hover:text-white transition-all duration-300 shadow-2xl shadow-black/25 hover:shadow-[#F5A623]/40 active:scale-95"
          >
            {config.hero.cta.text}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#features"
            className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl text-lg font-semibold text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-300"
          >
            Learn More First
          </a>
        </div>

        {/* Urgency note */}
        <p className="text-white/40 text-sm mt-6">
          Strategy call slots are limited. Book yours before they fill up.
        </p>
      </div>
    </section>
  );
}
