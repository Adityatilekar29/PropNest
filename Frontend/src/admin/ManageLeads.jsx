import { useState } from "react";
import { initialEnquiries, initialUsers } from "../data/mockData";
import AdminSidebar from "../components/AdminSidebar";

export default function ManageLeads() {
  const [tab, setTab] = useState("enquiries");

  return (
    <div className="flex min-h-screen bg-stone-100">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Enquiries, Site Visits & Buyers</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Follow up with interested buyers and update lead status.
            </p>
          </div>

          <div className="bg-white border border-stone-200 p-1 rounded-xl flex">
            <button
              onClick={() => setTab("enquiries")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                tab === "enquiries" ? "bg-emerald-900 text-white" : "text-slate-600"
              }`}
            >
              Enquiries & Visits ({initialEnquiries.length})
            </button>
            <button
              onClick={() => setTab("users")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                tab === "users" ? "bg-emerald-900 text-white" : "text-slate-600"
              }`}
            >
              Registered Users ({initialUsers.length})
            </button>
          </div>
        </div>

        {tab === "enquiries" ? (
          <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 border-b border-stone-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-4">Buyer Details</th>
                  <th className="p-4">Property</th>
                  <th className="p-4">Request Type</th>
                  <th className="p-4">Date & Message</th>
                  <th className="p-4">Lead Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {initialEnquiries.map((e) => (
                  <tr key={e.id}>
                    <td className="p-4">
                      <p className="font-bold text-slate-900">{e.buyerName}</p>
                      <p className="text-xs text-slate-500">{e.phone} • {e.buyerEmail}</p>
                    </td>
                    <td className="p-4 font-medium text-slate-800">{e.propertyTitle}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          e.type === "site_visit"
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {e.type === "site_visit" ? "Site Visit" : "Enquiry"}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-slate-600 max-w-xs">
                      {e.visitDate && (
                        <p className="font-semibold text-slate-800">
                          {e.visitDate} at {e.visitTime}
                        </p>
                      )}
                      <p className="mt-0.5">{e.message || "No extra note"}</p>
                    </td>
                    <td className="p-4">
                      <select
                        defaultValue={e.status}
                        className="border border-stone-200 rounded-lg px-3 py-1.5 text-xs font-semibold bg-white"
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
        ) : (
          <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 border-b border-stone-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {initialUsers.map((u) => (
                  <tr key={u.id}>
                    <td className="p-4 font-bold text-slate-900">{u.name}</td>
                    <td className="p-4 text-slate-600">{u.email}</td>
                    <td className="p-4 text-slate-600">{u.phone}</td>
                    <td className="p-4">
                      <span className="bg-stone-100 text-slate-700 px-2.5 py-1 rounded-full text-xs font-semibold capitalize">
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-slate-500">{u.joined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}