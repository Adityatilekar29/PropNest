import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Building, PlusCircle, MessageSquare, LogOut, ExternalLink, Contact, Contact2 } from "lucide-react";

export default function AdminSidebar() {
  const location = useLocation();

  const linkClass = (path) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
      location.pathname === path
        ? "bg-amber-500 text-emerald-950 font-semibold shadow-sm"
        : "text-stone-300 hover:bg-emerald-900 hover:text-white"
    }`;

  return (
    <aside className="w-64 bg-emerald-950 text-white min-h-screen p-5 flex flex-col justify-between shrink-0">
      <div>
        <div className="px-2 pb-6 border-b border-emerald-900">
          <span className="text-xl font-bold tracking-tight">
            Prop<span className="text-amber-400">Nest</span>
          </span>
          <p className="text-xs text-stone-400 mt-0.5">Admin Control Panel</p>
        </div>

        <nav className="mt-6 space-y-2">
          <Link to="/admin/dashboard" className={linkClass("/admin/dashboard")}>
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </Link>
          <Link to="/admin/properties" className={linkClass("/admin/properties")}>
            <Building className="w-4 h-4" /> All Properties
          </Link>
          <Link to="/admin/add-property" className={linkClass("/admin/add-property")}>
            <PlusCircle className="w-4 h-4" /> Add Property
          </Link>
          <Link to="/admin/leads" className={linkClass("/admin/leads")}>
            <MessageSquare className="w-4 h-4" /> Enquiries & Visits
          </Link>
          <Link to="/admin/contact" className={linkClass("/admin/contact")}>
            <Contact2 className="w-4 h-4" /> Contact
          </Link>
        </nav>
      </div>

      <div className="space-y-2 pt-6 border-t border-emerald-900">
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2.5 text-xs text-stone-300 hover:text-white rounded-xl hover:bg-emerald-900"
        >
          <ExternalLink className="w-4 h-4" /> View Public Website
        </Link>
        <Link
          to="/admin/login"
          className="flex items-center gap-2 px-4 py-2.5 text-xs text-red-300 hover:text-white rounded-xl hover:bg-red-950/60"
        >
          <LogOut className="w-4 h-4" /> Logout Admin
        </Link>
      </div>
    </aside>
  );
}