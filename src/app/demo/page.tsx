"use client";
import Link from "next/link";
import { useState } from "react";

const whatWeCover = [
  "Your entity structure — entity count, types, jurisdictions, and complexity level",
  "Compliance posture — CTA/BOI filing status, upcoming deadlines, and where the gaps are",
  "Ownership clarity — We'll build a sample of your ownership hierarchy live in the platform",
  "Document organization — How your formation docs and operating agreements map to entities",
  "Your questions — This is a working session. Bring the problems you're trying to solve.",
];

const testimonials = [
  {
    quote: "We found three entities with lapsed CTA compliance during the demo. The demo paid for itself.",
    attribution: "Operations Director, Single-Family Office",
  },
  {
    quote: "I had our estate attorney on the demo call. She asked us to sign up before we even finished.",
    attribution: "Family Office Principal",
  },
];

const objections = [
  {
    objection: "We already use [competitor / spreadsheet / law firm's system].",
    response:
      "Most family offices that switch to NewCo were already using something. We offer a migration pathway: import your existing entity list via CSV, upload your document library in bulk, and we'll help configure the ownership hierarchy. We don't ask you to rebuild from scratch.",
  },
  {
    objection: "We're not sure we have a compliance problem.",
    response:
      "That's the most common thing we hear right before we show someone their entity list. The demo is the audit. You'll know within 30 minutes whether you have gaps.",
  },
  {
    objection: "We need to involve our general counsel before making a decision.",
    response:
      "Bring them to the demo. We offer a second session specifically for legal and compliance reviewers — focused on the CTA/BOI workflow, audit trail, and data handling practices.",
  },
];

export default function DemoPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // In production, wire this to your CRM or email handler
    setSubmitted(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            See NewCo Working With a Structure Like Yours
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            Our demos are working sessions, not slide decks. We'll walk you through entity management, ownership
            visualization, and compliance workflows using realistic family office data — and map your actual structure
            if you bring it.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left column */}
        <div>
          {/* What to expect */}
          <div className="mb-12">
            <h2 className="text-xl font-bold text-slate-900 mb-6">What to Expect</h2>
            <div className="grid grid-cols-3 gap-4 text-sm text-slate-600 mb-8">
              <div className="bg-slate-50 rounded-lg p-4 text-center border border-slate-200">
                <div className="font-bold text-slate-900 mb-1">30 min</div>
                <div>Live product walkthrough</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 text-center border border-slate-200">
                <div className="font-bold text-slate-900 mb-1">1 business day</div>
                <div>Response time</div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 text-center border border-slate-200">
                <div className="font-bold text-slate-900 mb-1">No pitch</div>
                <div>Working session</div>
              </div>
            </div>
            <h3 className="font-semibold text-slate-900 mb-4">What We'll Cover</h3>
            <ol className="space-y-3">
              {whatWeCover.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>

          {/* Compliance urgency callout */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12">
            <h3 className="font-bold text-amber-900 mb-3">CTA/BOI Compliance — Are You Current?</h3>
            <p className="text-sm text-amber-800 leading-relaxed mb-4">
              The Corporate Transparency Act requires most U.S. entities formed before January 1, 2024 to have filed
              their initial BOI report with FinCEN. If your family office manages more than 10 entities, the odds are
              high that at least one has a filing gap.
            </p>
            <p className="text-xs text-amber-700 font-semibold">
              Non-compliance penalties: up to $591 per day, per entity. Don't guess — know.
            </p>
          </div>

          {/* Social proof */}
          <div className="space-y-4 mb-12">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-slate-50 rounded-xl border border-slate-200 p-6">
                <blockquote className="text-slate-700 text-sm leading-relaxed italic mb-3">"{t.quote}"</blockquote>
                <cite className="text-slate-500 text-xs not-italic">— {t.attribution}</cite>
              </div>
            ))}
          </div>

          {/* Objection handling */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-6">Common Questions</h3>
            <div className="space-y-6">
              {objections.map((o, i) => (
                <div key={i}>
                  <p className="font-medium text-slate-800 text-sm mb-2 italic">"{o.objection}"</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{o.response}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column — form */}
        <div>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">You're on the calendar.</h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                Thanks — we'll confirm your demo time within one business day.
              </p>
              <div className="text-left space-y-3 mb-8">
                <p className="text-sm font-semibold text-slate-700">To make the session more useful, bring:</p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    A rough count of the entities you manage (LLC, trust, corp — whatever you have)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    Any specific compliance or organizational challenges you want to cover
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    Whether you'd like to bring legal or operations colleagues to the session
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3 text-sm">
                <Link href="/product" className="text-blue-600 hover:text-blue-700 font-medium">
                  Explore product features →
                </Link>
                <Link href="/pricing" className="text-blue-600 hover:text-blue-700 font-medium">
                  Review pricing →
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Request Your Demo</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">First name *</label>
                    <input
                      type="text"
                      required
                      className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Last name *</label>
                    <input
                      type="text"
                      required
                      className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Work email *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@yourfamilyoffice.com"
                    className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Organization name *</label>
                  <input
                    type="text"
                    required
                    className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Your role *</label>
                  <select
                    required
                    className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select your role</option>
                    {["Principal", "Director", "COO", "CFO", "Operations", "Advisor", "Other"].map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Number of entities you manage *</label>
                  <select
                    required
                    className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select range</option>
                    {["1–10", "11–50", "51–150", "151–500", "500+"].map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Which best describes you *</label>
                  <select
                    required
                    className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select type</option>
                    {[
                      "Single-family office",
                      "Multi-family office",
                      "Family office advisory firm",
                      "Law firm",
                      "Accounting firm",
                      "Other",
                    ].map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">What's your most pressing challenge?</label>
                  <textarea
                    rows={3}
                    placeholder="CTA/BOI compliance, entity organization, succession planning, document management..."
                    className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">How did you hear about NewCo?</label>
                  <select className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select</option>
                    {["Search", "LinkedIn", "Referral", "Advisor", "Conference", "Other"].map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-semibold py-3.5 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Request My Demo
                </button>
              </form>
              <p className="text-xs text-slate-500 mt-4 text-center leading-relaxed">
                Your information is used only to prepare for your demo session. We will not add you to a marketing list
                without your consent.{" "}
                <Link href="/privacy" className="text-blue-600 hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
