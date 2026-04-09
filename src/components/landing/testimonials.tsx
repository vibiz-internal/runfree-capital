import { config } from "@/lib/config";
import { Quote } from "lucide-react";

const avatarColors = [
  { bg: "#0052CC", text: "#fff" },
  { bg: "#00A88F", text: "#fff" },
  { bg: "#F5A623", text: "#fff" },
  { bg: "#0052CC", text: "#fff" },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 overflow-hidden" style={{ background: 'linear-gradient(180deg, #F7FAFC 0%, #ffffff 100%)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#F5A623]/10 rounded-full px-4 py-2 mb-6">
            <div className="flex gap-0.5">
              {"★★★★★".split("").map((s, i) => (
                <span key={i} className="text-[#F5A623] text-xs">{s}</span>
              ))}
            </div>
            <span className="text-[#F5A623] text-sm font-semibold">4.9/5 from 800+ verified clients</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-gray-900 leading-tight">
            Real professionals.{" "}
            <span className="gradient-text">Real income.</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Don&apos;t take our word for it — hear from busy professionals who let Runfree do the heavy lifting.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {config.testimonials.map((t, i) => {
            const color = avatarColors[i % avatarColors.length];
            const isLarge = i === 0;
            return (
              <div
                key={t.name}
                className={`relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#0052CC]/20 hover:shadow-xl transition-all duration-300 ${
                  isLarge ? "md:row-span-1" : ""
                }`}
              >
                {/* Quote icon */}
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote className="w-10 h-10 text-[#0052CC] fill-[#0052CC]" />
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-5">
                  {"★★★★★".split("").map((s, j) => (
                    <span key={j} className="text-[#F5A623]">★</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 leading-relaxed text-base relative z-10">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-gray-100">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-black flex-shrink-0 shadow-sm"
                    style={{ background: color.bg, color: color.text }}
                  >
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm font-heading">{t.name}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{t.role}</p>
                  </div>
                  {/* Verified badge */}
                  <div className="ml-auto flex items-center gap-1 bg-[#00A88F]/10 rounded-full px-3 py-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00A88F]" />
                    <span className="text-[#00A88F] text-xs font-semibold">Verified</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom trust bar */}
        <div className="mt-12 py-8 px-10 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-500">All testimonials are from verified Runfree Capital clients.</p>
              <p className="text-xs text-gray-400 mt-1">Results may vary. Past performance does not guarantee future results.</p>
            </div>
            <div className="flex items-center gap-8">
              {[
                { value: "98.3%", label: "Retention" },
                { value: "30 days", label: "To first income" },
                { value: "0 hrs", label: "Your time needed" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p className="text-2xl font-black text-[#0052CC] font-heading">{value}</p>
                  <p className="text-xs text-gray-400">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
