import { config } from "@/lib/config";
import { Cpu, ShieldCheck, Clock, BarChart2, Layers, TrendingUp, LucideProps } from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";

const iconMap: Record<string, ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>> = {
  Cpu,
  ShieldCheck,
  Clock,
  BarChart2,
  Layers,
  TrendingUp,
};

const featureColors = [
  { bg: "rgba(0,82,204,0.08)", icon: "#0052CC", border: "rgba(0,82,204,0.12)" },
  { bg: "rgba(0,168,143,0.08)", icon: "#00A88F", border: "rgba(0,168,143,0.12)" },
  { bg: "rgba(245,166,35,0.08)", icon: "#F5A623", border: "rgba(245,166,35,0.12)" },
  { bg: "rgba(0,82,204,0.08)", icon: "#0052CC", border: "rgba(0,82,204,0.12)" },
  { bg: "rgba(0,168,143,0.08)", icon: "#00A88F", border: "rgba(0,168,143,0.12)" },
  { bg: "rgba(245,166,35,0.08)", icon: "#F5A623", border: "rgba(245,166,35,0.12)" },
];

const steps = [
  { number: "01", title: "Book a free strategy call", desc: "We learn your goals, income targets, and risk comfort." },
  { number: "02", title: "We build your engine", desc: "Our team designs your personalized income strategy — no input needed from you." },
  { number: "03", title: "Go live in 30 days", desc: "Your income engine launches and starts generating returns." },
  { number: "04", title: "Watch your income grow", desc: "We optimize monthly. You get reports and deposits — nothing else." },
];

export function Features() {
  return (
    <>
      {/* Features Grid */}
      <section id="features" className="py-24 bg-[#F7FAFC]">
        <div className="max-w-6xl mx-auto px-6">
          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#0052CC]/10 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#0052CC]" />
              <span className="text-[#0052CC] text-sm font-semibold">Why Runfree Capital</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-black text-gray-900 leading-tight">
              Everything handled.{" "}
              <span className="gradient-text">Nothing left to you.</span>
            </h2>
            <p className="text-gray-500 mt-4 text-lg leading-relaxed">
              We built Runfree for the professional who has no time — and no patience — for complicated financial products.
            </p>
          </div>

          {/* Features grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {config.features.map((feature, i) => {
              const Icon = iconMap[feature.icon] || Cpu;
              const color = featureColors[i % featureColors.length];
              return (
                <div
                  key={feature.title}
                  className="group relative bg-white rounded-2xl p-8 border hover:shadow-xl transition-all duration-300 cursor-default"
                  style={{ borderColor: color.border }}
                >
                  {/* Top accent line */}
                  <div
                    className="absolute top-0 left-8 right-8 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: color.icon }}
                  />
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all group-hover:scale-110"
                    style={{ background: color.bg }}
                  >
                    <Icon className="w-7 h-7" style={{ color: color.icon }} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 font-heading">{feature.title}</h3>
                  <p className="text-gray-500 mt-2 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works — Steps */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-[#00A88F]/10 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#00A88F]" />
              <span className="text-[#00A88F] text-sm font-semibold">The Process</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-black text-gray-900 leading-tight">
              From zero to{" "}
              <span className="text-[#F5A623]">passive income</span>
              <br />in four steps
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.number} className="relative">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gray-200 z-0" style={{ width: 'calc(100% - 2rem)' }} />
                )}
                <div className="relative z-10">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 font-black text-xl font-heading text-white shadow-lg"
                    style={{ background: 'linear-gradient(135deg, #0052CC, #00A88F)' }}
                  >
                    {step.number}
                  </div>
                  <h3 className="text-base font-bold text-gray-900 font-heading">{step.title}</h3>
                  <p className="text-gray-500 text-sm mt-2 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA in the middle of features */}
          <div className="mt-16 text-center">
            <a
              href="/signup"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white transition-all hover:opacity-90 hover:shadow-xl hover:shadow-blue-500/25 active:scale-95"
              style={{ background: 'linear-gradient(135deg, #0052CC, #0066ff)' }}
            >
              Book Your Free Strategy Call
              <span className="text-white/70 text-sm font-normal">— No obligation</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
