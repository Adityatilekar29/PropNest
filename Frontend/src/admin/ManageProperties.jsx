import { Navigate, Link } from "react-router-dom";
import { Plus, Pencil, Trash2 } from "lucide-react";
import AdminSidebar from "../components/AdminSidebar";

export default function ManageProperties({
  isAdmin,
  onAdminLogout,
  properties,
  onUpdateStatus,
  onDeleteProperty
}) {
  if (!isAdmin) return <Navigate to="/admin/login" />;

  return (
    <div className="flex min-h-screen bg-[#FAF9F6]">
      <AdminSidebar onAdminLogout={onAdminLogout} />

      <main className="flex-1 p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">All Properties ({properties.length})</h1>
            <p className="text-xs text-slate-500 mt-0.5">Update availability status, edit details, or remove listings</p>
          </div>
          <Link
            to="/admin/add-property"
            className="bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl inline-flex items-center gap-2 self-start"
          >
            <Plus className="w-4 h-4 text-amber-400" /> Add Property
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-slate-500 border-b border-stone-200">
              <tr>
                <th className="p-4">Property</th>
                <th className="p-4">City</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {properties.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50/60">
                  <td className="p-4 flex items-center gap-3">
                    <img src={p.image} alt={p.title} className="w-14 h-11 rounded-lg object-cover shrink-0" />
                    <div>
                      <p className="font-bold text-slate-900">{p.title}</p>
                      <p className="text-xs text-slate-500 capitalize">
                        For {p.listingType} • {p.category} {p.bhk > 0 ? `• ${p.bhk} BHK` : ""}
                      </p>
                    </div>
                  </td>
                  <td className="p-4 text-slate-700">{p.locality}, {p.city}</td>
                  <td className="p-4 font-bold text-emerald-900">{p.priceLabel}</td>
                  <td className="p-4">
                    <select
                      value={p.status}
                      onChange={(e) => onUpdateStatus(p.id, e.target.value)}
                      className={`text-xs font-bold uppercase px-3 py-1.5 rounded-xl border ${
                        p.status === "available"
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                          : "bg-red-50 text-red-700 border-red-200"
                      }`}
                    >
                      <option value="available">Available</option>
                      <option value="sold">Sold</option>
                      <option value="rented">Rented</option>
                    </select>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <Link
                      to={`/admin/edit-property/${p.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-emerald-900 bg-stone-100 px-3 py-1.5 rounded-lg"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit
                    </Link>
                    <button
                      onClick={() => onDeleteProperty(p.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}