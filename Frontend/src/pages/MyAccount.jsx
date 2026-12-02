import { useState } from "react";
import { Heart, Calendar, User } from "lucide-react";
import { initialProperties, initialEnquiries } from "../data/mockData";
import PropertyCard from "../components/PropertyCard";

export default function MyAccount() {
  const [tab, setTab] = useState("saved");
  const savedProperties = initialProperties.slice(0, 2);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-emerald-950 text-white p-7 rounded-3xl mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs text-amber-400 uppercase font-semibold">Buyer Dashboard</p>
          <h1 className="text-2xl font-bold mt-1">Welcome, Rohan Deshmukh</h1>
          <p className="text-xs text-stone-300 mt-0.5">rohan.d@gmail.com • 9822045123</p>
        </div>

        <div className="flex bg-emerald-900 p-1 rounded-xl">
          <button
            onClick={() => setTab("saved")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
              tab === "saved" ? "bg-amber-500 text-emerald-950" : "text-stone-200"
            }`}
          >
            <Heart className="w-3.5 h-3.5" /> Saved ({savedProperties.length})
          </button>
          <button
            onClick={() => setTab("bookings")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
              tab === "bookings" ? "bg-amber-500 text-emerald-950" : "text-stone-200"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" /> My Bookings ({initialEnquiries.length})
          </button>
          <button
            onClick={() => setTab("profile")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
              tab === "profile" ? "bg-amber-500 text-emerald-950" : "text-stone-200"
            }`}
          >
            <User className="w-3.5 h-3.5" /> Profile
          </button>
        </div>
      </div>

      {tab === "saved" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {savedProperties.map((p) => (
            <PropertyCard key={p.id} property={p} isSaved={true} />
          ))}
        </div>
      )}

      {tab === "bookings" && (
        <div className="space-y-4">
          {initialEnquiries.map((req) => (
            <div
              key={req.id}
              className="bg-white p-5 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <span className="text-xs font-bold uppercase text-amber-700">
                  {req.type === "site_visit" ? "Site Visit Booking" : "Property Enquiry"}
                </span>
                <h3 className="font-bold text-slate-900 mt-0.5">{req.propertyTitle}</h3>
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
          ))}
        </div>
      )}

      {tab === "profile" && (
        <div className="bg-white p-6 rounded-2xl border border-stone-200 max-w-lg space-y-3 text-sm">
          <h3 className="font-bold text-lg text-slate-900">Account Details</h3>
          <p><span className="text-slate-500">Name:</span> <strong>Rohan Deshmukh</strong></p>
          <p><span className="text-slate-500">Email:</span> <strong>rohan.d@gmail.com</strong></p>
          <p><span className="text-slate-500">Phone:</span> <strong>9822045123</strong></p>
        </div>
      )}
    </div>
  );
}