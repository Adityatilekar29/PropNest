import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { initialProperties } from "../data/mockData";
import AdminSidebar from "../components/AdminSidebar";

export default function ManageProperties() {
  return (
    <div className="flex min-h-screen bg-stone-100">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Manage Properties</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Total {initialProperties.length} listings in company portfolio
            </p>
          </div>
          <Link
            to="/admin/add-property"
            className="bg-emerald-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4 text-amber-400" /> Add Property
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 border-b border-stone-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4">Property</th>
                <th className="p-4">City</th>
                <th className="p-4">Type</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {initialProperties.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50/70">
                  <td className="p-4 flex items-center gap-3">
                    <img src={p.image} alt={p.title} className="w-14 h-11 rounded-lg object-cover shrink-0" />
                    <div>
                      <p className="font-bold text-slate-900 line-clamp-1">{p.title}</p>
                      <p className="text-xs text-slate-400">{p.locality}</p>
                    </div>
                  </td>
                  <td className="p-4 text-slate-700">{p.city}</td>
                  <td className="p-4 capitalize text-xs font-semibold">
                    {p.listingType} • {p.category}
                  </td>
                  <td className="p-4 font-bold text-emerald-900">{p.priceLabel}</td>
                  <td className="p-4">
                    <span className="border border-stone-200 rounded-lg px-2.5 py-1 text-xs font-semibold bg-emerald-50 text-emerald-800 capitalize">
                      {p.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <Link
                      to={`/admin/edit-property/${p.id}`}
                      className="inline-flex p-2 text-slate-600 hover:text-emerald-900 hover:bg-stone-100 rounded-lg"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      className="inline-flex p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}