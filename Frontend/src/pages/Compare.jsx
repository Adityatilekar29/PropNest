import { Link } from "react-router-dom";
import { Scale, Trash2 } from "lucide-react";

export default function Compare({ properties, compareIds, onToggleCompare }) {
  const selected = properties.filter((p) => compareIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5">
          <Scale className="w-7 h-7 text-emerald-800" /> Compare Properties
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Select up to 3 properties using the scale icon on any property card.
        </p>
      </div>

      {selected.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
          <p className="text-lg font-semibold text-slate-800">No properties added for comparison</p>
          <Link
            to="/properties"
            className="mt-4 inline-block bg-emerald-900 text-white text-sm px-5 py-2.5 rounded-xl"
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
                  <th key={p.id} className="p-4 min-w-[240px]">
                    <img src={p.image} alt={p.title} className="w-full h-36 object-cover rounded-xl mb-3" />
                    <Link to={`/properties/${p.id}`} className="font-bold text-slate-900 hover:text-emerald-800">
                      {p.title}
                    </Link>
                    <button
                      onClick={() => onToggleCompare(p.id)}
                      className="mt-2 text-xs text-red-600 flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              <tr>
                <td className="p-4 font-semibold text-slate-600">Price</td>
                {selected.map((p) => (
                  <td key={p.id} className="p-4 font-bold text-emerald-900">{p.priceLabel}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-600">City & Locality</td>
                {selected.map((p) => (
                  <td key={p.id} className="p-4">{p.locality}, {p.city}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-600">Configuration</td>
                {selected.map((p) => (
                  <td key={p.id} className="p-4">{p.bhk > 0 ? `${p.bhk} BHK` : p.category}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-600">Area</td>
                {selected.map((p) => (
                  <td key={p.id} className="p-4">{p.areaSqft} sq.ft</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-600">Furnishing</td>
                {selected.map((p) => (
                  <td key={p.id} className="p-4 capitalize">{p.furnishing}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-600">Amenities</td>
                {selected.map((p) => (
                  <td key={p.id} className="p-4 text-xs text-slate-600">{p.amenities.join(", ")}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}