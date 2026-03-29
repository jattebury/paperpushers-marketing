import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Product",
  description:
    "Every feature built for how family offices actually operate — entity management, ownership visualization, CTA/BOI compliance, document vault, estate planning, and reporting.",
};

const useCases = [
  {
    id: "entity-management",
    headline: "One system of record for every entity in your structure.",
    intro:
      "Most family offices manage their entities across a mix of spreadsheets, shared drives, and outdated software tools. As structures grow — new operating companies, SPVs, successor trusts — the patchwork becomes unmanageable. NewCo replaces that patchwork with a single, structured record of every legal entity you manage.",
    sections: [
      {
        name: "Entity Registry",
        features: [
          "Create and manage any entity type: LLC, C-Corp, S-Corp, LP, LLP, General Partnership, Trust, Foundation, Nonprofit, Sole Proprietorship",
          "Store formation details, jurisdiction, registered agent, EIN, state filing numbers, and key dates",
          "Track entity status: active, inactive, dissolved, pending",
          "Assign entities to internal ownership groups and external advisors",
        ],
      },
      {
        name: "Ownership Hierarchy Visualization",
        features: [
          "Map ownership stakes at every level: person-to-entity, entity-to-entity, trust-to-entity",
          "Support for complex structures: tiered holding companies, cross-ownership, minority interests, carried interests",
          "Percentage-based ownership with multi-currency support",
          "Interactive org chart view with drill-down to individual beneficial owners",
          "Exportable diagrams for legal review, due diligence packages, and estate planning sessions",
        ],
      },
      {
        name: "People & Principals Registry",
        features: [
          "Maintain records for all beneficial owners, officers, directors, trustees, and advisors",
          "Cross-reference a person's roles and ownership positions across every entity",
          "Track title changes, ownership transfers, and role updates with full audit history",
        ],
      },
    ],
    label: "Entity Management & Ownership Visualization",
  },
  {
    id: "compliance",
    headline:
      "The Corporate Transparency Act created ongoing compliance obligations. NewCo makes them manageable.",
    intro:
      "The CTA went into effect January 1, 2024, requiring most U.S. entities to file beneficial ownership information (BOI) reports with FinCEN. For family offices managing dozens or hundreds of entities, manual tracking of filing status, change triggers, and deadlines is operationally unsustainable. NewCo automates the compliance workflow end to end.",
    sections: [
      {
        name: "Beneficial Ownership Inventory",
        features: [
          "Automatically identify reporting companies within your entity structure",
          "Apply the 23 CTA exemptions to flag exempt entities",
          "Maintain a current beneficial ownership record for each reporting company",
        ],
      },
      {
        name: "Filing Status Tracking",
        features: [
          "Track filing status for every entity: filed, pending, overdue, exempt",
          "Dashboard view of compliance posture across your entire entity portfolio",
          "Filter by status, jurisdiction, entity type, or entity group",
        ],
      },
      {
        name: "Change Event Management",
        features: [
          "30-day reporting window alerts when a triggering change occurs",
          "Workflow prompts for the responsible party to submit updated BOI information",
          "Audit trail of all compliance-related changes",
        ],
      },
      {
        name: "Reporting & Export",
        features: [
          "Generate audit-ready BOI reports for any entity or group of entities",
          "Export for external counsel review or internal compliance sign-off",
          "FinCEN report preparation assistance",
        ],
      },
    ],
    label: "CTA/BOI Compliance Automation",
  },
  {
    id: "documents",
    headline: "Your corporate documents, organized by entity — not by folder.",
    intro:
      "Corporate documents are the legal foundation of every entity. Formation docs, operating agreements, trust instruments, stock certificates, compliance filings — they need to be accessible, organized by entity, and linked to the ownership and compliance records they support. NewCo's document vault does that, with AI-powered extraction that reads your documents and populates entity data automatically.",
    sections: [
      {
        name: "Entity-Linked Document Storage",
        features: [
          "Upload and store any document type against any entity: PDF, Word, Excel, image files",
          "Organize by category: formation documents, governance, compliance filings, ownership records",
          "Tag documents for cross-entity search",
          "Version control: upload new versions without losing prior history",
        ],
      },
      {
        name: "AI-Powered Data Extraction",
        features: [
          "NewCo reads formation documents and operating agreements and extracts key data automatically",
          "Extracted data is pre-populated into entity records, reducing manual data entry",
          "Extraction review workflow: confirm or override before saving",
          "Handles standard LLC formation documents, trust instruments, and corporate bylaws",
        ],
      },
      {
        name: "Access Controls",
        features: [
          "Role-based document access: restrict sensitive documents to principals, legal, or specific advisors",
          "External advisor sharing with read-only access to specific document sets",
          "Download and print controls per document",
        ],
      },
    ],
    label: "Document Vault & AI Extraction",
  },
  {
    id: "estate-planning",
    headline: "Plan for the generation after next.",
    intro:
      "Succession is not a single event. It's a series of decisions, transfers, and structural changes that play out over years or decades. NewCo's estate planning tools let family office principals and their advisors model scenarios, track succession events, and coordinate the entity-level changes that accompany generational wealth transfer.",
    sections: [
      {
        name: "Succession Scenario Modeling",
        features: [
          "Create and compare multiple succession scenarios against your current entity structure",
          "Model ownership transfers, trust distributions, and entity dissolutions",
          "Project impact on beneficial ownership records and compliance obligations",
          "Scenario comparison view: current state vs. proposed state",
        ],
      },
      {
        name: "Succession Event Tracking",
        features: [
          "Document planned and completed succession events: ownership transfers, trustee changes, entity mergers",
          "Link events to affected entities and ownership records",
          "Track events by generation, family branch, or planning timeline",
        ],
      },
      {
        name: "Estate Planning Workflow Support",
        features: [
          "Flag entities requiring new operating agreements or amended trust instruments",
          "Generate pre-succession compliance checklists",
          "Export scenario summaries for estate counsel review",
        ],
      },
    ],
    label: "Multi-Generational Estate Planning",
  },
  {
    id: "reporting",
    headline: "The reports your advisors, counsel, and trustees actually ask for.",
    intro:
      "Every advisor interaction, every board meeting, every estate review starts with the same question: "Can you send me the current structure?" NewCo makes that a one-click answer instead of a half-day project.",
    sections: [
      {
        name: "Ownership Org Chart Export",
        features: [
          "Export full ownership hierarchy as a visual org chart (PDF, PNG)",
          "Customizable: show/hide specific entities, display ownership percentages, filter by entity type",
          "Branded export options for client-facing use",
        ],
      },
      {
        name: "Compliance Summary Reports",
        features: [
          "Entity-by-entity compliance status report: filing status, deadlines, recent changes",
          "Portfolio-level compliance dashboard export for principal review",
          "Audit trail export for any time period",
        ],
      },
      {
        name: "Custom Report Builder",
        features: [
          "Select fields, filter by entity attributes, group by project or advisor",
          "Schedule recurring reports for distribution to advisors or internal stakeholders",
          "Export to CSV, PDF, or Excel",
        ],
      },
    ],
    label: "Reporting & Org Charts",
  },
];

export default function ProductPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Every Feature Built for How Family Offices Actually Operate
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed mb-10">
            NewCo is not a generic corporate governance platform. It's purpose-built for the complexity of multi-entity,
            multi-generational, multi-jurisdiction family office structures — with the depth that sophisticated wealth
            management requires.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/demo"
              className="bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Request a Demo
            </Link>
            <Link
              href="/pricing"
              className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              See Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Table of contents nav */}
      <nav className="sticky top-16 z-40 bg-white border-b border-slate-200 py-3 px-6 overflow-x-auto">
        <div className="max-w-6xl mx-auto flex gap-6 text-sm font-medium text-slate-600">
          {useCases.map((uc) => (
            <a key={uc.id} href={`#${uc.id}`} className="hover:text-blue-600 transition-colors whitespace-nowrap">
              {uc.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Use cases */}
      {useCases.map((uc, i) => (
        <section
          key={uc.id}
          id={uc.id}
          className={`py-20 px-6 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}
        >
          <div className="max-w-5xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3 block">
              {uc.label}
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{uc.headline}</h2>
            <p className="text-slate-600 leading-relaxed mb-12 max-w-3xl">{uc.intro}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {uc.sections.map((section) => (
                <div key={section.name} className="bg-white rounded-xl border border-slate-200 p-6">
                  <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide">{section.name}</h3>
                  <ul className="space-y-2">
                    {section.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-slate-600 text-sm leading-relaxed">
                        <svg className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Integration & Platform */}
      <section className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Built on a modern stack. Designed for enterprise security requirements.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-slate-300">
            {[
              { label: "Authentication", desc: "Single sign-on via enterprise identity providers (SAML-compatible)" },
              { label: "Document storage", desc: "Encrypted at rest and in transit; self-hosted option for Enterprise" },
              { label: "Audit logging", desc: "Every change, every access, every export — time-stamped and attributed" },
              { label: "API access", desc: "REST API available on Enterprise plans for integration with existing systems" },
              { label: "Data export", desc: "Full data portability — export your complete entity registry and document library at any time" },
            ].map((item) => (
              <div key={item.label} className="flex gap-3">
                <div className="w-1 bg-blue-500 rounded flex-shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-white">{item.label}: </span>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 bg-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            See the full platform with your structure as the example.
          </h2>
          <p className="text-slate-600 mb-10 leading-relaxed">
            Request a working demo and we'll walk you through entity management, compliance tracking, and ownership
            visualization using a realistic family office structure similar to yours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/demo"
              className="bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Request a Demo
            </Link>
            <Link
              href="/pricing"
              className="border border-slate-300 text-slate-700 font-semibold px-8 py-4 rounded-lg hover:bg-slate-50 transition-colors"
            >
              See Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
