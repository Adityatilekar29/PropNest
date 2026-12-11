import { useParams, useNavigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import { useEffect, useState } from "react";
import AuthUser from "../helper/AuthUser";
import toast from "react-hot-toast";

export default function PropertyForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // Edit button var click kela tar URL madhun id yeil
  const isEdit = Boolean(id);
  const { http, https } = AuthUser();

  const [property, setProperty] = useState({
    title: "",
    description: "",
    listingType: "buy",
    category: "flat",
    price: "",
    bhk: "0",
    areaSqft: "",
    furnishing: "semi",
    possession: "ready",
    address: "",
    city: "Pune",
    locality: "",
    amenities: "",
    images: null,
    status: "available",
    featured: false,
  });

  // Edit page open zalyavar junya property cha data form madhe bharnyasathi
  useEffect(() => {
    if (id) {
      http.get(`/properties/get/${id}`).then((res) => {
        setProperty({
          ...res.data.property,
          images: null, // Navin photo select kela tarach badlel
        });
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", property.title);
    formData.append("description", property.description);
    formData.append("listingType", property.listingType);
    formData.append("category", property.category);
    formData.append("price", property.price);
    formData.append("bhk", property.bhk);
    formData.append("areaSqft", property.areaSqft);
    formData.append("furnishing", property.furnishing);
    formData.append("possession", property.possession);
    formData.append("address", property.address);
    formData.append("city", property.city);
    formData.append("locality", property.locality);
    formData.append("amenities", property.amenities);
    formData.append("status", property.status);
    formData.append("featured", property.featured);

    if (property.images) {
      formData.append("images", property.images);
    }

    try {
      if (isEdit) {
        // Edit sathi PUT request
        await https.put(`/properties/edit/${id}`, formData);
        toast.success("Property updated successfully");
      } else {
        // Add sathi POST request
        await https.post("/properties/create", formData);
        toast.success("Property created successfully");
      }
      navigate("/admin/properties");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-stone-50">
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
                value={property.title}
                onChange={(e) => setProperty({ ...property, title: e.target.value })}
                placeholder="e.g. Emerald Heights 3BHK Sky Residence"
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">Listing Type</label>
                <select
                  value={property.listingType}
                  onChange={(e) => setProperty({ ...property, listingType: e.target.value })}
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm bg-white"
                >
                  <option value="buy">Buy (Sale)</option>
                  <option value="rent">Rent</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Category</label>
                <select
                  value={property.category}
                  onChange={(e) => setProperty({ ...property, category: e.target.value })}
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
                  value={property.furnishing}
                  onChange={(e) => setProperty({ ...property, furnishing: e.target.value })}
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
                  value={property.price}
                  onChange={(e) => setProperty({ ...property, price: e.target.value })}
                  placeholder="9500000"
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">BHK (0 for Plot/Shop)</label>
                <input
                  type="number"
                  value={property.bhk}
                  onChange={(e) => setProperty({ ...property, bhk: e.target.value })}
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Area (sq.ft)</label>
                <input
                  type="number"
                  required
                  value={property.areaSqft}
                  onChange={(e) => setProperty({ ...property, areaSqft: e.target.value })}
                  placeholder="1450"
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Possession</label>
                <select
                  value={property.possession}
                  onChange={(e) => setProperty({ ...property, possession: e.target.value })}
                  className="w-full mt-1 px-3.5 py-2.5 border border-stone-200 rounded-xl text-sm bg-white"
                >
                  <option value="ready">Ready to Move</option>
                  <option value="under_construction">Under Construction</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">City</label>
                <select
                  value={property.city}
                  onChange={(e) => setProperty({ ...property, city: e.target.value })}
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
                  value={property.locality}
                  onChange={(e) => setProperty({ ...property, locality: e.target.value })}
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
                value={property.address}
                onChange={(e) => setProperty({ ...property, address: e.target.value })}
                placeholder="Near Balewadi High Street, Baner, Pune"
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">Property Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setProperty({ ...property, images: e.target.files[0] })}
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">Amenities (Comma separated)</label>
              <input
                type="text"
                value={property.amenities}
                onChange={(e) => setProperty({ ...property, amenities: e.target.value })}
                placeholder="Parking, Lift, Gym"
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">Description</label>
              <textarea
                rows="3"
                required
                value={property.description}
                onChange={(e) => setProperty({ ...property, description: e.target.value })}
                placeholder="Write key highlights about the property..."
                className="w-full mt-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={property.featured}
                onChange={(e) => setProperty({ ...property, featured: e.target.checked })}
                className="accent-emerald-800 w-4 h-4"
              />
              Mark as Featured Property on Home Page
            </label>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="bg-emerald-900 cursor-pointer hover:bg-emerald-800 text-white font-semibold px-6 py-3 rounded-xl text-sm"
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