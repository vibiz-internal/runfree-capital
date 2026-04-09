"use client";
import { config } from "@/lib/config";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left sidebar */}
          <div className="lg:col-span-2">
            <div className="sticky top-28">
              <div className="inline-flex items-center gap-2 bg-[#00A88F]/10 rounded-full px-4 py-2 mb-6">
                <HelpCircle className="w-4 h-4 text-[#00A88F]" />
                <span className="text-[#00A88F] text-sm font-semibold">FAQ</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-heading font-black text-gray-900 leading-tight">
                Questions?
                <br />
                <span className="gradient-text">We&apos;ve got answers.</span>
              </h2>
              <p className="text-gray-500 mt-4 leading-relaxed">
                Everything you need to know about how Runfree Capital works before you book your strategy call.
              </p>

              {/* Contact prompt */}
              <div className="mt-8 p-5 rounded-2xl border border-gray-100 bg-[#F7FAFC]">
                <p className="text-sm text-gray-600 font-medium">Still have questions?</p>
                <p className="text-sm text-gray-400 mt-1">Our advisors are available Mon–Fri, 9am–6pm EST.</p>
                <a
                  href="mailto:hello@runfreecapital.com"
                  className="inline-block mt-3 text-sm font-semibold text-[#0052CC] hover:underline"
                >
                  hello@runfreecapital.com →
                </a>
              </div>
            </div>
          </div>

          {/* Right: FAQ items */}
          <div className="lg:col-span-3 space-y-3">
            {config.faq.map((item, i) => (
              <div
                key={i}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  open === i
                    ? "border-[#0052CC]/30 shadow-lg shadow-[#0052CC]/5"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-start justify-between gap-4 p-6 text-left"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`text-xs font-black font-heading mt-0.5 w-6 flex-shrink-0 ${
                        open === i ? "text-[#0052CC]" : "text-gray-300"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-semibold text-sm leading-snug font-heading ${
                        open === i ? "text-[#0052CC]" : "text-gray-900"
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                      open === i ? "bg-[#0052CC] rotate-180" : "bg-gray-100"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-colors ${open === i ? "text-white" : "text-gray-500"}`}
                    />
                  </div>
                </button>
                {open === i && (
                  <div className="px-6 pb-6 pt-0">
                    <div className="ml-9">
                      <p className="text-gray-600 text-sm leading-relaxed">{item.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
