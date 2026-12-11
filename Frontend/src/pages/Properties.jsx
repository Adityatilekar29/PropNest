import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import PropertyCard from "../components/PropertyCard";
import AuthUser from "../helper/AuthUser";

export default function Properties({ compareIds = [], onToggleCompare }) {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [listingType, setListingType] = useState(searchParams.get("type") || "");
  const [category, setCategory] = useState("");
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

  // Tuzach 5-line filter logic (fakta real properties state var)
  const filteredProperties = properties.filter((item) => {
    const matchSearch =
      item.title?.toLowerCase().includes(search.toLowerCase()) ||
      item.locality?.toLowerCase().includes(search.toLowerCase());
    const matchCity = city ? item.city === city : true;
    const matchType = listingType ? item.listingType === listingType : true;
    const matchCat = category ? item.category === category : true;
    return matchSearch && matchCity && matchType && matchCat;
  });

  const resetFilters = () => {
    setSearch("");
    setCity("");
    setListingType("");
    setCategory("");
  };
  useEffect(() => {
    setCity(searchParams.get("city") || "");
    setListingType(searchParams.get("type") || "");
  }, [searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Explore Properties</h1>
        <p className="text-sm text-slate-500 mt-1">
          Showing {filteredProperties.length} verified properties
        </p>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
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
            <option value="office">Office Space</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {filteredProperties.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
          <p className="text-lg font-semibold text-slate-800">No properties match your filters</p>
          <button onClick={resetFilters} className="mt-4 bg-emerald-900 text-white text-sm px-5 py-2.5 rounded-xl">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProperties.map((item) => (
            <PropertyCard
              key={item._id}
              property={item}
              isCompared={compareIds.includes(item._id)}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      )}
    </div>
  );
}