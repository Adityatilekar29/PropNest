import { useEffect, useState } from "react";
import { Mail, Phone, CheckCircle2, Trash2, Search, MessageSquare } from "lucide-react";
import toast from "react-hot-toast";
import AuthUser from "../helper/AuthUser";
import AdminSidebar from "../components/AdminSidebar";

const AdminContact = () => {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const { http } = AuthUser();

 const fetchContacts = async () => {
    try {
      const res = await http.get("/contact/all");
      setContacts(res.data.getContact || []);
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to fetch contact messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Status update karnyasathi (new -> resolved)
  const handleStatusChange = async (id, newStatus) => {
    try {
      await http.put(`/contact/status/${id}`, { status: newStatus });
      setContacts((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status: newStatus } : item))
      );
      toast.success(`Marked as ${newStatus}`);
    } catch (error) {
      console.log(error);
      toast.error("Failed to update status");
    }
  };

  // Contact message delete karnyasathi
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      await http.delete(`/contact/delete/${id}`);
      setContacts((prev) => prev.filter((item) => item._id !== id));
      toast.success("Message deleted");
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete message");
    }
  };

  const filteredContacts = contacts.filter((item) => {
    const matchSearch =
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.email?.toLowerCase().includes(search.toLowerCase()) ||
      item.phone?.includes(search) ||
      item.subject?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" ? true : item.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-stone-50">
      <AdminSidebar />

      <div className="flex-1 p-6 sm:p-8 overflow-x-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-emerald-800" /> Contact Enquiries
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Total {filteredContacts.length} messages received from website contact form
            </p>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, phone, subject..."
                className="pl-9 pr-3 py-2 text-sm border border-stone-200 rounded-xl bg-white focus:outline-emerald-800"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-stone-200 rounded-xl bg-white"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center text-sm text-slate-500">
            Loading messages...
          </div>
        ) : filteredContacts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center text-sm text-slate-500">
            No contact messages found.
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200 text-xs uppercase text-slate-500">
                  <th className="p-4">Sender</th>
                  <th className="p-4">Subject & Message</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredContacts.map((item) => (
                  <tr key={item._id} className="hover:bg-stone-50/60">
                    <td className="p-4 align-top">
                      <p className="font-bold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                        <Phone className="w-3 h-3 text-emerald-700" /> {item.phone}
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <Mail className="w-3 h-3 text-amber-700" /> {item.email}
                      </p>
                    </td>

                    <td className="p-4 align-top max-w-md">
                      <span className="inline-block text-xs font-semibold text-emerald-900 bg-emerald-50 px-2.5 py-0.5 rounded-full mb-1">
                        {item.subject}
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.message}</p>
                    </td>

                    <td className="p-4 align-top text-xs text-slate-500 whitespace-nowrap">
                      {new Date(item.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    <td className="p-4 align-top">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${item.status === "resolved"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                          }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="p-4 align-top text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        {item.status !== "resolved" && (
                          <button
                            onClick={() => handleStatusChange(item._id, "resolved")}
                            title="Mark Resolved"
                            className="p-2 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(item._id)}
                          title="Delete"
                          className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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
};

export default AdminContact;