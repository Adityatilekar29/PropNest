import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  MapPin, BedDouble, Maximize2, CheckCircle2, Calendar,
  MessageSquare, Heart, ArrowLeft, Building, Home
} from "lucide-react";
import AuthUser from "../helper/AuthUser";
import { IMG_URL } from "../helper/url_helper";
import toast from "react-hot-toast";

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { http } = AuthUser();

  const [singleProperty, setSingleProperty] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [modalType, setModalType] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    phone: "",
    visitDate: "",
    visitTime: "10:30 AM",
    message: "",
  });

  const getFullImageUrl = (url) => {
    if (!url) return "";
    return url.startsWith("http") ? url : `${IMG_URL}/${url}`;
  };

  const fetchProperty = async () => {
    try {
      const res = await http.get(`/properties/get/${id}`);
      const prop = res.data.property;
      setSingleProperty(prop);

      if (prop?.images?.length > 0) {
        setActiveImage(getFullImageUrl(prop.images[0].url));
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to load property details");
    }
  };

  useEffect(() => {
    if (id) fetchProperty();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login first to send a request");
      navigate("/login");
      return;
    }

    try {
      await http.post("/enquiries/create", {
        property: id,
        type: modalType,
        ...formData,
      });
      setSubmitted(true);
      toast.success("Request submitted!");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to send request");
    }
  };

  const handleSaveProperty = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login first to save properties");
      navigate("/login");
      return;
    }
    try {
      const res = await http.post(`/saved/${id}`);
      toast.success(res.data.message || "Wishlist updated!");
    } catch (error) {
      console.log(error);
      toast.error("Could not save property");
    }
  };

  if (!singleProperty) {
    return <div className="p-16 text-center text-sm text-slate-500">Loading property details...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Link
        to="/properties"
        className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Details */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-3xl overflow-hidden bg-stone-100 border border-stone-200 h-[400px]">
            {activeImage ? (
              <img
                src={activeImage}
                alt={singleProperty.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                No Image Available
              </div>
            )}
          </div>

          {singleProperty.images?.length > 1 && (
            <div className="flex gap-3">
              {singleProperty.images.map((img, index) => {
                const fullUrl = getFullImageUrl(img.url);
                return (
                  <button
                    key={index}
                    onClick={() => setActiveImage(fullUrl)}
                    className={`w-24 h-16 rounded-xl overflow-hidden border-2 ${activeImage === fullUrl ? "border-emerald-800" : "border-transparent"
                      }`}
                  >
                    <img src={fullUrl} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                );
              })}
            </div>
          )}

          <div className="bg-white p-6 rounded-2xl border border-stone-200">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-emerald-900 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
                For {singleProperty.listingType}
              </span>
              <span className="bg-amber-100 text-amber-900 text-xs font-semibold px-3 py-1 rounded-full capitalize">
                {singleProperty.category}
              </span>
              <span className="bg-stone-100 text-slate-700 text-xs font-medium px-3 py-1 rounded-full capitalize">
                {singleProperty.furnishing} Furnished
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{singleProperty.title}</h1>
            <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1.5">
              <MapPin className="w-4 h-4 text-amber-700" /> {singleProperty.address}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6 p-4 bg-stone-50 rounded-xl border border-stone-100">
              <div>
                <p className="text-xs text-slate-500">Configuration</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5 flex items-center gap-1">
                  <BedDouble className="w-4 h-4 text-emerald-800" />
                  {singleProperty.bhk > 0
                    ? `${singleProperty.bhk} BHK`
                    : singleProperty.category?.toUpperCase()}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Built-up Area</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5 flex items-center gap-1">
                  <Maximize2 className="w-4 h-4 text-emerald-800" />
                  {singleProperty.areaSqft} sq.ft
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Possession</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5 capitalize flex items-center gap-1">
                  <Building className="w-4 h-4 text-emerald-800" />
                  {singleProperty.possession?.replace("_", " ")}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Status</p>
                <p className="text-sm font-bold text-emerald-800 mt-0.5 capitalize flex items-center gap-1">
                  <Home className="w-4 h-4" />
                  {singleProperty.status}
                </p>
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-2">About This Property</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{singleProperty.description}</p>

            {singleProperty.amenities?.length > 0 && (
              <>
                <h3 className="text-lg font-bold text-slate-900 mt-6 mb-3">Amenities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {singleProperty.amenities.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-700 bg-stone-50 px-3.5 py-2.5 rounded-xl"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Sticky Action Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 bg-white p-6 rounded-2xl border border-stone-200 shadow-lg space-y-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Total Price
              </p>
              <p className="text-3xl font-bold text-emerald-950 mt-1">
                ₹{Number(singleProperty.price || 0).toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-emerald-700 mt-1">Direct Company Listing • Zero Brokerage</p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  setSubmitted(false);
                  setModalType("site_visit");
                }}
                className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                Book a Site Visit
              </button>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setModalType("enquiry");
                }}
                className="w-full bg-amber-500 hover:bg-amber-400 text-emerald-950 font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <MessageSquare className="w-4 h-4" />
                Send Enquiry
              </button>

              <button
                type="button"
                onClick={handleSaveProperty}
                className="w-full border border-stone-300 hover:bg-stone-50 text-slate-700 font-medium py-3 rounded-xl flex items-center justify-center gap-2 text-sm"
              >
                <Heart className="w-4 h-4 text-red-500" />
                Save to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalType && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            {submitted ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
                <h3 className="text-xl font-bold text-slate-900">
                  {modalType === "site_visit" ? "Site Visit Requested!" : "Enquiry Sent!"}
                </h3>
                <p className="text-sm text-slate-600">Our property advisor will contact you shortly.</p>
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
                <p className="text-xs text-slate-500">{singleProperty.title}</p>

                <div>
                  <label className="text-xs font-semibold text-slate-700">Your Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
                        value={formData.visitDate}
                        onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                        className="w-full mt-1 px-3 py-2 border border-stone-300 rounded-xl text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700">Time Slot</label>
                      <select
                        value={formData.visitTime}
                        onChange={(e) => setFormData({ ...formData, visitTime: e.target.value })}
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
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Any specific questions..."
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
                  <button type="submit" className="bg-emerald-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold">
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