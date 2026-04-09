import { config } from "@/lib/config";
import { ArrowRight, Play, CheckCircle2, TrendingUp, Shield, Clock } from "lucide-react";

const trustSignals = [
  { icon: CheckCircle2, text: "No investment knowledge needed" },
  { icon: Shield, text: "Volatility-resistant returns" },
  { icon: Clock, text: "Zero time required from you" },
];

const stats = [
  { value: "2,400+", label: "Active clients" },
  { value: "$4.2M+", label: "Monthly income generated" },
  { value: "98.3%", label: "Client retention rate" },
  { value: "4.9★", label: "Average satisfaction" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient noise-overlay" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: '#00A88F' }} />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full blur-3xl" style={{ background: '#F5A623' }} />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            {/* Social proof badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <div className="flex -space-x-1">
                {["SM", "JT", "ER"].map((initials) => (
                  <div key={initials} className="w-6 h-6 rounded-full bg-[#F5A623] flex items-center justify-center text-white text-xs font-bold border-2 border-white/20">
                    {initials[0]}
                  </div>
                ))}
              </div>
              <span className="text-white/90 text-sm font-medium">{config.hero.socialProof}</span>
              <div className="w-2 h-2 rounded-full bg-[#00A88F] animate-pulse" />
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-heading font-black text-white leading-[1.05] tracking-tight">
              Your Money
              <br />
              <span className="text-[#F5A623]">Works.</span>
              <br />
              You Don&apos;t.
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-white/75 mt-6 leading-relaxed max-w-lg">
              {config.hero.subheadline}
            </p>

            {/* Trust signals */}
            <div className="flex flex-col gap-2 mt-8">
              {trustSignals.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-white/80 text-sm">
                  <Icon className="w-4 h-4 text-[#00A88F] flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <a
                href={config.hero.cta.href}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-[#0052CC] bg-white hover:bg-[#F5A623] hover:text-white transition-all duration-300 shadow-xl shadow-black/20 hover:shadow-[#F5A623]/30 active:scale-95"
              >
                {config.hero.cta.text}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={config.hero.secondaryCta.href}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                <div className="relative w-5 h-5">
                  <div className="absolute inset-0 rounded-full bg-white/20 pulse-ring" />
                  <Play className="relative w-5 h-5 fill-white" />
                </div>
                {config.hero.secondaryCta.text}
              </a>
            </div>

            <p className="text-white/50 text-sm mt-4">{config.hero.rating} · No credit card required</p>
          </div>

          {/* Right: Visual cards */}
          <div className="hidden lg:flex flex-col gap-5 items-end">
            {/* Income dashboard card */}
            <div className="glass-card rounded-2xl p-6 w-80 shadow-2xl float-card border border-white/30">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-gray-500 font-medium">Monthly Income</p>
                  <p className="text-3xl font-black text-gray-900 font-heading">$4,820</p>
                </div>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(0,82,204,0.1)' }}>
                  <TrendingUp className="w-6 h-6" style={{ color: '#0052CC' }} />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ background: 'rgba(0,168,143,0.1)', color: '#00A88F' }}>
                  +23.4% this month
                </span>
                <span className="text-xs text-gray-400">vs last month</span>
              </div>
              {/* Mini chart */}
              <div className="mt-4 flex items-end gap-1 h-10">
                {[30, 45, 38, 55, 48, 65, 72, 68, 80, 75, 88, 95].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm transition-all"
                    style={{
                      height: `${h}%`,
                      background: i === 11 ? '#0052CC' : i > 8 ? 'rgba(0,82,204,0.4)' : 'rgba(0,82,204,0.15)'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Notification card */}
            <div className="glass-card rounded-xl p-4 w-72 shadow-xl float-card-delay border border-white/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(0,168,143,0.15)' }}>
                  <CheckCircle2 className="w-5 h-5" style={{ color: '#00A88F' }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Income Deposited</p>
                  <p className="text-xs text-gray-500">$1,240 → Chase ****4821</p>
                </div>
                <span className="ml-auto text-xs text-gray-400">2m ago</span>
              </div>
            </div>

            {/* Engine status card */}
            <div className="glass-card rounded-xl p-5 w-76 shadow-xl border border-white/30">
              <p className="text-xs text-gray-500 font-medium mb-3">Income Engines Active</p>
              {[
                { name: "Dividend Reinvestment", status: "Running", color: "#00A88F" },
                { name: "Real Estate Syndication", status: "Running", color: "#00A88F" },
                { name: "Private Credit Engine", status: "Optimizing", color: "#F5A623" },
              ].map((engine) => (
                <div key={engine.name} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <span className="text-sm text-gray-700 font-medium">{engine.name}</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: engine.color }} />
                    <span className="text-xs font-medium" style={{ color: engine.color }}>{engine.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-10 border-t border-white/10">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-black text-white font-heading stat-number">{value}</p>
              <p className="text-white/60 text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
