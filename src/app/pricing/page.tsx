import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for every stage of your family office. Starter (free), Pro ($99/mo), Business ($499/mo), Enterprise ($1,500/mo). No hidden fees.",
};

const tiers = [
  {
    name: "Starter",
    price: "Free",
    tagline: "Get organized without spending a dollar.",
    priceDetail: "$0 / month · No credit card required",
    bestFor: "Single-family offices in early setup, advisors exploring on behalf of a client",
    features: [
      "Up to 10 entities",
      "Ownership hierarchy visualization",
      "Basic document storage (5 GB)",
      "2 user seats",
      "CTA/BOI entity inventory (view only)",
      "Email support",
    ],
    cta: "Get Started Free",
    ctaHref: "https://paperpushers-web.vercel.app/sign-up",
    ctaNote: "No credit card required. Upgrade anytime.",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$99",
    tagline: "Full entity management for a focused family office.",
    priceDetail: "$99 / month · $89/mo billed annually (save 10%)",
    bestFor: "Single-family offices managing 10–50 entities",
    features: [
      "Up to 50 entities",
      "5 user seats",
      "Full document vault with version history (25 GB)",
      "Document categories, tags, and cross-entity search",
      "Filing reminders and deadline alerts",
      "Basic compliance status tracking",
      "Ownership org chart exports (PDF)",
      "Email + chat support",
    ],
    cta: "Start Free Trial",
    ctaHref: "https://paperpushers-web.vercel.app/sign-up",
    ctaNote: "14-day free trial. Cancel anytime.",
    highlight: false,
  },
  {
    name: "Business",
    price: "$499",
    tagline: "Compliance automation and AI-powered workflows.",
    priceDetail: "$499 / month · $449/mo billed annually (save 10%)",
    bestFor: "Family offices managing 50–150 entities with active compliance obligations",
    features: [
      "Up to 150 entities",
      "15 user seats",
      "CTA/BOI compliance automation",
      "AI-powered document extraction",
      "Succession scenario modeling",
      "Multi-generational estate planning tools",
      "Advanced reporting & custom report builder",
      "Org chart exports (PDF, PNG, branded)",
      "External advisor read-only access (up to 5)",
      "Priority support (4-hour SLA)",
    ],
    cta: "Request a Demo",
    ctaHref: "/demo",
    ctaNote: "We'll walk you through Business plan features live.",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "$1,500",
    tagline: "Full-platform deployment for complex structures.",
    priceDetail: "Starting at $1,500 / month · Annual contract",
    bestFor: "Multi-family offices, offices managing 150+ entities, offices requiring API access or dedicated support",
    features: [
      "Unlimited entities",
      "Unlimited internal user seats",
      "External advisor portal (unlimited)",
      "SSO / SAML authentication",
      "REST API access",
      "AI extraction with custom field mapping",
      "Dedicated onboarding specialist",
      "Custom reporting and dashboards",
      "Self-hosted document storage option",
      "99.9% uptime SLA",
      "Quarterly business reviews",
      "Custom contract terms (BAA, DPA, MSA)",
    ],
    cta: "Talk to Sales",
    ctaHref: "/demo",
    ctaNote: "Enterprise demos are working sessions — we'll map your actual structure.",
    highlight: false,
  },
];

const comparisonRows = [
  { feature: "Entities", starter: "Up to 10", pro: "Up to 50", business: "Up to 150", enterprise: "Unlimited" },
  { feature: "User seats", starter: "2", pro: "5", business: "15", enterprise: "Unlimited" },
  { feature: "External advisors", starter: "—", pro: "—", business: "Up to 5", enterprise: "Unlimited" },
  { feature: "Document storage", starter: "5 GB", pro: "25 GB", business: "100 GB", enterprise: "Custom" },
  { feature: "Ownership visualization", starter: "✓", pro: "✓", business: "✓", enterprise: "✓" },
  { feature: "Document vault", starter: "Basic", pro: "Full", business: "Full + AI extraction", enterprise: "Full + AI + custom fields" },
  { feature: "CTA/BOI compliance", starter: "View only", pro: "Status tracking", business: "Automated workflows", enterprise: "Automated + custom" },
  { feature: "Filing reminders", starter: "—", pro: "✓", business: "✓", enterprise: "✓" },
  { feature: "Succession planning", starter: "—", pro: "—", business: "✓", enterprise: "✓" },
  { feature: "Org chart exports", starter: "—", pro: "PDF", business: "PDF + PNG", enterprise: "PDF + PNG + branded" },
  { feature: "Custom reporting", starter: "—", pro: "—", business: "✓", enterprise: "✓ + custom dashboards" },
  { feature: "API access", starter: "—", pro: "—", business: "—", enterprise: "✓" },
  { feature: "SSO / SAML", starter: "—", pro: "—", business: "—", enterprise: "✓" },
  { feature: "Dedicated onboarding", starter: "—", pro: "—", business: "—", enterprise: "✓" },
  { feature: "SLA", starter: "—", pro: "—", business: "—", enterprise: "99.9% uptime" },
  { feature: "Support", starter: "Email", pro: "Email + chat", business: "Priority (4hr SLA)", enterprise: "Dedicated" },
];

const faqs = [
  {
    q: "Can I start on Starter and upgrade later?",
    a: "All your data, entities, and documents transfer when you upgrade. Upgrades take effect immediately.",
  },
  {
    q: "Is there a free trial on paid plans?",
    a: "Pro includes a 14-day free trial. Business and Enterprise plans include a guided onboarding demo before you commit — no trial period, but no pressure either.",
  },
  {
    q: "What counts as an entity?",
    a: "Any legal entity you manage in the platform: LLCs, C-Corps, S-Corps, LPs, LLPs, Trusts, Foundations, Nonprofits, Sole Proprietorships, and other entity types. Inactive and dissolved entities count against your limit while they remain in the system.",
  },
  {
    q: "What's included in onboarding for Enterprise?",
    a: "A dedicated onboarding specialist will work with your team to import existing entity data (CSV, manual entry, or API), configure your ownership hierarchy, connect document storage, and set up compliance workflows. Typical onboarding timeline is 2–4 weeks depending on structure complexity.",
  },
  {
    q: "Is my data exportable?",
    a: "Yes, on all plans. You can export your full entity registry, ownership records, and document library at any time in standard formats (CSV, PDF). We do not hold your data hostage.",
  },
  {
    q: "What happens if I exceed my entity limit?",
    a: "You'll receive a notification when you're approaching your limit and the option to upgrade before adding new entities. We don't lock your account — we give you time to decide.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Transparent Pricing for Every Stage of Your Family Office
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            From a single family office just getting started to a multi-family office managing 200+ entities across
            multiple jurisdictions. No opaque enterprise quotes. No surprise fees.
          </p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl border p-8 flex flex-col ${
                tier.highlight
                  ? "border-blue-600 bg-blue-600 text-white shadow-xl"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            >
              {tier.highlight && (
                <span className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-2">Most Popular</span>
              )}
              <div className="font-bold text-lg mb-1">{tier.name}</div>
              <div className={`text-3xl font-bold mb-1 ${tier.highlight ? "text-white" : "text-slate-900"}`}>
                {tier.price}
                {tier.name !== "Starter" && (
                  <span className="text-base font-normal text-opacity-70">/mo</span>
                )}
              </div>
              <div className={`text-xs mb-4 ${tier.highlight ? "text-blue-200" : "text-slate-500"}`}>
                {tier.priceDetail}
              </div>
              <p className={`text-sm mb-6 ${tier.highlight ? "text-blue-100" : "text-slate-600"}`}>{tier.tagline}</p>
              <ul className="space-y-2 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2 text-sm ${tier.highlight ? "text-blue-100" : "text-slate-700"}`}>
                    <svg className={`w-4 h-4 flex-shrink-0 mt-0.5 ${tier.highlight ? "text-blue-200" : "text-blue-500"}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={tier.ctaHref}
                className={`block text-center font-semibold py-3 px-6 rounded-lg text-sm transition-colors ${
                  tier.highlight
                    ? "bg-white text-blue-600 hover:bg-blue-50"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {tier.cta}
              </a>
              <p className={`text-xs text-center mt-3 ${tier.highlight ? "text-blue-200" : "text-slate-500"}`}>
                {tier.ctaNote}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature comparison table */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-10 text-center">Feature Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 pr-6 font-semibold text-slate-700 w-48">Feature</th>
                  {["Starter", "Pro", "Business", "Enterprise"].map((t) => (
                    <th key={t} className="text-center py-3 px-4 font-semibold text-slate-700">{t}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="py-3 pr-6 font-medium text-slate-700">{row.feature}</td>
                    <td className="py-3 px-4 text-center text-slate-600">{row.starter}</td>
                    <td className="py-3 px-4 text-center text-slate-600">{row.pro}</td>
                    <td className="py-3 px-4 text-center text-slate-600 font-medium text-blue-700">{row.business}</td>
                    <td className="py-3 px-4 text-center text-slate-600">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-8">
            {faqs.map((faq) => (
              <div key={faq.q} className="border-b border-slate-200 pb-8">
                <h3 className="font-semibold text-slate-900 mb-3">{faq.q}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Not sure which plan fits your structure?</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Book a 20-minute call with our team. We'll review your entity count, compliance obligations, and advisor
            access needs and recommend the right fit — with no sales pressure to go Enterprise if Business is the right
            choice.
          </p>
          <Link
            href="/demo"
            className="inline-block bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Talk to Us
          </Link>
        </div>
      </section>
    </>
  );
}
