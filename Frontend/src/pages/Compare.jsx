import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Scale, X } from "lucide-react";
import AuthUser from "../helper/AuthUser";
import { IMG_URL } from "../helper/url_helper";

export default function Compare({ compareIds = [], onToggleCompare }) {
  const [properties, setProperties] = useState([]);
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

  // User ne select kelelya properties (nasel tar pahilya 3 properties)
  const matched = properties.filter((p) => compareIds.includes(p._id));
  const selected = (matched.length > 0 ? matched : properties).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5">
          <Scale className="w-7 h-7 text-emerald-800" /> Compare Properties
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Side-by-side comparison of shortlisted properties.
        </p>
      </div>

      {selected.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
          <p className="text-base font-semibold text-slate-800">No properties available to compare</p>
          <Link
            to="/properties"
            className="inline-block mt-4 bg-emerald-900 text-white text-sm px-5 py-2.5 rounded-xl"
          >
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50">
                <th className="p-4 text-xs uppercase text-slate-500 w-44">Feature</th>
                {selected.map((p) => (
                  <th key={p._id} className="p-4 min-w-[240px] relative">
                    {matched.length > 0 && onToggleCompare && (
                      <button
                        onClick={() => onToggleCompare(p._id)}
                        title="Remove from compare"
                        className="absolute top-6 right-6 bg-white/90 hover:bg-red-500 hover:text-white text-slate-700 p-1 rounded-full shadow"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <img
                      src={
                        p.images?.[0]?.url
                          ? `${IMG_URL}/${p.images[0].url}`
                          : "https://via.placeholder.com/400x250?text=PropNest"
                      }
                      alt={p.title}
                      className="w-full h-36 object-cover rounded-xl mb-3"
                    />
                    <Link
                      to={`/properties/${p._id}`}
                      className="font-bold text-slate-900 hover:text-emerald-800"
                    >
                      {p.title}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              <tr>
                <td className="p-4 font-semibold text-slate-600">Price</td>
                {selected.map((p) => (
                  <td key={p._id} className="p-4 font-bold text-emerald-900">
                    ₹{Number(p.price || 0).toLocaleString("en-IN")}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-600">Listing Type</td>
                {selected.map((p) => (
                  <td key={p._id} className="p-4 capitalize">
                    For {p.listingType}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-600">City & Locality</td>
                {selected.map((p) => (
                  <td key={p._id} className="p-4">
                    {p.locality}, {p.city}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-600">Configuration</td>
                {selected.map((p) => (
                  <td key={p._id} className="p-4 capitalize">
                    {p.bhk > 0 ? `${p.bhk} BHK` : p.category}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-600">Area</td>
                {selected.map((p) => (
                  <td key={p._id} className="p-4">
                    {p.areaSqft} sq.ft
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-600">Furnishing</td>
                {selected.map((p) => (
                  <td key={p._id} className="p-4 capitalize">
                    {p.furnishing}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-600">Amenities</td>
                {selected.map((p) => (
                  <td key={p._id} className="p-4 text-xs text-slate-600">
                    {p.amenities?.length > 0 ? p.amenities.join(", ") : "—"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}