import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "NewCo — Family Office Corporate Structure Management",
  description:
    "Manage legal entities, ownership hierarchies, CTA/BOI compliance, and multi-generational estate planning in one platform.",
};

const pillars = [
  {
    headline: "CTA/BOI deadlines don't wait. Your compliance process shouldn't either.",
    body: "The Corporate Transparency Act created new beneficial ownership reporting obligations for millions of entities. For family offices managing dozens or hundreds of LLCs, trusts, and holding companies, staying current isn't a one-time project — it's an ongoing operational responsibility.",
    features: [
      "Automated BOI filing status across all entities",
      "30-day change event triggers and reminders",
      "Exemption tracking (23 CTA exemptions catalogued)",
      "Audit-ready report exports for counsel",
    ],
    label: "Compliance Without the Chaos",
  },
  {
    headline: "Ownership hierarchies shouldn't live in a spreadsheet.",
    body: "Most family office structures have evolved over decades — holding companies layered on LLCs layered on trusts, with equity spread across family branches, SPVs, and operating entities. When your general counsel asks "who owns what percentage of this entity," the answer should take seconds, not days.",
    features: [
      "Interactive ownership tree with percentage breakdowns",
      "Multi-currency ownership stakes",
      "Cross-entity person and entity search",
      "Exportable org charts for legal and advisory use",
    ],
    label: "Clarity on Who Owns What",
  },
  {
    headline: "Formation docs, operating agreements, and compliance filings — organized by entity, not by folder.",
    body: "Your corporate documents aren't just files. They're the legal foundation of every entity in your structure. NewCo's document vault organizes every agreement, filing, and certificate by entity — with AI-powered extraction that reads your formation documents and populates entity data automatically.",
    features: [
      "Entity-linked document organization",
      "AI-powered document data extraction",
      "Version history and access controls",
      "Jurisdiction-specific filing reminders",
    ],
    label: "Documents That Work With Your Structure",
  },
];

const features = [
  { name: "Entity Management", desc: "Full CRUD for LLCs, C-Corps, Trusts, LPs, Foundations, and 8 more entity types across any jurisdiction" },
  { name: "Ownership Graph", desc: "Visual, interactive ownership hierarchy with percentage breakdowns and beneficial owner mapping" },
  { name: "CTA/BOI Compliance", desc: "Automated beneficial ownership reports, deadline tracking, and regulatory change alerts" },
  { name: "Document Vault", desc: "AI-extraction document management organized by entity, with version control" },
  { name: "Estate & Succession", desc: "Multi-generational scenario modeling, succession event tracking, and estate planning workflows" },
  { name: "Reporting", desc: "Org chart exports, compliance summaries, and custom ownership reports for counsel and trustees" },
];

const testimonials = [
  {
    quote:
      "We were managing 47 entities across 6 jurisdictions in a combination of spreadsheets and a file server. NewCo gave us our first clear picture of who owned what — and we found two entities that hadn't been updated for CTA compliance.",
    attribution: "Director of Operations, Single-Family Office, $800M AUM",
  },
  {
    quote: "The ownership visualization alone was worth the switch. Our estate counsel used it in a meeting the first week.",
    attribution: "Family Office Principal, Multi-Generational Structure",
  },
  {
    quote:
      "We evaluated Athennian and EntityKeeper. NewCo was the only one that felt like it was built for our type of structure — not enterprise legal departments.",
    attribution: "CFO, Multi-Family Office",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Your Family Office Runs Complex Structures.{" "}
            <span className="text-blue-400">Your Software Should Handle Them.</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            NewCo gives family office principals, directors, and operations teams a single platform to manage legal
            entities, ownership hierarchies, CTA/BOI compliance, and multi-generational estate planning — with the
            clarity your advisors, counsel, and trustees actually need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/demo"
              className="bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              Request a Demo
            </Link>
            <a
              href="#features"
              className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              See How It Works
            </a>
          </div>
          <p className="mt-8 text-slate-500 text-sm">
            Trusted by family offices managing 20–200+ entities across multiple jurisdictions
          </p>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">
            Three things that keep family office operations professionals up at night — and how NewCo solves them.
          </h2>
          <div className="mt-16 space-y-20">
            {pillars.map((pillar, i) => (
              <div
                key={i}
                className={`flex flex-col md:flex-row gap-12 items-start ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="flex-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3 block">
                    {pillar.label}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{pillar.headline}</h3>
                  <p className="text-slate-600 leading-relaxed mb-6">{pillar.body}</p>
                  <ul className="space-y-2">
                    {pillar.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-slate-700 text-sm">
                        <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-1 bg-slate-50 rounded-2xl p-10 border border-slate-200 flex items-center justify-center min-h-48">
                  <span className="text-slate-400 text-sm">Product screenshot placeholder</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">
            Built for the complexity family offices actually manage.
          </h2>
          <p className="text-center text-slate-600 max-w-2xl mx-auto mb-14">
            Not a generic corporate governance tool retrofitted for wealth management. Purpose-built for multi-generational,
            multi-entity, multi-jurisdiction structures.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.name} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-slate-900 mb-2">{f.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/product"
              className="text-blue-600 font-semibold hover:text-blue-700 transition-colors text-sm"
            >
              See full product details →
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-14">What family office operators say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-slate-50 rounded-xl p-8 border border-slate-200">
                <blockquote className="text-slate-700 text-sm leading-relaxed mb-6 italic">"{t.quote}"</blockquote>
                <cite className="text-slate-500 text-xs font-medium not-italic">— {t.attribution}</cite>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="py-20 px-6 bg-blue-950 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Transparent pricing. No enterprise sales theater.</h2>
          <p className="text-blue-200 leading-relaxed mb-8">
            Most entity management platforms make you book a call before you can see pricing. We don't. NewCo starts free
            and scales with your structure — from a single entity to an enterprise family office with hundreds of entities,
            multiple advisors, and external counsel access.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-blue-300 mb-8">
            {["Starter — Free", "Pro — $99/mo", "Business — $499/mo", "Enterprise — $1,500/mo"].map((tier) => (
              <span key={tier} className="border border-blue-700 rounded-full px-4 py-1">
                {tier}
              </span>
            ))}
          </div>
          <Link
            href="/pricing"
            className="inline-block bg-white text-blue-900 font-semibold px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors"
          >
            See Full Pricing
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">See NewCo with your structure in it.</h2>
          <p className="text-center text-slate-600 mb-10 leading-relaxed">
            We'll walk you through a live demo using realistic family office data — multi-level entity hierarchies,
            compliance workflows, and ownership visualization. Bring your current structure if you want to map it in real
            time.
          </p>
          <form className="space-y-4" action="/demo">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First name"
                className="border border-slate-300 rounded-lg px-4 py-3 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Last name"
                className="border border-slate-300 rounded-lg px-4 py-3 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <input
              type="email"
              placeholder="Work email"
              className="border border-slate-300 rounded-lg px-4 py-3 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Organization name"
              className="border border-slate-300 rounded-lg px-4 py-3 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select className="border border-slate-300 rounded-lg px-4 py-3 text-sm w-full text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Number of entities</option>
              <option>1–10</option>
              <option>11–50</option>
              <option>51–200</option>
              <option>200+</option>
            </select>
            <select className="border border-slate-300 rounded-lg px-4 py-3 text-sm w-full text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">How did you hear about us?</option>
              <option>Search</option>
              <option>LinkedIn</option>
              <option>Referral</option>
              <option>Advisor</option>
              <option>Conference</option>
              <option>Other</option>
            </select>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Request a Demo
            </button>
          </form>
          <p className="text-center text-slate-500 text-xs mt-4">
            We typically respond within one business day. No sales pressure — this is a working session.
          </p>
        </div>
      </section>
    </>
  );
}
