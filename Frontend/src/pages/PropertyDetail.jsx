import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  MapPin, BedDouble, Maximize2, CheckCircle2, Calendar,
  MessageSquare, Heart, ArrowLeft, Building, Home
} from "lucide-react";
import PropertyCard from "../components/PropertyCard";

export default function PropertyDetail({
  properties,
  currentUser,
  onAddEnquiry,
  savedIds,
  onToggleSave,
  compareIds,
  onToggleCompare
}) {
  const { id } = useParams();
  const navigate = useNavigate();

  const property = properties.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(property?.image || "");
  const [modalType, setModalType] = useState(null); // 'enquiry' or 'site_visit'
  const [phone, setPhone] = useState(currentUser?.phone || "");
  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("11:00 AM");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!property) {
    return (
      <div className="max-w-3xl mx-auto py-20 text-center">
        <h2 className="text-2xl font-bold">Property Not Found</h2>
        <Link to="/properties" className="text-emerald-800 underline mt-3 inline-block">
          Back to Properties
        </Link>
      </div>
    );
  }

  const similarProperties = properties
    .filter((p) => p.city === property.city && p.id !== property.id)
    .slice(0, 2);

  // Hybrid flow: login required only when booking/enquiring
  const openActionModal = (type) => {
    if (!currentUser) {
      navigate(`/login?redirect=/properties/${property.id}`);
      return;
    }
    setSubmitted(false);
    setModalType(type);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddEnquiry({
      id: "enq-" + Date.now(),
      propertyId: property.id,
      propertyTitle: property.title,
      buyerName: currentUser.name,
      buyerEmail: currentUser.email,
      phone,
      type: modalType,
      visitDate: modalType === "site_visit" ? visitDate : "",
      visitTime: modalType === "site_visit" ? visitTime : "",
      message,
      status: "new"
    });
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Link
        to="/properties"
        className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Images & Details */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-3xl overflow-hidden bg-stone-100 border border-stone-200 h-[400px]">
            <img
              src={activeImage || property.image}
              alt={property.title}
              className="w-full h-full object-cover"
            />
          </div>

          {property.gallery?.length > 1 && (
            <div className="flex gap-3">
              {property.gallery.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(img)}
                  className={`w-24 h-16 rounded-xl overflow-hidden border-2 ${
                    (activeImage || property.image) === img ? "border-emerald-800" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Specs Card */}
          <div className="bg-white p-6 rounded-2xl border border-stone-200">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-emerald-900 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
                For {property.listingType}
              </span>
              <span className="bg-amber-100 text-amber-900 text-xs font-semibold px-3 py-1 rounded-full capitalize">
                {property.category}
              </span>
              <span className="bg-stone-100 text-slate-700 text-xs font-medium px-3 py-1 rounded-full capitalize">
                {property.furnishing} Furnished
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{property.title}</h1>
            <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1.5">
              <MapPin className="w-4 h-4 text-amber-700" /> {property.address}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6 p-4 bg-stone-50 rounded-xl border border-stone-100">
              <div>
                <p className="text-xs text-slate-500">Configuration</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5 flex items-center gap-1">
                  <BedDouble className="w-4 h-4 text-emerald-800" />
                  {property.bhk > 0 ? `${property.bhk} BHK` : property.category.toUpperCase()}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Built-up Area</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5 flex items-center gap-1">
                  <Maximize2 className="w-4 h-4 text-emerald-800" />
                  {property.areaSqft} sq.ft
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Possession</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5 capitalize flex items-center gap-1">
                  <Building className="w-4 h-4 text-emerald-800" />
                  {property.possession}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Status</p>
                <p className="text-sm font-bold text-emerald-800 mt-0.5 capitalize flex items-center gap-1">
                  <Home className="w-4 h-4" />
                  {property.status}
                </p>
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-2">About This Property</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{property.description}</p>

            <h3 className="text-lg font-bold text-slate-900 mt-6 mb-3">Amenities</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {property.amenities.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-sm text-slate-700 bg-stone-50 px-3.5 py-2.5 rounded-xl"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Sticky Action Box */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 bg-white p-6 rounded-2xl border border-stone-200 shadow-lg space-y-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Total Price
              </p>
              <p className="text-3xl font-bold text-emerald-950 mt-1">{property.priceLabel}</p>
              <p className="text-xs text-emerald-700 mt-1">Direct Company Listing • Zero Brokerage</p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => openActionModal("site_visit")}
                className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                Book a Site Visit
              </button>

              <button
                onClick={() => openActionModal("enquiry")}
                className="w-full bg-amber-500 hover:bg-amber-400 text-emerald-950 font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <MessageSquare className="w-4 h-4" />
                Send Enquiry
              </button>

              <button
                onClick={() => onToggleSave(property.id)}
                className="w-full border border-stone-300 hover:bg-stone-50 text-slate-700 font-medium py-3 rounded-xl flex items-center justify-center gap-2 text-sm"
              >
                <Heart
                  className={`w-4 h-4 ${
                    savedIds.includes(property.id) ? "fill-red-500 text-red-500" : ""
                  }`}
                />
                {savedIds.includes(property.id) ? "Saved in Wishlist" : "Save Property"}
              </button>
            </div>

            {!currentUser && (
              <p className="text-xs text-center text-slate-500 bg-stone-50 p-3 rounded-xl">
                You can browse freely. Login is required only to book a visit or send an enquiry.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Similar Properties */}
      {similarProperties.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            More Properties in {property.city}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {similarProperties.map((item) => (
              <PropertyCard
                key={item.id}
                property={item}
                isSaved={savedIds.includes(item.id)}
                onToggleSave={onToggleSave}
                isCompared={compareIds.includes(item.id)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </div>
      )}

      {/* Modal for Site Visit / Enquiry */}
      {modalType && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            {submitted ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
                <h3 className="text-xl font-bold text-slate-900">
                  {modalType === "site_visit" ? "Site Visit Requested!" : "Enquiry Sent!"}
                </h3>
                <p className="text-sm text-slate-600">
                  Our property advisor will call you shortly. You can track status in{" "}
                  <Link to="/account" className="text-emerald-800 font-semibold underline">
                    My Bookings
                  </Link>
                  .
                </p>
                <button
                  onClick={() => setModalType(null)}
                  className="mt-4 bg-emerald-900 text-white px-6 py-2.5 rounded-xl text-sm font-medium"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">
                  {modalType === "site_visit" ? "Schedule a Site Visit" : "Ask About This Property"}
                </h3>
                <p className="text-xs text-slate-500">{property.title}</p>

                <div>
                  <label className="text-xs font-semibold text-slate-700">Your Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9822012345"
                    className="w-full mt-1 px-3.5 py-2.5 border border-stone-300 rounded-xl text-sm"
                  />
                </div>

                {modalType === "site_visit" && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700">Preferred Date</label>
                      <input
                        type="date"
                        required
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full mt-1 px-3 py-2 border border-stone-300 rounded-xl text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700">Time Slot</label>
                      <select
                        value={visitTime}
                        onChange={(e) => setVisitTime(e.target.value)}
                        className="w-full mt-1 px-3 py-2 border border-stone-300 rounded-xl text-sm bg-white"
                      >
                        <option>10:30 AM</option>
                        <option>12:00 PM</option>
                        <option>04:00 PM</option>
                        <option>05:30 PM</option>
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-xs font-semibold text-slate-700">Message (Optional)</label>
                  <textarea
                    rows="3"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Any specific questions about floor, parking, or pricing..."
                    className="w-full mt-1 px-3.5 py-2 border border-stone-300 rounded-xl text-sm"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalType(null)}
                    className="px-4 py-2 text-sm text-slate-600 hover:bg-stone-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-emerald-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
                  >
                    Confirm Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}