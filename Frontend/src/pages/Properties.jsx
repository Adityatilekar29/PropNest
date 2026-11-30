import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, SlidersHorizontal, LayoutGrid, Map, MapPin, RotateCcw } from "lucide-react";
import PropertyCard from "../components/PropertyCard";

export default function Properties({
  properties,
  savedIds,
  onToggleSave,
  compareIds,
  onToggleCompare
}) {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [listingType, setListingType] = useState(searchParams.get("type") || "");
  const [category, setCategory] = useState("");
  const [bhk, setBhk] = useState("");
  const [furnishing, setFurnishing] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'map'

  const resetFilters = () => {
    setSearch("");
    setCity("");
    setListingType("");
    setCategory("");
    setBhk("");
    setFurnishing("");
    setSortBy("newest");
  };

  // Simple beginner-friendly filtering
  const filteredProperties = properties
    .filter((item) => {
      const matchSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.locality.toLowerCase().includes(search.toLowerCase());
      const matchCity = city ? item.city === city : true;
      const matchType = listingType ? item.listingType === listingType : true;
      const matchCategory = category ? item.category === category : true;
      const matchBhk = bhk ? item.bhk === Number(bhk) : true;
      const matchFurnishing = furnishing ? item.furnishing === furnishing : true;
      return matchSearch && matchCity && matchType && matchCategory && matchBhk && matchFurnishing;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Explore Properties</h1>
          <p className="text-sm text-slate-500 mt-1">
            Showing {filteredProperties.length} verified properties
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-sm text-slate-700"
          >
            <option value="newest">Sort: Featured First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>

          <div className="bg-white border border-stone-200 rounded-xl p-1 flex">
            <button
              onClick={() => setViewMode("grid")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
                viewMode === "grid" ? "bg-emerald-900 text-white" : "text-slate-600"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" /> Grid
            </button>
            <button
              onClick={() => setViewMode("map")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
                viewMode === "map" ? "bg-emerald-900 text-white" : "text-slate-600"
              }`}
            >
               Map
            </button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-800" /> Filter Listings
          </span>
          <button
            onClick={resetFilters}
            className="text-xs text-amber-700 hover:underline flex items-center gap-1 font-medium"
          >
            <RotateCcw className="w-3 h-3" /> Reset All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search locality or title..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-stone-200 rounded-xl focus:outline-emerald-800"
            />
          </div>

          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="px-3 py-2 text-sm border border-stone-200 rounded-xl bg-white"
          >
            <option value="">All Cities</option>
            <option value="Pune">Pune</option>
            <option value="Nashik">Nashik</option>
            <option value="Baramati">Baramati</option>
            <option value="Mumbai">Mumbai</option>
          </select>

          <select
            value={listingType}
            onChange={(e) => setListingType(e.target.value)}
            className="px-3 py-2 text-sm border border-stone-200 rounded-xl bg-white"
          >
            <option value="">Buy & Rent</option>
            <option value="buy">For Buy</option>
            <option value="rent">For Rent</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 text-sm border border-stone-200 rounded-xl bg-white"
          >
            <option value="">All Types</option>
            <option value="flat">Flat / Apartment</option>
            <option value="house">Villa / Bungalow</option>
            <option value="plot">NA Plot</option>
            <option value="shop">Commercial Shop</option>
          </select>

          <select
            value={bhk}
            onChange={(e) => setBhk(e.target.value)}
            className="px-3 py-2 text-sm border border-stone-200 rounded-xl bg-white"
          >
            <option value="">Any BHK</option>
            <option value="2">2 BHK</option>
            <option value="3">3 BHK</option>
            <option value="4">4 BHK</option>
          </select>
        </div>
      </div>

      {/* Results View */}
      {filteredProperties.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
          <p className="text-lg font-semibold text-slate-800">No properties match your filters</p>
          <p className="text-sm text-slate-500 mt-1">Try resetting filters or choosing another city.</p>
          <button
            onClick={resetFilters}
            className="mt-4 bg-emerald-900 text-white text-sm px-5 py-2.5 rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProperties.map((item) => (
            <PropertyCard
              key={item.id}
              property={item}
              isSaved={savedIds.includes(item.id)}
              onToggleSave={onToggleSave}
              isCompared={compareIds.includes(item.id)}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      ) : (
        /* Interactive Map Pin Preview (Ready for Leaflet later) */
        <div className="bg-emerald-950/5 border border-stone-300 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-emerald-950">
              Interactive Location Pins (Leaflet / OpenStreetMap Ready)
            </p>
            <span className="text-xs text-slate-500">Click any pin card to view property</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProperties.map((item) => (
              <Link
                key={item.id}
                to={`/properties/${item.id}`}
                className="bg-white p-4 rounded-xl border border-stone-200 hover:border-emerald-800 flex items-start gap-3 shadow-sm transition"
              >
                <div className="p-2.5 bg-amber-100 text-amber-800 rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 line-clamp-1">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.locality}, {item.city}</p>
                  <p className="text-xs font-mono text-stone-400 mt-1">
                    Lat: {item.lat} | Lng: {item.lng}
                  </p>
                  <p className="text-sm font-bold text-emerald-900 mt-1">{item.priceLabel}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}