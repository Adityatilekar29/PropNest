import { useParams, useNavigate } from "react-router-dom";
import { initialProperties } from "../data/mockData";
import AdminSidebar from "../components/AdminSidebar";

export default function PropertyForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const existing = initialProperties.find((p) => p.id === id);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/admin/properties");
  };

  return (
    <div className="flex min-h-screen bg-stone-100">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold text-slate-900 mb-1">
            {isEdit ? "Edit Property Listing" : "Add New Property Listing"}
          </h1>
          <p className="text-xs text-slate-500 mb-6">
            Fill in complete property details to publish on PropNest.
          </p>

          <form onSubmit={handleSubmit} className="bg-white p-7 rounded-2xl border border-stone-200 space-y-5">
            <div>
              <label className="text-xs font-semibold text-slate-700">Property Title</label>
              <input
                type="text"
                required
                defaultValue={existing?.title || ""}
                placeholder="e.g. Emerald Heights 3BHK Sky Residence"
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">Listing Type</label>
                <select
                  defaultValue={existing?.listingType || "buy"}
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm bg-white"
                >
                  <option value="buy">Buy (Sale)</option>
                  <option value="rent">Rent</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Category</label>
                <select
                  defaultValue={existing?.category || "flat"}
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm bg-white"
                >
                  <option value="flat">Flat / Apartment</option>
                  <option value="house">Villa / Bungalow</option>
                  <option value="plot">NA Plot</option>
                  <option value="shop">Commercial Shop</option>
                  <option value="office">Office Space</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Furnishing</label>
                <select
                  defaultValue={existing?.furnishing || "semi"}
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm bg-white"
                >
                  <option value="furnished">Furnished</option>
                  <option value="semi">Semi-Furnished</option>
                  <option value="unfurnished">Unfurnished</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">Price (₹)</label>
                <input
                  type="number"
                  required
                  defaultValue={existing?.price || ""}
                  placeholder="9500000"
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Display Price Label</label>
                <input
                  type="text"
                  required
                  defaultValue={existing?.priceLabel || ""}
                  placeholder="₹ 95 Lac"
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">BHK (0 for Plot/Shop)</label>
                <input
                  type="number"
                  defaultValue={existing?.bhk ?? 3}
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Area (sq.ft)</label>
                <input
                  type="number"
                  required
                  defaultValue={existing?.areaSqft || ""}
                  placeholder="1450"
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">City</label>
                <select
                  defaultValue={existing?.city || "Pune"}
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm bg-white"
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
                  required
                  defaultValue={existing?.locality || ""}
                  placeholder="e.g. Baner"
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">Full Address</label>
              <input
                type="text"
                required
                defaultValue={existing?.address || ""}
                placeholder="Near Balewadi High Street, Baner, Pune"
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">Cover Image URL (Cloudinary / Unsplash)</label>
              <input
                type="url"
                defaultValue={existing?.image || ""}
                placeholder="https://..."
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">Amenities (Comma separated)</label>
              <input
                type="text"
                defaultValue={existing?.amenities?.join(", ") || "Covered Parking, Lift, Gym, 24x7 Security"}
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">Description</label>
              <textarea
                rows="3"
                required
                defaultValue={existing?.description || ""}
                placeholder="Write key highlights about the property..."
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked={existing?.featured ?? true}
                className="accent-emerald-800 w-4 h-4"
              />
              Mark as Featured Property on Home Page
            </label>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="bg-emerald-900 hover:bg-emerald-800 text-white font-semibold px-6 py-3 rounded-xl text-sm"
              >
                {isEdit ? "Update Property" : "Publish Property"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/admin/properties")}
                className="px-5 py-3 text-sm text-slate-600 hover:bg-stone-100 rounded-xl"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}