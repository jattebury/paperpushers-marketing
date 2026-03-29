import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
          <div>
            <div className="text-white font-bold text-lg mb-2">NewCo</div>
            <p className="text-sm max-w-xs">
              Family office corporate structure management — entity tracking, ownership visualization, and CTA/BOI compliance.
            </p>
          </div>
          <div className="flex gap-16 text-sm">
            <div>
              <div className="text-white font-semibold mb-3">Product</div>
              <div className="flex flex-col gap-2">
                <Link href="/product" className="hover:text-white transition-colors">Features</Link>
                <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
                <Link href="/security" className="hover:text-white transition-colors">Security</Link>
                <Link href="/demo" className="hover:text-white transition-colors">Demo</Link>
              </div>
            </div>
            <div>
              <div className="text-white font-semibold mb-3">Legal</div>
              <div className="flex flex-col gap-2">
                <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-6 text-sm">
          © 2026 NewCo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
