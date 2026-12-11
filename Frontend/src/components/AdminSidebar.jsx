import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Building,
  PlusCircle,
  MessageSquare,
  LogOut,
  ExternalLink,
  Contact2,
  Menu,
  X,
} from "lucide-react";

export default function AdminSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin/properties", label: "All Properties", icon: Building },
    { to: "/admin/add-property", label: "Add Property", icon: PlusCircle },
    { to: "/admin/leads", label: "Enquiries & Visits", icon: MessageSquare },
    { to: "/admin/contact", label: "Contact", icon: Contact2 },
  ];

  const linkClass = (path) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${location.pathname === path
      ? "bg-amber-500 text-emerald-950 font-semibold shadow-sm"
      : "text-stone-300 hover:bg-emerald-900 hover:text-white"
    }`;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("adminToken");
    localStorage.removeItem("user");
    localStorage.removeItem("adminUser");
    setMobileOpen(false);
    navigate("/admin/login");
  };

  return (
    <>
      {/* Mobile Top Bar (fakta mobile/tablet var disel) */}
      {/* Mobile Top Bar (sticky thevlyane khalcha content apaoap khali sarakto) */}
      <div className="md:hidden sticky top-0 left-0 right-0 z-40 w-full bg-emerald-950 text-white px-4 py-3 flex items-center justify-between border-b border-emerald-900 shadow-md">
        <Link to="/admin/dashboard" className="inline-flex items-baseline">
          <span className="text-lg font-bold tracking-tight">
            Prop<span className="text-amber-400">Nest</span>
          </span>
          <span className="ml-2 text-xs text-stone-400">Admin Panel</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-xl bg-emerald-900 text-amber-400 hover:bg-emerald-800"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Top Bar sathi spacer */}
      <div className="md:hidden h-14 shrink-0" />

      {/* Mobile Slide-Over Drawer + Backdrop */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[80%] bg-emerald-950 text-white h-full p-5 flex flex-col justify-between z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between px-2 pb-5 border-b border-emerald-900">
                <div>
                  <span className="text-xl font-bold tracking-tight">
                    Prop<span className="text-amber-400">Nest</span>
                  </span>
                  <p className="text-xs text-stone-400 mt-0.5">Admin Control Panel</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-lg text-stone-300 hover:bg-emerald-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-5 space-y-2">
                {navItems.map(({ to, label, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className={linkClass(to)}
                  >
                    <Icon className="w-4 h-4" /> {label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-2 pt-5 border-t border-emerald-900">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 text-xs text-stone-300 hover:text-white rounded-xl hover:bg-emerald-900"
              >
                <ExternalLink className="w-4 h-4" /> View Public Website
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-red-300 hover:text-white rounded-xl hover:bg-red-950/60"
              >
                <LogOut className="w-4 h-4" /> Logout Admin
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar (md ani mothya screen var) */}
      <aside className="hidden md:flex w-64 bg-emerald-950 text-white min-h-screen p-5 flex-col justify-between shrink-0">
        <div>
          <div className="px-2 pb-6 border-b border-emerald-900">
            <span className="text-xl font-bold tracking-tight">
              Prop<span className="text-amber-400">Nest</span>
            </span>
            <p className="text-xs text-stone-400 mt-0.5">Admin Control Panel</p>
          </div>

          <nav className="mt-6 space-y-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} className={linkClass(to)}>
                <Icon className="w-4 h-4" /> {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-2 pt-6 border-t border-emerald-900">
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2.5 text-xs text-stone-300 hover:text-white rounded-xl hover:bg-emerald-900"
          >
            <ExternalLink className="w-4 h-4" /> View Public Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-red-300 hover:text-white rounded-xl hover:bg-red-950/60"
          >
            <LogOut className="w-4 h-4" /> Logout Admin
          </button>
        </div>
      </aside>
    </>
  );
}