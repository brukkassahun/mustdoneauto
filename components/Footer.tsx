import Link from "next/link";
import { CONFIG, NAV_LINKS } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container-max px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center font-black text-white">
                MD
              </div>
              <div className="font-bold text-slate-900">MustDone Auto</div>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Your trusted partner for sourcing and exporting quality vehicles from China to Africa.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-500 hover:text-accent-light transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-4 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-slate-500">
                <span className="text-green-600">WhatsApp:</span>
                <span>{CONFIG.whatsapp}</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-500">
                <span className="text-green-600">WeChat:</span>
                <span>{CONFIG.wechat}</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-500">
                <span className="text-accent">Email:</span>
                <span>{CONFIG.email}</span>
              </li>
            </ul>
          </div>

          {/* Ghana Office */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-4 text-sm uppercase tracking-wider">Ghana Office</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>{CONFIG.ghanaOffice.name}</li>
              <li>{CONFIG.ghanaOffice.contact}</li>
              <li>{CONFIG.ghanaOffice.phone}</li>
              <li>{CONFIG.ghanaOffice.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} MustDone Auto. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            China Car Export & Sourcing Specialists
          </p>
        </div>
      </div>
    </footer>
  );
}
