import { Link } from "react-router-dom";
import { MapPin, BedDouble, Maximize2, Heart, Scale, ArrowUpRight } from "lucide-react";
import { IMG_URL } from "../helper/url_helper";

export default function PropertyCard({
  property,
  isSaved,
  onToggleSave,
  isCompared,
  onToggleCompare,
}) {
  if (!property) return null;

  return (
    <div className="group bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Image Box */}
      <div className="relative h-56 overflow-hidden bg-stone-100">
        <img
          src={
            property.images?.[0]?.url
              ? `${IMG_URL}/${property.images[0].url}`
              : "https://via.placeholder.com/400x300?text=PropNest"
          }
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top Left Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-emerald-950/85 backdrop-blur text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            For {property.listingType}
          </span>
          {property.status !== "available" && (
            <span className="bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
              {property.status}
            </span>
          )}
        </div>

        {/* Top Right Save & Compare Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {onToggleSave && (
            <button
              onClick={() => onToggleSave(property._id)}
              title="Save Property"
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur transition ${
                isSaved
                  ? "bg-red-500 text-white"
                  : "bg-white/90 text-slate-700 hover:bg-white"
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
            </button>
          )}
          {onToggleCompare && (
            <button
              onClick={() => onToggleCompare(property._id)}
              title="Compare Property"
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur transition ${
                isCompared
                  ? "bg-amber-600 text-white"
                  : "bg-white/90 text-slate-700 hover:bg-white"
              }`}
            >
              <Scale className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Bottom Price Tag */}
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur px-3.5 py-1.5 rounded-xl shadow">
          <p className="text-base font-bold text-emerald-950">
            ₹{Number(property.price || 0).toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1 text-xs text-amber-700 font-medium mb-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {property.locality}, {property.city}
            </span>
          </div>
          <Link to={`/properties/${property._id}`}>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition line-clamp-1">
              {property.title}
            </h3>
          </Link>
          <p className="text-sm text-slate-500 mt-1.5 line-clamp-2">
            {property.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
            {property.bhk > 0 && (
              <span className="flex items-center gap-1">
                <BedDouble className="w-4 h-4 text-emerald-700" />
                {property.bhk} BHK
              </span>
            )}
            <span className="flex items-center gap-1">
              <Maximize2 className="w-4 h-4 text-emerald-700" />
              {property.areaSqft} sq.ft
            </span>
          </div>

          <Link
            to={`/properties/${property._id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 hover:text-amber-700 transition"
          >
            Details <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}