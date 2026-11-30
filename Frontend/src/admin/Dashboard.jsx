import { Navigate, Link } from "react-router-dom";
import { Building2, CheckCircle2, Tag, MessageSquare, Calendar, Users, Plus } from "lucide-react";
import AdminSidebar from "../components/AdminSidebar";

export default function Dashboard({ isAdmin, onAdminLogout, properties, enquiries, users }) {
  if (!isAdmin) return <Navigate to="/admin/login" />;

  const availableCount = properties.filter((p) => p.status === "available").length;
  const soldRentedCount = properties.filter((p) => p.status !== "available").length;
  const newEnquiriesCount = enquiries.filter((e) => e.status === "new").length;
  const siteVisitsCount = enquiries.filter((e) => e.type === "site_visit").length;

  const stats = [
    { label: "Total Properties", value: properties.length, icon: Building2, color: "bg-emerald-50 text-emerald-900" },
    { label: "Available Listings", value: availableCount, icon: CheckCircle2, color: "bg-green-50 text-green-800" },
    { label: "Sold / Rented", value: soldRentedCount, icon: Tag, color: "bg-amber-50 text-amber-800" },
    { label: "New Enquiries", value: newEnquiriesCount, icon: MessageSquare, color: "bg-blue-50 text-blue-800" },
    { label: "Site Visits", value: siteVisitsCount, icon: Calendar, color: "bg-purple-50 text-purple-800" },
    { label: "Registered Buyers", value: users.length, icon: Users, color: "bg-stone-100 text-slate-800" }
  ];

  return (
    <div className="flex min-h-screen bg-[#FAF9F6]">
      <AdminSidebar onAdminLogout={onAdminLogout} />

      <main className="flex-1 p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
            <p className="text-xs text-slate-500 mt-0.5">Live summary of properties, leads, and site visits</p>
          </div>
          <Link
            to="/admin/add-property"
            className="bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl inline-flex items-center gap-2 self-start"
          >
            <Plus className="w-4 h-4 text-amber-400" /> Add New Property
          </Link>
        </div>

        {/* 6 Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-stone-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">{item.label}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{item.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Enquiries & Visits */}
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
          <div className="p-5 border-b border-stone-100 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Recent Enquiries & Site Visits</h2>
            <Link to="/admin/leads" className="text-xs font-semibold text-emerald-800 hover:underline">
              Manage All →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-4">Buyer</th>
                  <th className="p-4">Property</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {enquiries.slice(0, 5).map((item) => (
                  <tr key={item.id}>
                    <td className="p-4">
                      <p className="font-semibold text-slate-900">{item.buyerName}</p>
                      <p className="text-xs text-slate-500">{item.phone}</p>
                    </td>
                    <td className="p-4 text-slate-700">{item.propertyTitle}</td>
                    <td className="p-4">
                      <span className="text-xs font-semibold capitalize bg-stone-100 px-2.5 py-1 rounded-full">
                        {item.type.replace("_", " ")}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-xs font-bold uppercase px-2.5 py-1 rounded-full ${
                          item.status === "new"
                            ? "bg-amber-100 text-amber-800"
                            : item.status === "contacted"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}