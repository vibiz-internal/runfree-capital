import { config } from "@/lib/config";
import { Check, Zap } from "lucide-react";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-[#F7FAFC]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#0052CC]/10 rounded-full px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-[#0052CC]" />
            <span className="text-[#0052CC] text-sm font-semibold">Simple Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-gray-900 leading-tight">
            {config.pricing.headline}
          </h2>
          <p className="text-gray-500 mt-4 text-lg">{config.pricing.subheadline}</p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {config.pricing.tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl border transition-all duration-300 ${
                tier.highlighted
                  ? "shadow-2xl shadow-[#0052CC]/20 border-[#0052CC]"
                  : "bg-white border-gray-200 hover:border-[#0052CC]/30 hover:shadow-lg"
              }`}
              style={tier.highlighted ? { background: 'linear-gradient(180deg, #0052CC 0%, #003d99 100%)' } : {}}
            >
              {/* Popular badge */}
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div
                    className="flex items-center gap-1.5 px-5 py-1.5 rounded-full text-xs font-bold text-white shadow-lg"
                    style={{ background: '#F5A623' }}
                  >
                    <Zap className="w-3 h-3 fill-white" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8 flex flex-col flex-1">
                {/* Tier name & description */}
                <div>
                  <h3
                    className={`text-sm font-bold uppercase tracking-wider font-heading ${
                      tier.highlighted ? "text-white/70" : "text-gray-500"
                    }`}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={`text-sm mt-1 ${
                      tier.highlighted ? "text-white/60" : "text-gray-400"
                    }`}
                  >
                    {tier.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mt-6 mb-8 pb-8 border-b" style={{ borderColor: tier.highlighted ? 'rgba(255,255,255,0.15)' : '#e5e7eb' }}>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-5xl font-black font-heading ${tier.highlighted ? "text-white" : "text-gray-900"}`}>
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className={`text-sm ${tier.highlighted ? "text-white/60" : "text-gray-400"}`}>
                        {tier.period}
                      </span>
                    )}
                  </div>
                  <p className={`text-xs mt-2 ${tier.highlighted ? "text-white/50" : "text-gray-400"}`}>
                    Billed monthly · Cancel anytime
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          tier.highlighted ? "bg-white/20" : "bg-[#00A88F]/10"
                        }`}
                      >
                        <Check
                          className="w-3 h-3"
                          style={{ color: tier.highlighted ? '#fff' : '#00A88F' }}
                        />
                      </div>
                      <span className={`text-sm ${tier.highlighted ? "text-white/80" : "text-gray-600"}`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="mt-8">
                  <a
                    href={tier.cta.href}
                    className={`block w-full text-center px-6 py-4 rounded-xl text-sm font-bold transition-all active:scale-95 ${
                      tier.highlighted
                        ? "bg-white text-[#0052CC] hover:bg-[#F5A623] hover:text-white shadow-lg"
                        : "bg-[#0052CC] text-white hover:bg-[#003d99] hover:shadow-lg hover:shadow-[#0052CC]/25"
                    }`}
                  >
                    {tier.cta.text}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-sm text-gray-400 mt-10">
          All plans include a free 30-minute strategy call. No lock-in contracts. Pause or cancel at any time.
        </p>
      </div>
    </section>
  );
}
