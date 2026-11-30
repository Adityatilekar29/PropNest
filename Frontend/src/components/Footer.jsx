import { Link } from "react-router-dom";
import { Building2, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-stone-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 text-white mb-4">
            <Building2 className="w-6 h-6 text-amber-400" />
            <span className="text-xl font-bold">PropNest</span>
          </div>
          <p className="text-sm text-stone-400 leading-relaxed">
            Verified residential and commercial properties across Pune, Nashik, Baramati, and Mumbai. Direct company listings with zero brokerage surprises.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/properties" className="hover:text-amber-400">Browse Properties</Link></li>
            <li><Link to="/compare" className="hover:text-amber-400">Compare Homes</Link></li>
            <li><Link to="/emi" className="hover:text-amber-400">Home Loan EMI Calculator</Link></li>
            <li><Link to="/about" className="hover:text-amber-400">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Popular Cities</h4>
          <ul className="space-y-2.5 text-sm text-stone-400">
            <li>Flats in Baner & Kothrud, Pune</li>
            <li>Villas on Gangapur Road, Nashik</li>
            <li>Plots & Flats in Baramati</li>
            <li>Apartments in Andheri West, Mumbai</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact Office</h4>
          <ul className="space-y-3 text-sm text-stone-400">
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>FC Road, Shivajinagar, Pune 411004</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>+91 98220 11223</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>hello@propnest.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-900 py-5 text-center text-xs text-stone-400">
        © 2026 PropNest Signature Realty. All rights reserved.
      </div>
    </footer>
  );
}