import { Link } from "react-router-dom";
import { Building, CheckCircle, MessageSquare, Users, Plus } from "lucide-react";
import { initialProperties, initialEnquiries, initialUsers } from "../data/mockData";
import AdminSidebar from "../components/AdminSidebar";

export default function Dashboard() {
  const availableCount = initialProperties.filter((p) => p.status === "available").length;
  const newLeadsCount = initialEnquiries.filter((e) => e.status === "new").length;

  return (
    <div className="flex min-h-screen bg-stone-100">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Welcome back, PropNest Administrator
            </p>
          </div>
          <Link
            to="/admin/add-property"
            className="bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl inline-flex items-center gap-2 self-start"
          >
            <Plus className="w-4 h-4 text-amber-400" /> Add New Property
          </Link>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-stone-200">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-900 flex items-center justify-center mb-3">
              <Building className="w-5 h-5" />
            </div>
            <p className="text-xs text-slate-500 font-medium">Total Properties</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{initialProperties.length}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200">
            <div className="w-10 h-10 rounded-xl bg-green-50 text-green-700 flex items-center justify-center mb-3">
              <CheckCircle className="w-5 h-5" />
            </div>
            <p className="text-xs text-slate-500 font-medium">Available Listings</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{availableCount}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3">
              <MessageSquare className="w-5 h-5" />
            </div>
            <p className="text-xs text-slate-500 font-medium">New Enquiries / Visits</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{newLeadsCount}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-3">
              <Users className="w-5 h-5" />
            </div>
            <p className="text-xs text-slate-500 font-medium">Registered Buyers</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{initialUsers.length}</p>
          </div>
        </div>

        {/* Recent Requests */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900">Recent Site Visit & Enquiry Requests</h2>
            <Link to="/admin/leads" className="text-xs font-semibold text-emerald-800 hover:underline">
              Manage All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-stone-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3">Buyer</th>
                  <th className="py-3">Property</th>
                  <th className="py-3">Type</th>
                  <th className="py-3">Visit Slot</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {initialEnquiries.slice(0, 5).map((e) => (
                  <tr key={e.id}>
                    <td className="py-3 font-medium text-slate-900">
                      {e.buyerName} <span className="block text-xs text-slate-400">{e.phone}</span>
                    </td>
                    <td className="py-3 text-slate-700">{e.propertyTitle}</td>
                    <td className="py-3 capitalize text-xs font-semibold">{e.type.replace("_", " ")}</td>
                    <td className="py-3 text-xs text-slate-600">
                      {e.visitDate ? `${e.visitDate} (${e.visitTime})` : "—"}
                    </td>
                    <td className="py-3">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 uppercase">
                        {e.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}