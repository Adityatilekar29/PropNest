import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShieldCheck, KeyRound, BadgeIndianRupee, ArrowRight, Sparkles } from "lucide-react";
import PropertyCard from "../components/PropertyCard";
import AuthUser from "../helper/AuthUser";

export default function Home({ compareIds = [], onToggleCompare }) {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [city, setCity] = useState("");
  const [listingType, setListingType] = useState("buy");
  const { http } = AuthUser();

  const fetchProperties = async () => {
    try {
      const res = await http.get("/properties/get");
      setProperties(res.data.property || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Featured tick kelelya properties (nasel tar latest 3 properties)
  const featured = properties.filter((p) => p.featured);
  const featuredList = (featured.length > 0 ? featured : properties).slice(0, 3);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    navigate(`/properties?city=${city}&type=${listingType}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-emerald-950 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-900/90 border border-emerald-700 text-amber-300 text-xs font-semibold px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% Direct Company Verified Listings</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Architecture That Feels Like{" "}
              <span className="text-amber-400">Home.</span>
            </h1>

            <p className="text-stone-300 text-base sm:text-lg max-w-xl leading-relaxed">
              Explore handpicked flats, independent villas, commercial spaces, and NA plots across Maharashtra with transparent pricing and instant site-visit booking.
            </p>

            <form
              onSubmit={handleHeroSearch}
              className="bg-white p-2.5 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-2 max-w-2xl"
            >
              <div className="flex bg-stone-100 rounded-xl p-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setListingType("buy")}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                    listingType === "buy" ? "bg-emerald-900 text-white" : "text-slate-600"
                  }`}
                >
                  Buy
                </button>
                <button
                  type="button"
                  onClick={() => setListingType("rent")}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                    listingType === "rent" ? "bg-emerald-900 text-white" : "text-slate-600"
                  }`}
                >
                  Rent
                </button>
              </div>

              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="flex-1 px-4 py-2.5 text-sm text-slate-800 bg-transparent focus:outline-none"
              >
                <option value="">All Cities (Pune, Nashik, Baramati, Mumbai)</option>
                <option value="Pune">Pune</option>
                <option value="Nashik">Nashik</option>
                <option value="Baramati">Baramati</option>
                <option value="Mumbai">Mumbai</option>
              </select>

              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-sm px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Search className="w-4 h-4" /> Search
              </button>
            </form>

            <div className="pt-4 flex flex-wrap gap-8 border-t border-emerald-900/80">
              <div>
                <p className="text-2xl font-bold text-white">{properties.length}+</p>
                <p className="text-xs text-stone-400">Verified Properties</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-400">Zero</p>
                <p className="text-xs text-stone-400">Hidden Brokerage</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">4 Cities</p>
                <p className="text-xs text-stone-400">Prime Maharashtra Hubs</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden border-4 border-emerald-900 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=95"
                alt="Luxury Villa"
                className="w-full h-[420px] object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white text-slate-900 p-4 rounded-2xl shadow-xl border border-stone-200 max-w-[230px]">
              <p className="text-xs font-bold text-amber-600 uppercase">Instant Visits</p>
              <p className="text-sm font-semibold mt-0.5">
                Book a physical site visit in 30 seconds
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Curated Portfolio
            </p>
            <h2 className="text-3xl font-bold text-slate-900 mt-1">
              Featured Signature Properties
            </h2>
          </div>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 hover:text-amber-700"
          >
            View All Properties <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredList.map((item) => (
            <PropertyCard
              key={item._id}
              property={item}
              isCompared={compareIds.includes(item._id)}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      </section>

      {/* Why PropNest */}
      <section className="bg-stone-100/80 border-y border-stone-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Why Buyers Trust PropNest</h2>
            <p className="text-slate-600 text-sm mt-2">
              Every listing is directly managed by our in-house property team—no middlemen, no fake photos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-7 rounded-2xl border border-stone-200">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-900 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Clear Title & Legal Check</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Every flat, villa, and NA plot undergoes strict RERA and legal document verification before going live.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-stone-200">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
                <KeyRound className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Guided Site Visits</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Schedule a visit at your preferred date and time directly from the property page and track status online.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-stone-200">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-900 flex items-center justify-center mb-4">
                <BadgeIndianRupee className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Transparent Pricing</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Compare properties side-by-side and plan your monthly home loan budget with our built-in EMI calculator.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}