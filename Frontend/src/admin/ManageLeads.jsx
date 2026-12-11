import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import AuthUser from "../helper/AuthUser";
import toast from "react-hot-toast";

export default function ManageLeads() {
  const [tab, setTab] = useState("enquiries");
  const [enquiry, setEnquiry] = useState([]);
  const [users, setUsers] = useState([]);
  const { http } = AuthUser();

  const fetchEnquiryAndUsers = async () => {
    try {
      // Fix 1 & 2: Spelling '/enquiries/all' ani array extract
      const enq = await http.get("/enquiries/all");
      setEnquiry(enq.data.enquiries || enq.data || []);

      const user = await http.get("/users/all");
      setUsers(user.data.users || user.data || []);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch leads & users");
    }
  };

  // Fix 5: Lead status update karnyasathi PUT request
  const handleStatusChange = async (id, newStatus) => {
    try {
      await http.put(`/enquiries/status/${id}`, { status: newStatus });
      toast.success("Lead status updated");
      setEnquiry((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status: newStatus } : item))
      );
    } catch (error) {
      console.log(error);
      toast.error("Failed to update status");
    }
  };

  useEffect(() => {
    fetchEnquiryAndUsers();
  }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-stone-50">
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
              className={`px-4 py-2 rounded-lg text-xs font-semibold ${tab === "enquiries" ? "bg-emerald-900 text-white" : "text-slate-600"
                }`}
            >
              {/* Fix 3: Real count */}
              Enquiries & Visits ({enquiry.length})
            </button>
            <button
              onClick={() => setTab("users")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold ${tab === "users" ? "bg-emerald-900 text-white" : "text-slate-600"
                }`}
            >
              Registered Users ({users.length})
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
                {/* Fix 4: Real enquiry state + populated fields */}
                {enquiry.map((e) => (
                  <tr key={e._id}>
                    <td className="p-4">
                      <p className="font-bold text-slate-900">{e.user?.name || "Buyer"}</p>
                      <p className="text-xs text-slate-500">
                        {e.phone} • {e.user?.email}
                      </p>
                    </td>
                    <td className="p-4 font-medium text-slate-800">
                      {e.property?.title || "Property"}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${e.type === "site_visit"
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
                        value={e.status}
                        onChange={(eObj) => handleStatusChange(e._id, eObj.target.value)}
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
                {users.map((u) => (
                  <tr key={u._id}>
                    <td className="p-4 font-bold text-slate-900">{u.name}</td>
                    <td className="p-4 text-slate-600">{u.email}</td>
                    <td className="p-4 text-slate-600">{u.phone}</td>
                    <td className="p-4">
                      <span className="bg-stone-100 text-slate-700 px-2.5 py-1 rounded-full text-xs font-semibold capitalize">
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-slate-500">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}
                    </td>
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