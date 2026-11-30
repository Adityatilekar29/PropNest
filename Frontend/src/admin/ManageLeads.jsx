import { useState } from "react";
import { Navigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";

export default function ManageLeads({
  isAdmin,
  onAdminLogout,
  enquiries,
  onUpdateEnquiryStatus,
  users
}) {
  const [tab, setTab] = useState("site_visit");

  if (!isAdmin) return <Navigate to="/admin/login" />;

  const filteredLeads = enquiries.filter((e) => e.type === tab);

  return (
    <div className="flex min-h-screen bg-[#FAF9F6]">
      <AdminSidebar onAdminLogout={onAdminLogout} />

      <main className="flex-1 p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Leads, Site Visits & Buyers</h1>
            <p className="text-xs text-slate-500 mt-0.5">Track customer requests and update follow-up status</p>
          </div>

          <div className="flex bg-white border border-stone-200 p-1 rounded-xl self-start">
            <button
              onClick={() => setTab("site_visit")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                tab === "site_visit" ? "bg-emerald-900 text-white" : "text-slate-600"
              }`}
            >
              Site Visits
            </button>
            <button
              onClick={() => setTab("enquiry")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                tab === "enquiry" ? "bg-emerald-900 text-white" : "text-slate-600"
              }`}
            >
              Enquiries
            </button>
            <button
              onClick={() => setTab("users")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                tab === "users" ? "bg-emerald-900 text-white" : "text-slate-600"
              }`}
            >
              Buyers ({users.length})
            </button>
          </div>
        </div>

        {tab === "users" ? (
          <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 text-xs uppercase text-slate-500 border-b border-stone-200">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="p-4 font-semibold text-slate-900">{u.name}</td>
                    <td className="p-4 text-slate-600">{u.email}</td>
                    <td className="p-4 text-slate-600">{u.phone}</td>
                    <td className="p-4 text-xs text-slate-500">{u.joined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 text-xs uppercase text-slate-500 border-b border-stone-200">
                <tr>
                  <th className="p-4">Buyer Details</th>
                  <th className="p-4">Property</th>
                  {tab === "site_visit" && <th className="p-4">Visit Schedule</th>}
                  <th className="p-4">Message</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="p-4">
                      <p className="font-bold text-slate-900">{lead.buyerName}</p>
                      <p className="text-xs text-slate-500">{lead.phone} • {lead.buyerEmail}</p>
                    </td>
                    <td className="p-4 font-medium text-slate-800">{lead.propertyTitle}</td>
                    {tab === "site_visit" && (
                      <td className="p-4 text-xs font-semibold text-emerald-900">
                        {lead.visitDate} ({lead.visitTime})
                      </td>
                    )}
                    <td className="p-4 text-xs text-slate-600 max-w-xs">{lead.message || "—"}</td>
                    <td className="p-4">
                      <select
                        value={lead.status}
                        onChange={(e) => onUpdateEnquiryStatus(lead.id, e.target.value)}
                        className="text-xs font-bold uppercase px-3 py-1.5 rounded-xl border border-stone-300 bg-white"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}