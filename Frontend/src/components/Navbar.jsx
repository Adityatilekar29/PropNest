import { Link, useLocation } from "react-router-dom";
import { Building2, Heart, Scale, User, LogOut, ShieldCheck } from "lucide-react";

export default function Navbar({ currentUser, onLogout, compareCount }) {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? "text-emerald-800 font-semibold bg-emerald-50 px-3.5 py-1.5 rounded-full"
      : "text-slate-600 hover:text-emerald-800 px-3.5 py-1.5 transition";

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-900 text-amber-400 flex items-center justify-center shadow-sm">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Prop<span className="text-emerald-800">Nest</span>
            </span>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 -mt-1">
              Signature Realty
            </p>
          </div>
        </Link>

        {/* Center Links */}
        <nav className="hidden md:flex items-center gap-1 text-sm">
          <Link to="/" className={isActive("/")}>Home</Link>
          <Link to="/properties" className={isActive("/properties")}>Properties</Link>
          <Link to="/compare" className={`${isActive("/compare")} flex items-center gap-1.5`}>
            <Scale className="w-4 h-4" />
            Compare
            {compareCount > 0 && (
              <span className="bg-amber-600 text-white text-xs px-1.5 py-0.2 rounded-full">
                {compareCount}
              </span>
            )}
          </Link>
          <Link to="/emi" className={isActive("/emi")}>EMI Calculator</Link>
          <Link to="/about" className={isActive("/about")}>About</Link>
          <Link to="/contact" className={isActive("/contact")}>Contact</Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {currentUser ? (
            <>
              <Link
                to="/account"
                className="flex items-center gap-2 bg-stone-100 hover:bg-emerald-50 text-slate-800 px-3.5 py-2 rounded-xl text-sm font-medium transition"
              >
                <Heart className="w-4 h-4 text-emerald-800" />
                <span>{currentUser.name.split(" ")[0]}</span>
              </Link>
              <button
                onClick={onLogout}
                title="Logout"
                className="p-2 text-slate-500 hover:text-red-600 rounded-xl hover:bg-red-50 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-slate-700 hover:text-emerald-800 px-3 py-2"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm transition"
              >
                Register
              </Link>
            </>
          )}
          <Link
            to="/admin/login"
            title="Admin Portal"
            className="hidden sm:flex items-center gap-1 text-xs text-stone-500 hover:text-emerald-900 border border-stone-200 px-2.5 py-2 rounded-xl"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}