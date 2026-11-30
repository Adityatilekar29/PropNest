import { useState, useEffect } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";

export default function PropertyForm({
  isAdmin,
  onAdminLogout,
  properties,
  onSaveProperty
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const existing = properties.find((p) => p.id === id);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    listingType: "buy",
    category: "flat",
    price: "",
    priceLabel: "",
    bhk: 2,
    areaSqft: 1100,
    furnishing: "semi",
    possession: "ready",
    city: "Pune",
    locality: "",
    address: "",
    amenitiesText: "Covered Parking, Lift, 24x7 Security",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    status: "available",
    featured: true
  });

  useEffect(() => {
    if (existing) {
      setFormData({
        ...existing,
        amenitiesText: existing.amenities.join(", ")
      });
    }
  }, [existing]);

  if (!isAdmin) return <Navigate to="/admin/login" />;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanProperty = {
      ...formData,
      id: existing ? existing.id : "prop-" + Date.now(),
      price: Number(formData.price) || 5000000,
      bhk: Number(formData.bhk) || 0,
      areaSqft: Number(formData.areaSqft) || 1000,
      amenities: formData.amenitiesText.split(",").map((a) => a.trim()).filter(Boolean),
      gallery: [formData.image],
      lat: 18.5204,
      lng: 73.8567
    };
    onSaveProperty(cleanProperty, Boolean(existing));
    navigate("/admin/properties");
  };

  return (
    <div className="flex min-h-screen bg-[#FAF9F6]">
      <AdminSidebar onAdminLogout={onAdminLogout} />

      <main className="flex-1 p-6 sm:p-10">
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold text-slate-900 mb-1">
            {existing ? "Edit Property" : "Add New Property"}
          </h1>
          <p className="text-xs text-slate-500 mb-6">
            Published properties go live immediately on the public website.
          </p>

          <form onSubmit={handleSubmit} className="bg-white p-7 rounded-2xl border border-stone-200 space-y-5">
            <div>
              <label className="text-xs font-semibold text-slate-700">Property Title</label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Royal Crest 3BHK Apartment"
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">Listing Type</label>
                <select
                  name="listingType"
                  value={formData.listingType}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2.5 border border-stone-200 rounded-xl text-sm bg-white"
                >
                  <option value="buy">For Buy</option>
                  <option value="rent">For Rent</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2.5 border border-stone-200 rounded-xl text-sm bg-white"
                >
                  <option value="flat">Flat / Apartment</option>
                  <option value="house">Villa / Bungalow</option>
                  <option value="plot">NA Plot</option>
                  <option value="shop">Commercial Shop</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">BHK (0 for Plot/Shop)</label>
                <input
                  type="number"
                  name="bhk"
                  value={formData.bhk}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">Numeric Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  required
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="8500000"
                  className="w-full mt-1 px-3 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Display Price Label</label>
                <input
                  type="text"
                  name="priceLabel"
                  required
                  value={formData.priceLabel}
                  onChange={handleChange}
                  placeholder="₹ 85 Lakhs or ₹ 22,000/mo"
                  className="w-full mt-1 px-3 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Area (sq.ft)</label>
                <input
                  type="number"
                  name="areaSqft"
                  required
                  value={formData.areaSqft}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">City</label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2.5 border border-stone-200 rounded-xl text-sm bg-white"
                >
                  <option value="Pune">Pune</option>
                  <option value="Nashik">Nashik</option>
                  <option value="Baramati">Baramati</option>
                  <option value="Mumbai">Mumbai</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Locality</label>
                <input
                  type="text"
                  name="locality"
                  required
                  value={formData.locality}
                  onChange={handleChange}
                  placeholder="e.g. Wakad / College Road"
                  className="w-full mt-1 px-3 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">Full Address</label>
              <input
                type="text"
                name="address"
                required
                value={formData.address}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">Cover Image URL (Cloudinary ready)</label>
              <input
                type="url"
                name="image"
                required
                value={formData.image}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
              {formData.image && (
                <img src={formData.image} alt="Preview" className="w-40 h-24 object-cover rounded-xl mt-2 border" />
              )}
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">Amenities (comma separated)</label>
              <input
                type="text"
                name="amenitiesText"
                value={formData.amenitiesText}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">Description</label>
              <textarea
                rows="3"
                name="description"
                required
                value={formData.description}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
                className="accent-emerald-900"
              />
              Feature this property on Home Page
            </label>

            <div className="flex justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => navigate("/admin/properties")}
                className="px-5 py-2.5 text-sm text-slate-600 hover:bg-stone-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-emerald-900 hover:bg-emerald-800 text-white font-semibold px-6 py-2.5 rounded-xl text-sm"
              >
                {existing ? "Update Property" : "Publish Property"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}