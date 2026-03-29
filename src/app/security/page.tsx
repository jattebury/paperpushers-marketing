import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Security & Trust",
  description:
    "NewCo is built for the security requirements of family offices — AES-256 encryption, role-based access, immutable audit logs, SOC 2 in progress, and full data portability.",
};

const faqs = [
  {
    q: "Where is my data stored?",
    a: "On AWS infrastructure in the United States. Enterprise customers may request alternative data residency configurations.",
  },
  {
    q: "Can NewCo employees see my entity structure or documents?",
    a: "NewCo employees do not have access to customer entity data or documents in the normal course of operations. Support staff may access data with your explicit permission to resolve a specific support issue. All access is logged.",
  },
  {
    q: "What happens to my data if I cancel?",
    a: "You can export your full dataset before cancellation. After account deletion, data is purged within 90 days. Audit logs required for compliance purposes may be retained longer per applicable law.",
  },
  {
    q: "Do you offer a self-hosted option?",
    a: "Enterprise customers may elect to use self-hosted document storage (MinIO or S3-compatible) so that document files never leave their own infrastructure.",
  },
  {
    q: "How do you handle a security incident?",
    a: "We have a documented incident response plan. In the event of a confirmed data breach affecting customer data, we will notify affected customers within 72 hours of discovery, consistent with applicable breach notification laws.",
  },
  {
    q: "Is NewCo SOC 2 certified?",
    a: "We are in active pursuit of SOC 2 Type II certification. Our controls are designed to meet SOC 2 requirements. Enterprise customers may request a controls summary and our anticipated certification timeline.",
  },
];

export default function SecurityPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Built for the Security Requirements of Family Offices
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            You manage information that cannot be public. Beneficial ownership records, entity structures, succession
            plans, trust instruments — the data in NewCo is sensitive by definition. We designed the platform to meet
            the security and privacy expectations of UHNW family offices, not just general SaaS standards.
          </p>
        </div>
      </section>

      {/* Security architecture */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-12 text-center">Security Architecture</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Data Encryption */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Data Encryption</h3>
              </div>
              <div className="space-y-4 text-sm text-slate-600">
                <div>
                  <span className="font-semibold text-slate-800">At rest: </span>
                  All data is encrypted at rest using AES-256. Document files, entity records, ownership data, and audit logs are encrypted in storage.
                </div>
                <div>
                  <span className="font-semibold text-slate-800">In transit: </span>
                  All communication between your browser and NewCo is encrypted using TLS 1.2 or higher. No unencrypted data transmission.
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Document storage: </span>
                  Enterprise customers may elect self-hosted document storage using their own MinIO or S3-compatible infrastructure — your documents never leave your environment.
                </div>
              </div>
            </div>

            {/* Access Controls */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Access Controls</h3>
              </div>
              <div className="space-y-3 text-sm text-slate-600">
                <div><span className="font-semibold text-slate-800">Role-based permissions: </span>Every user has a defined role — principal, operations, read-only advisor, external counsel.</div>
                <div><span className="font-semibold text-slate-800">External advisor access: </span>Outside counsel and advisors receive read-only access to specific entities you designate — not your full structure.</div>
                <div><span className="font-semibold text-slate-800">Multi-factor authentication: </span>MFA is required for all user accounts. Enterprise plans support SSO/SAML integration.</div>
                <div><span className="font-semibold text-slate-800">Session management: </span>Configurable session timeouts. Forced re-authentication on sensitive actions.</div>
              </div>
            </div>

            {/* Audit Logging */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Audit Logging</h3>
              </div>
              <p className="text-sm text-slate-600 mb-4">Every action in NewCo is logged: who accessed what, what changed, when, and from which session.</p>
              <ul className="space-y-2 text-sm text-slate-600">
                {[
                  "Immutable — logs cannot be modified or deleted",
                  "Comprehensive — entity changes, document uploads, exports, logins all captured",
                  "Exportable — pull logs for any time period",
                  "7-year retention on Business and Enterprise plans",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Infrastructure */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Infrastructure</h3>
              </div>
              <div className="space-y-3 text-sm text-slate-600">
                <div><span className="font-semibold text-slate-800">Cloud hosting: </span>AWS infrastructure in the United States. Data residency is U.S.-only by default.</div>
                <div><span className="font-semibold text-slate-800">Uptime: </span>99.9% SLA on Enterprise plans. Business plans target 99.5%.</div>
                <div><span className="font-semibold text-slate-800">Backups: </span>Automated daily backups with 30-day retention. Point-in-time recovery on Business and Enterprise.</div>
                <div><span className="font-semibold text-slate-800">Penetration testing: </span>Annual third-party penetration testing. Summary reports available to Enterprise customers under NDA.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance posture */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-10 text-center">Compliance Posture</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl border border-slate-200 p-8">
              <h3 className="font-bold text-slate-900 mb-4">SOC 2 Commitment</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                NewCo is in active pursuit of SOC 2 Type II certification. Our controls are designed to meet SOC 2 Trust
                Service Criteria for Security, Availability, and Confidentiality.
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                {[
                  "Formal security policies and procedures",
                  "Vendor risk management program",
                  "Change management controls",
                  "Incident response plan with defined RTO/RPO",
                  "Regular internal control testing",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-8">
              <h3 className="font-bold text-slate-900 mb-4">Data Privacy</h3>
              <div className="space-y-4 text-sm text-slate-600">
                <div><span className="font-semibold text-slate-800">CCPA/CPRA: </span>NewCo complies with California Consumer Privacy Act requirements. You may request deletion or export of your data at any time.</div>
                <div><span className="font-semibold text-slate-800">GDPR: </span>For customers or beneficial owners in the EU, NewCo processes personal data in accordance with GDPR. DPAs available on Enterprise plans.</div>
                <div><span className="font-semibold text-slate-800">No data selling: </span>We do not sell, license, or share your data with third parties for commercial purposes. Full stop.</div>
                <div><span className="font-semibold text-slate-800">Data portability: </span>Export your complete dataset at any time. We do not hold your data hostage behind a cancellation conversation.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vendor due diligence */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-4 text-center">Vendor Risk & Due Diligence</h2>
          <p className="text-slate-600 text-center mb-10 leading-relaxed">
            We understand that family offices conduct formal vendor due diligence before deploying software that handles
            sensitive ownership and compliance data. We support that process.
          </p>
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-8">
            <h3 className="font-semibold text-slate-900 mb-4">Available on request (Enterprise):</h3>
            <ul className="space-y-2 text-sm text-slate-600 mb-6">
              {[
                "Security questionnaire responses (CAIQ, custom vendor questionnaires)",
                "Penetration test summary reports (under NDA)",
                "Data Processing Agreement (DPA)",
                "Business Associate Agreement (BAA) where applicable",
                "SOC 2 report (when complete)",
                "Subprocessor list",
                "Incident response plan summary",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-500">
              Contact: security@newco.com — our security team responds to due diligence requests within 3 business days.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-10 text-center">Security FAQ</h2>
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
      <section className="py-16 px-6 bg-slate-900 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Security questions? We'll answer them directly.</h2>
          <p className="text-slate-300 mb-8 leading-relaxed">
            Our security team is available for pre-sales security reviews, due diligence questionnaires, and vendor risk
            conversations. If you have requirements we haven't addressed here, contact us before the demo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:security@newco.com"
              className="bg-white text-slate-900 font-semibold px-8 py-4 rounded-lg hover:bg-slate-100 transition-colors"
            >
              Contact Security Team
            </a>
            <Link
              href="/demo"
              className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Request a Demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
