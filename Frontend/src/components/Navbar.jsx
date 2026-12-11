import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Building2, Heart, Scale, ShieldCheck, LogOut, Menu, X } from "lucide-react";
import toast from "react-hot-toast";

export default function Navbar({ compareCount = 0 }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isBuyerLoggedIn = Boolean(token && user?.role === "buyer");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setMobileOpen(false);
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path
      ? "text-emerald-800 font-semibold bg-emerald-50 px-3.5 py-1.5 rounded-full"
      : "text-slate-600 hover:text-emerald-800 px-3.5 py-1.5 transition";

  const mobileLinkClass = (path) =>
    location.pathname === path
      ? "block px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-900 font-semibold text-sm"
      : "block px-4 py-2.5 rounded-xl text-slate-700 hover:bg-stone-100 text-sm font-medium";

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5">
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

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 text-sm">
          <Link to="/" className={isActive("/")}>Home</Link>
          <Link to="/properties" className={isActive("/properties")}>Properties</Link>
          <Link to="/compare" className={`${isActive("/compare")} flex items-center gap-1.5`}>
            <Scale className="w-4 h-4" /> Compare
            {compareCount > 0 && (
              <span className="bg-amber-500 text-emerald-950 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {compareCount}
              </span>
            )}
          </Link>
          <Link to="/emi" className={isActive("/emi")}>EMI Calculator</Link>
          <Link to="/about" className={isActive("/about")}>About</Link>
          <Link to="/contact" className={isActive("/contact")}>Contact</Link>
        </nav>

        {/* Right Buttons + Mobile 3-Line Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {isBuyerLoggedIn ? (
            <>
              <Link
                to="/account"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-1.5 bg-stone-100 hover:bg-emerald-50 text-slate-800 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition"
              >
                <Heart className="w-4 h-4 text-emerald-800" />
                <span>{user.name?.split(" ")[0] || "Account"}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="hidden sm:flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 px-3.5 py-2 rounded-xl text-sm font-semibold transition"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-slate-700 hover:text-emerald-800 px-2 py-2"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="bg-emerald-900 hover:bg-emerald-800 text-white text-xs sm:text-sm font-medium px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-sm transition"
              >
                Register
              </Link>
            </>
          )}

          <Link
            to="/admin/login"
            title="Admin Portal"
            className="hidden md:flex items-center gap-1 text-xs text-stone-500 hover:text-emerald-900 border border-stone-200 px-2.5 py-2 rounded-xl"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin
          </Link>

          {/* 3-Line Hamburger Button (Fakt Mobile/Small Screen var disel) */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-xl border border-stone-200 text-slate-700 hover:bg-stone-100"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-stone-200 px-4 py-4 space-y-1.5 shadow-lg">
          <Link to="/" onClick={() => setMobileOpen(false)} className={mobileLinkClass("/")}>
            Home
          </Link>
          <Link to="/properties" onClick={() => setMobileOpen(false)} className={mobileLinkClass("/properties")}>
            Properties
          </Link>
          <Link to="/compare" onClick={() => setMobileOpen(false)} className={mobileLinkClass("/compare")}>
            Compare {compareCount > 0 ? `(${compareCount})` : ""}
          </Link>
          <Link to="/emi" onClick={() => setMobileOpen(false)} className={mobileLinkClass("/emi")}>
            EMI Calculator
          </Link>
          <Link to="/about" onClick={() => setMobileOpen(false)} className={mobileLinkClass("/about")}>
            About
          </Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)} className={mobileLinkClass("/contact")}>
            Contact
          </Link>

          <div className="pt-2 mt-2 border-t border-stone-100 flex items-center justify-between">
            <Link
              to="/admin/login"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 px-3 py-2"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-800" /> Admin Portal
            </Link>

            {isBuyerLoggedIn && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 px-3.5 py-2 rounded-xl"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}