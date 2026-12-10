import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Calendar, User } from "lucide-react";
import PropertyCard from "../components/PropertyCard";
import AuthUser from "../helper/AuthUser";
import toast from "react-hot-toast";

export default function MyAccount({ compareIds, onToggleCompare }) {
  const [tab, setTab] = useState("saved");
  const [buyer, setBuyer] = useState(null);
  const [bookings, setBookings] = useState([]);
  const { http } = AuthUser();
  const navigate = useNavigate();

  const fetchBuyer = async () => {
    const token = localStorage.getItem("token");
    const localUser = JSON.parse(localStorage.getItem("user") || "null");

    // Condition: Fakt logged-in 'buyer' laach allow kar
    if (!token || localUser?.role !== "buyer") {
      toast.error("Please login as a buyer first");
      navigate("/login");
      return;
    }

    try {
      // /users/all chya jagi /auth/me vapar (fakt logged-in buyer cha data yeto)
      const [meRes, enqRes] = await Promise.allSettled([
        http.get("/auth/me"),
        http.get("/enquiries/my"),
      ]);

      if (meRes.status === "fulfilled") {
        setBuyer(meRes.value.data.user);
      }
      if (enqRes.status === "fulfilled") {
        setBookings(enqRes.value.data.enquiries || []);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBuyer();
  }, []);

  if (!buyer) {
    return <div className="p-10 text-center text-sm text-slate-500">Loading your account...</div>;
  }

  const savedProperties = buyer.savedProperties || [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-emerald-950 text-white p-7 rounded-3xl mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs text-amber-400 uppercase font-semibold">Buyer Dashboard</p>
          <h1 className="text-2xl font-bold mt-1">Welcome, {buyer.name}</h1>
          <p className="text-xs text-stone-300 mt-0.5">
            {buyer.email} {buyer.phone ? `• ${buyer.phone}` : ""}
          </p>
        </div>

        <div className="flex bg-emerald-900 p-1 rounded-xl">
          <button
            onClick={() => setTab("saved")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${tab === "saved" ? "bg-amber-500 text-emerald-950" : "text-stone-200"
              }`}
          >
            <Heart className="w-3.5 h-3.5" /> Saved ({savedProperties.length})
          </button>
          <button
            onClick={() => setTab("bookings")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${tab === "bookings" ? "bg-amber-500 text-emerald-950" : "text-stone-200"
              }`}
          >
            <Calendar className="w-3.5 h-3.5" /> My Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setTab("profile")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${tab === "profile" ? "bg-amber-500 text-emerald-950" : "text-stone-200"
              }`}
          >
            <User className="w-3.5 h-3.5" /> Profile
          </button>
        </div>
      </div>

      {tab === "saved" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {savedProperties.length === 0 ? (
            <p className="text-sm text-slate-500">No saved properties yet.</p>
          ) : (
            savedProperties.map((p) => (
              <PropertyCard
                key={p._id}
                property={p}
                isSaved={true}
                compareIds={compareIds}
                onToggleCompare={onToggleCompare}
              />
            ))
          )}
        </div>
      )}

      {tab === "bookings" && (
        <div className="space-y-4">
          {bookings.length === 0 ? (
            <p className="text-sm text-slate-500">No enquiries or site visits booked yet.</p>
          ) : (
            bookings.map((req) => (
              <div
                key={req._id}
                className="bg-white p-5 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <span className="text-xs font-bold uppercase text-amber-700">
                    {req.type === "site_visit" ? "Site Visit Booking" : "Property Enquiry"}
                  </span>
                  <h3 className="font-bold text-slate-900 mt-0.5">
                    {req.property?.title || "Property"}
                  </h3>
                  {req.visitDate && (
                    <p className="text-xs text-slate-600 mt-1">
                      Scheduled: <strong>{req.visitDate}</strong> at <strong>{req.visitTime}</strong>
                    </p>
                  )}
                  {req.message && <p className="text-xs text-slate-500 mt-1">"{req.message}"</p>}
                </div>

                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase bg-amber-100 text-amber-800 self-start sm:self-center">
                  {req.status}
                </span>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "profile" && (
        <div className="bg-white p-6 rounded-2xl border border-stone-200 max-w-lg space-y-3 text-sm">
          <h3 className="font-bold text-lg text-slate-900">Account Details</h3>
          <p><span className="text-slate-500">Name:</span> <strong>{buyer.name}</strong></p>
          <p><span className="text-slate-500">Email:</span> <strong>{buyer.email}</strong></p>
          <p><span className="text-slate-500">Phone:</span> <strong>{buyer.phone || "Not added"}</strong></p>
          <p><span className="text-slate-500">Role:</span> <strong className="capitalize">{buyer.role}</strong></p>
        </div>
      )}
    </div>
  );
}